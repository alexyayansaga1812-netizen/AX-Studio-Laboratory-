import React, { useMemo, useState, useEffect } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from './ProductCard';

const PAGE_SIZE = 24;

export default function StoreCatalog({
  categories,
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onAddToCart,
  onQuickView,
}) {
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory, searchQuery, sortBy]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = products;

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.c.includes(selectedCategory));
    }

    if (q) {
      list = list.filter(
        (p) =>
          p.t.toLowerCase().includes(q) ||
          p.br.toLowerCase().includes(q) ||
          p.c.some((cat) => cat.includes(q)) ||
          (p.desc && p.desc.toLowerCase().includes(q))
      );
    }

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.p - b.p);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.p - a.p);
    else if (sortBy === 'discount') sorted.sort((a, b) => b.d - a.d);
    else if (sortBy === 'alpha') sorted.sort((a, b) => a.t.localeCompare(b.t, 'es'));

    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const visible = filtered.slice(0, visibleCount);
  const remaining = filtered.length - visible.length;

  return (
    <section className="sec sec--soft" id="catalogo-completo" aria-label="Catálogo completo de productos">
      <div className="container">
        <div className="sec__head">
          <div>
            <span className="sec__eyebrow"><SlidersHorizontal size={13} /> Catálogo completo</span>
            <h2 className="sec__title">Todos nuestros productos</h2>
            <p className="sec__subtitle">
              Filtra por categoría, busca por nombre o marca y ordena por precio o descuento.
            </p>
          </div>
          <span className="catalog-count">
            Mostrando {visible.length} de {filtered.length} productos
          </span>
        </div>

        {/* Barra de controles */}
        <div className="catalog-toolbar">
          <div className="catalog-search-row">
            <div className="catalog-search-box">
              <Search size={18} color="var(--blue)" />
              <input
                type="search"
                placeholder="Buscar por nombre, marca o categoría..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Buscar en catálogo"
                id="catalog-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar búsqueda"
                >
                  <X size={16} color="var(--ink-muted)" />
                </button>
              )}
            </div>

            <select
              className="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Ordenar productos"
              id="catalog-sort-select"
            >
              <option value="featured">Ordenar: Destacados</option>
              <option value="price-asc">Precio: menor a mayor</option>
              <option value="price-desc">Precio: mayor a menor</option>
              <option value="discount">Mayor descuento</option>
              <option value="alpha">Nombre: A–Z</option>
            </select>
          </div>

          {/* Pills de categoría */}
          <div className="filter-pills" role="tablist" aria-label="Filtrar por categoría">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`filter-pill${selectedCategory === 'all' ? ' active' : ''}`}
              onClick={() => onSelectCategory('all')}
            >
              Todo <span className="filter-pill__count">{products.length}</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                className={`filter-pill${selectedCategory === cat.id ? ' active' : ''}`}
                onClick={() => onSelectCategory(cat.id)}
              >
                {cat.label} <span className="filter-pill__count">{cat.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Grid de productos */}
        {visible.length === 0 ? (
          <div className="catalog-empty">
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--ink)', marginBottom: 8 }}>
              No encontramos productos con ese filtro
            </h3>
            <p style={{ color: 'var(--ink-muted)', marginBottom: 18 }}>
              Intenta con otra palabra clave o regresa a todas las categorías.
            </p>
            <button
              type="button"
              className="btn-blue"
              onClick={() => {
                onSearchChange('');
                onSelectCategory('all');
              }}
            >
              Mostrar todo el catálogo
            </button>
          </div>
        ) : (
          <>
            <div className="product-grid">
              {visible.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                  onQuickView={onQuickView}
                />
              ))}
            </div>

            {remaining > 0 && (
              <div className="catalog-load-more">
                <button
                  type="button"
                  className="btn-blue"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  id="load-more-btn"
                >
                  Ver más productos ({remaining} restantes) <ChevronDown size={16} />
                </button>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  Has visto {visible.length} de {filtered.length}
                </span>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
