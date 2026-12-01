import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import { Link } from '../utils/router';

export default function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const { products } = useProducts();

  const filteredProducts = useMemo(() => {
    const base = products.filter((item) => {
      const matchCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        (item.description && item.description.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });

    if (sortBy === 'price_asc') {
      return [...base].sort((a, b) => (a.priceValue || 0) - (b.priceValue || 0));
    }
    if (sortBy === 'price_desc') {
      return [...base].sort((a, b) => (b.priceValue || 0) - (a.priceValue || 0));
    }
    return base;
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <section className="py-8 sm:py-12 bg-[#130D07] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="text-xs text-[#8E7A64] mb-4 flex items-center gap-2">
          <Link to="/" className="hover:text-[#FFB95A] transition-colors">Главная</Link>
          <span>/</span>
          <span className="text-[#EFE3D4] font-semibold">Каталог</span>
        </nav>

        {/* Header + Search + Sort (Ozon Marketplace Controls) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F7EFE4]">
              Каталог изделий
            </h1>
            <p className="text-xs sm:text-sm text-[#A8947C] mt-0.5">
              Найдено моделей: {filteredProducts.length}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#8E7A64] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Поиск по каталогу..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#1E160E] border border-[#382717] rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#F7EFE4] placeholder:text-[#8A755E] focus:outline-none focus:border-[#FFB95A]"
              />
            </div>

            {/* Sort Select */}
            <div className="relative flex items-center">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#FFB95A] absolute left-3 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Сортировка"
                className="w-full sm:w-auto bg-[#1E160E] border border-[#382717] rounded-xl pl-9 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-[#EFE3D4] focus:outline-none focus:border-[#FFB95A]"
              >
                <option value="default">По популярности</option>
                <option value="price_asc">Сначала дешевле</option>
                <option value="price_desc">Сначала дороже</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto overscroll-x-contain touch-pan-x pb-3 mb-5 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-[#FFB95A] text-[#0E0A06] font-bold shadow-sm'
                  : 'bg-[#1F160E] text-[#D6C4AF] hover:bg-[#2B1F14] border border-[#382717]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-[#1E160E] border border-[#382717] rounded-3xl p-10 text-center">
            <p className="text-sm text-[#C4B098] mb-3">
              По запросу ничего не найдено.
            </p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#FFB95A] text-[#0E0A06] font-bold text-xs"
            >
              Сбросить фильтры
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
