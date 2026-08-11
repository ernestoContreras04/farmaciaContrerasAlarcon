'use client';

import { useEffect, useState, useMemo } from 'react';
import Image from 'next/image';
import { useCart, Product } from '@/context/CartContext';
import CartDrawer from '@/components/cart/CartDrawer';

export default function CatalogoPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const { addToCart, cartCount, setIsCartOpen } = useCart();

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch('/api/products');
        if (!response.ok) {
          throw new Error('Error fetching products');
        }
        const data = await response.json();
        setProducts(data.productos || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  // Derived state for filters
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.categoria).filter(Boolean));
    return Array.from(cats).sort();
  }, [products]);

  const brands = useMemo(() => {
    const brs = new Set(products.map(p => p.marca).filter(Boolean));
    return Array.from(brs).sort();
  }, [products]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.nombre.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.descripcion.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory ? product.categoria === selectedCategory : true;
      const matchesBrand = selectedBrand ? product.marca === selectedBrand : true;
      
      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [products, searchQuery, selectedCategory, selectedBrand]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col relative">
      <CartDrawer />

      {/* Floating Cart Button */}
      <button 
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-8 right-8 z-40 bg-brand-primary text-white p-4 rounded-full shadow-2xl hover:bg-brand-navy transition-all hover:scale-105 flex items-center justify-center gap-2 group"
      >
        <div className="relative">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-brand-primary">
              {cartCount}
            </span>
          )}
        </div>
        <span className="font-bold hidden group-hover:block transition-all">Ver Cesta</span>
      </button>

      {/* Hero Section */}
      <div 
        className="relative py-24 px-4 bg-cover bg-center bg-fixed bg-[url('/farmacia-en-arguelles.jpg')]"
      >
        <div className="absolute inset-0 bg-brand-secondary opacity-85"></div>
        <div className="container relative z-10 mx-auto max-w-7xl text-center text-white">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">Catálogo de Productos</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto font-medium">
            Encuentra lo que necesitas y recógelo en nuestra farmacia. Selecciona tus productos y haznos tu pedido fácilmente por WhatsApp.
          </p>
        </div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-12 flex-grow flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-1/4 lg:w-1/5 shrink-0 space-y-8">
          {/* Search */}
          <div>
            <h3 className="font-bold text-lg mb-3 text-brand-navy">Buscar</h3>
            <div className="relative">
              <input 
                type="text" 
                placeholder="Nombre o síntoma..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border border-gray-200 rounded-xl py-3 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-shadow"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute right-3 top-3.5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          {/* Categories */}
          {categories.length > 0 && (
            <div>
              <h3 className="font-bold text-lg mb-3 text-brand-navy">Categorías</h3>
              <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors ${!selectedCategory ? 'bg-brand-primary/10 text-brand-primary font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  Todas las categorías
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors ${selectedCategory === cat ? 'bg-brand-primary/10 text-brand-primary font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Brands */}
          {brands.length > 0 && (
            <div>
              <h3 className="font-bold text-lg mb-3 text-brand-navy">Marcas</h3>
              <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                <button 
                  onClick={() => setSelectedBrand(null)}
                  className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors ${!selectedBrand ? 'bg-brand-primary/10 text-brand-primary font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  Todas las marcas
                </button>
                {brands.map(brand => (
                  <button 
                    key={brand}
                    onClick={() => setSelectedBrand(brand)}
                    className={`text-left text-sm py-1.5 px-3 rounded-lg transition-colors ${selectedBrand === brand ? 'bg-brand-primary/10 text-brand-primary font-bold' : 'text-gray-600 hover:bg-gray-100'}`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-500 p-4 rounded-xl border border-red-100">
              Error al cargar los productos: {error}
            </div>
          )}

          {!loading && !error && filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">No se encontraron productos</h3>
              <p className="text-gray-500">Prueba ajustando los filtros o tu búsqueda.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory(null); setSelectedBrand(null); }}
                className="mt-6 text-brand-primary font-bold hover:underline"
              >
                Limpiar filtros
              </button>
            </div>
          )}

          {!loading && !error && filteredProducts.length > 0 && (
            <div>
              <div className="mb-6 text-gray-500 font-medium">
                Mostrando {filteredProducts.length} productos
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => {
                  const imageSrc = product.imagen.startsWith('http') || product.imagen.startsWith('/') 
                    ? product.imagen 
                    : `/${product.imagen}`;

                  return (
                    <div key={`${product.nombre}-${index}`} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col group">
                      <div className="aspect-square relative mb-6 bg-gray-50/50 rounded-2xl overflow-hidden flex items-center justify-center text-4xl p-4">
                        {product.imagen ? (
                          <Image 
                            src={imageSrc} 
                            alt={product.nombre} 
                            fill
                            className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                            unoptimized 
                          />
                        ) : (
                          '💊'
                        )}
                        {/* Brand Badge */}
                        {product.marca && (
                          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur text-xs font-bold px-2.5 py-1 rounded-full shadow-sm text-gray-600">
                            {product.marca}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex-grow flex flex-col">
                        <span className="text-xs font-bold text-brand-primary uppercase tracking-wider mb-2">
                          {product.categoria}
                        </span>
                        <h3 className="font-bold text-lg text-brand-navy leading-tight mb-2">{product.nombre}</h3>
                        <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                          {product.descripcion}
                        </p>
                        
                        <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                          <span className="font-black text-2xl text-brand-navy">€{product.precio.toFixed(2)}</span>
                          <button 
                            onClick={() => addToCart(product)}
                            className="bg-gray-100 text-brand-navy hover:bg-brand-primary hover:text-white p-3 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2"
                            title="Añadir al carrito"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
