import { PRODUCTS as DEFAULT_PRODUCTS } from '../data/products';

const STORAGE_KEY = 'millstone_catalog_v5';
const AUTH_KEY = 'millstone_admin_token_v2';
// SHA-256 hash used ONLY for offline static preview fallback (plaintext password is NEVER in client JS)
const OFFLINE_PASSWORD_HASH = '1ecf7c46c80623ac4ff094390d4af231e11a7b1e2133345275ce0e5696a34c5f';
const API_BASE = import.meta.env.VITE_API_URL || '';

const listeners = new Set();

function notifyListeners() {
  const current = getProducts();
  listeners.forEach((listener) => {
    try {
      listener(current);
    } catch (e) {
      console.error('Error in productStore listener:', e);
    }
  });
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const hashBuf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Get all catalog products synchronously from cache/defaults.
 */
export function getProducts() {
  if (typeof window === 'undefined') return DEFAULT_PRODUCTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PRODUCTS));
      return DEFAULT_PRODUCTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_PRODUCTS;
  } catch (e) {
    console.error('Failed to read products from localStorage:', e);
    return DEFAULT_PRODUCTS;
  }
}

/**
 * Hydrate catalog from backend API if server/index.js is running.
 */
export async function syncProductsFromServer() {
  try {
    const res = await fetch(`${API_BASE}/api/products`, { headers: { Accept: 'application/json' } });
    if (!res.ok) return;
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) return;
    const data = await res.json();
    if (Array.isArray(data.products) && data.products.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data.products));
      notifyListeners();
    }
  } catch {
    // Static hosting mode — silently use localStorage
  }
}

function pushProductsToServer(products) {
  const token = typeof window !== 'undefined' ? sessionStorage.getItem(AUTH_KEY) : null;
  if (!token || token === 'static-verified') return;
  fetch(`${API_BASE}/api/products`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ products })
  }).catch(() => {});
}

export function addProduct(newProduct) {
  const products = getProducts();
  const id = Date.now();
  const productWithId = {
    ...newProduct,
    id,
    images: Array.isArray(newProduct.images) && newProduct.images.length > 0
      ? newProduct.images
      : [newProduct.image],
    priceValue: parseInt(String(newProduct.price).replace(/\D/g, ''), 10) || 0,
    details: Array.isArray(newProduct.details)
      ? newProduct.details
      : typeof newProduct.details === 'string'
      ? newProduct.details.split('\n').filter(Boolean)
      : []
  };

  const updated = [productWithId, ...products];
  saveProducts(updated);
  return productWithId;
}

export function updateProduct(id, updatedFields) {
  const products = getProducts();
  const updated = products.map((item) => {
    if (item.id === id) {
      const details = Array.isArray(updatedFields.details)
        ? updatedFields.details
        : typeof updatedFields.details === 'string'
        ? updatedFields.details.split('\n').filter(Boolean)
        : item.details;

      const priceValue = updatedFields.price !== undefined
        ? parseInt(String(updatedFields.price).replace(/\D/g, ''), 10) || item.priceValue
        : item.priceValue;

      const images = updatedFields.image && updatedFields.image !== item.image
        ? [updatedFields.image, ...(Array.isArray(item.images) ? item.images.slice(1) : [])]
        : item.images;

      return {
        ...item,
        ...updatedFields,
        images,
        details,
        priceValue
      };
    }
    return item;
  });

  saveProducts(updated);
}

export function deleteProduct(id) {
  const products = getProducts();
  const updated = products.filter((item) => item.id !== id);
  saveProducts(updated);
}

export function resetToDefaults() {
  saveProducts(DEFAULT_PRODUCTS);
}

function saveProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    notifyListeners();
    pushProductsToServer(products);
  } catch (e) {
    console.error('Failed to save products:', e);
  }
}

export function subscribeToProducts(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function checkAdminAuth() {
  if (typeof window === 'undefined') return false;
  return Boolean(sessionStorage.getItem(AUTH_KEY));
}

/**
 * Verifies admin password against backend API (/api/auth/login) first;
 * if running on static-only hosting, falls back to SHA-256 hash verification.
 */
export async function loginAdmin(password) {
  // 1. Try server-side auth API
  try {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password })
    });
    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await res.json();
      if (res.ok && data.success && data.token) {
        sessionStorage.setItem(AUTH_KEY, data.token);
        return { success: true };
      }
      return { success: false, error: data.error || 'Неверный пароль администратора' };
    }
  } catch {
    // Backend API unavailable — fall through to static SHA-256 check
  }

  // 2. Offline static fallback using SHA-256 (no plaintext secret in JS bundle)
  try {
    const hash = await sha256Hex(String(password || ''));
    if (hash === OFFLINE_PASSWORD_HASH) {
      sessionStorage.setItem(AUTH_KEY, 'static-verified');
      return { success: true };
    }
  } catch {}

  return { success: false, error: 'Неверный пароль администратора' };
}

export function logoutAdmin() {
  sessionStorage.removeItem(AUTH_KEY);
}
