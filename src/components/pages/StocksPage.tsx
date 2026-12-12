import { useState, useMemo } from 'react';
import { Image } from '@/components/ui/image';
import { Button } from '@/components/ui/button';
import { ChevronDown, MessageCircle } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface StockItem {
  id: string;
  name: string;
  image: string;
  category: string;
  colors: string[];
}

const STOCK_ITEMS: StockItem[] = [
  {
    id: '1',
    name: 'Remy Tape invisible 22 pulgadas rojas',
    image: 'https://static.wixstatic.com/media/37e681_9aa4c187bb3d47a391eb8f141ce8fca6~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Rojo', 'Rojo Oscuro', 'Rojo Vino', 'Naranja'],
  },
  {
    id: '2',
    name: 'Remy K tip 22 pulgadas',
    image: 'https://static.wixstatic.com/media/37e681_67ba61d5834645378a8c112ea99b1f39~mv2.jpg',
    category: 'K Tip',
    colors: ['Rubio', 'Rojo', 'Castaño', 'Negro', 'Castaño Claro'],
  },
  {
    id: '3',
    name: 'Remy I tip 22 pulgadas',
    image: 'https://static.wixstatic.com/media/37e681_36a88475363f4c6b967049fe5b58f939~mv2.jpg',
    category: 'I Tip',
    colors: ['Rubio', 'Castaño', 'Negro', 'Rojo', 'Castaño Oscuro'],
  },
  {
    id: '4',
    name: 'Remy Tape invisible 22 pulgadas Balyages ligero',
    image: 'https://static.wixstatic.com/media/37e681_58ee54de5fc84861bc0b904b24954de3~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Rubio Claro', 'Rubio Medio', 'Rubio Oscuro'],
  },
  {
    id: '5',
    name: 'Virgen TAPE NORMAL 22 pulgadas',
    image: 'https://static.wixstatic.com/media/37e681_37ed3e03a28c4cbcb73f37255bb8d03b~mv2.jpg',
    category: 'Tape Normal',
    colors: ['Rubio', 'Castaño', 'Negro', 'Rubio Oscuro'],
  },
  {
    id: '6',
    name: 'Remy Cortina 22 pulgadas',
    image: 'https://static.wixstatic.com/media/37e681_66b621050bb54dc7837bdf4e65e4596e~mv2.jpg',
    category: 'Cortina',
    colors: ['Negro', 'Rojo', 'Castaño', 'Rubio', 'Amarillo'],
  },
  {
    id: '7',
    name: 'Remy Tape invisible 22 pulgadas Balyages medio 2',
    image: 'https://static.wixstatic.com/media/37e681_e022157d5b8243e78a511f3d5be03398~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Rubio Medio', 'Rubio Oscuro', 'Castaño Claro'],
  },
  {
    id: '8',
    name: 'Remy Tape invisible 22 pulgadas oscuros',
    image: 'https://static.wixstatic.com/media/37e681_e333434b5aa0418387eaa1d683f71bec~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Castaño Oscuro', 'Negro', 'Castaño Medio'],
  },
  {
    id: '9',
    name: 'Remy Nano ring 22 pulgadas',
    image: 'https://static.wixstatic.com/media/37e681_4ce88b1bf8864551b4d50beef02440a5~mv2.jpg',
    category: 'Nano Ring',
    colors: ['Negro', 'Rubio', 'Rojo', 'Castaño', 'Naranja'],
  },
  {
    id: '10',
    name: 'Remy Tape invisible 22 pulgadas Rubias',
    image: 'https://static.wixstatic.com/media/37e681_8e075148daef42428514ae0419ad039d~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Rubio Claro', 'Rubio Medio', 'Rubio Oscuro', 'Rubio Platinado'],
  },
  {
    id: '11',
    name: 'Remy Nano ring 22 pulgadas Colores',
    image: 'https://static.wixstatic.com/media/37e681_94ad24ea8b6e40ecac4b9554347744b2~mv2.jpg',
    category: 'Nano Ring',
    colors: ['Rojo', 'Naranja', 'Castaño', 'Rubio', 'Negro'],
  },
  {
    id: '12',
    name: 'Remy Tape invisible 22 pulgadas Balyages medio',
    image: 'https://static.wixstatic.com/media/37e681_b5408c8fb7f44a03ad8c309a95b6b7bf~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Rubio Medio', 'Rubio Oscuro', 'Castaño Claro', 'Castaño Medio'],
  },
  {
    id: '13',
    name: 'Remy Tape invisible 22 pulgadas oscuro 2',
    image: 'https://static.wixstatic.com/media/37e681_0776e950bd0d44f69627f77798ac2087~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Negro', 'Castaño Oscuro', 'Castaño Muy Oscuro'],
  },
  {
    id: '14',
    name: 'Virgen TAPE NORMAL 22 pulgadas Colores',
    image: 'https://static.wixstatic.com/media/37e681_a3b90d385cb94e7f9f053ce21f490e45~mv2.jpg',
    category: 'Tape Normal',
    colors: ['Rubio', 'Castaño', 'Negro', 'Rojo', 'Naranja'],
  },
  {
    id: '15',
    name: 'Remy TAPE NORMAL 22 pulgadas',
    image: 'https://static.wixstatic.com/media/37e681_966e7dc351d64b188413f8b3de4ba9a1~mv2.jpg',
    category: 'Tape Normal',
    colors: ['Rubio', 'Castaño', 'Negro', 'Rojo', 'Naranja'],
  },
  {
    id: '16',
    name: 'Remy TAPE NORMAL 22 pulgadas Oscuros',
    image: 'https://static.wixstatic.com/media/37e681_507967ba7653486b9a0cf710572d480a~mv2.jpg',
    category: 'Tape Normal',
    colors: ['Negro', 'Castaño Oscuro', 'Castaño Muy Oscuro'],
  },
  {
    id: '17',
    name: 'Virgen TAPE invisible 22 pulgadas',
    image: 'https://static.wixstatic.com/media/37e681_6848e558ca814309b044c7e0040c1c35~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Rubio Claro', 'Rubio Medio', 'Rubio Oscuro', 'Rubio Platinado'],
  },
  {
    id: '18',
    name: 'Remy Tape invisible 22 pulgadas Balyages oscuro',
    image: 'https://static.wixstatic.com/media/37e681_44e3ae9dfbbf41bc8cfd3bf7856d337e~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Castaño Oscuro', 'Negro', 'Castaño Medio'],
  },
  {
    id: '19',
    name: 'Remy Tape invisible 22 pulgadas negras',
    image: 'https://static.wixstatic.com/media/37e681_2d9e2352ac744a39b9d9cfa795ba74ac~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Negro', 'Negro Profundo'],
  },
  {
    id: '20',
    name: 'Remy K tip 22 pulgadas Colores',
    image: 'https://static.wixstatic.com/media/37e681_2d5ca68f5d864e8685c15e37d6892a0b~mv2.jpg',
    category: 'K Tip',
    colors: ['Rojo', 'Naranja', 'Castaño', 'Rubio', 'Negro'],
  },
  {
    id: '21',
    name: 'Remy Tape invisible 22 pulgadas Balyages oscuro2',
    image: 'https://static.wixstatic.com/media/37e681_6ca2fea4611e498cb699484c386f09ea~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Castaño Oscuro', 'Negro', 'Castaño Medio'],
  },
  {
    id: '22',
    name: 'Remy Tape invisible 22 pulgadas',
    image: 'https://static.wixstatic.com/media/37e681_a356702147954e5796c523aeecf5eaa3~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Rubio Claro', 'Rubio Medio', 'Rubio Oscuro', 'Castaño Claro'],
  },
  {
    id: '23',
    name: 'Remy Tape invisible 22 pulgadas Balyages oscuro2',
    image: 'https://static.wixstatic.com/media/37e681_95bd795c85774b888b4da266785b7510~mv2.jpg',
    category: 'Tape Invisible',
    colors: ['Castaño Oscuro', 'Negro', 'Castaño Medio'],
  },
];

const CATEGORIES = ['Todos', 'Tape Invisible', 'K Tip', 'I Tip', 'Tape Normal', 'Cortina', 'Nano Ring'];

export default function StocksPage() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    return STOCK_ITEMS.filter((item) => {
      const categoryMatch = selectedCategory === 'Todos' || item.category === selectedCategory;
      const colorMatch = selectedColors.length === 0 || selectedColors.some((color) => item.colors.includes(color));
      return categoryMatch && colorMatch;
    });
  }, [selectedCategory, selectedColors]);

  const allColors = useMemo(() => {
    const colors = new Set<string>();
    STOCK_ITEMS.forEach((item) => {
      item.colors.forEach((color) => colors.add(color));
    });
    return Array.from(colors).sort();
  }, []);

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hola, estoy interesado en los productos de LUX HAIR. Me gustaría obtener más información sobre el inventario disponible.`
    );
    window.open(`https://wa.me/525539555886?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 w-full">
        {/* Hero Section */}
        <section className="w-full bg-gradient-to-b from-[#F5F1EA] to-white py-12 md:py-16">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
            <h1 className="font-heading text-5xl md:text-6xl text-primary mb-4">Inventario</h1>
            <p className="font-paragraph text-lg text-secondary max-w-2xl">
              Explora nuestro completo catálogo de extensiones de cabello remy de la más alta calidad. Filtra por tipo de aplicación y color para encontrar exactamente lo que necesitas.
            </p>
          </div>
        </section>

        {/* Filters Section */}
        <section className="w-full border-b border-[rgba(139,115,85,0.15)] bg-white">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 py-8">
            {/* Category Filter */}
            <div className="mb-8">
              <h3 className="font-heading text-xl text-primary mb-4">Tipo de Aplicación</h3>
              <div className="flex flex-wrap gap-3">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-paragraph text-sm transition-all ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-[#F5F1EA] text-primary hover:bg-[#E8DFD5]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div>
              <button
                onClick={() => setExpandedCategory(expandedCategory === 'colors' ? null : 'colors')}
                className="flex items-center gap-2 font-heading text-xl text-primary mb-4 hover:opacity-75 transition-opacity"
              >
                Color
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${expandedCategory === 'colors' ? 'rotate-180' : ''}`}
                />
              </button>
              {expandedCategory === 'colors' && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {allColors.map((color) => (
                    <button
                      key={color}
                      onClick={() => toggleColor(color)}
                      className={`px-3 py-2 rounded-lg font-paragraph text-sm transition-all ${
                        selectedColors.includes(color)
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-[#F5F1EA] text-primary hover:bg-[#E8DFD5]'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Results Count */}
        <section className="w-full bg-white border-b border-[rgba(139,115,85,0.15)]">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 py-4">
            <p className="font-paragraph text-sm text-secondary">
              Mostrando <span className="font-bold">{filteredItems.length}</span> de{' '}
              <span className="font-bold">{STOCK_ITEMS.length}</span> productos
            </p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="w-full bg-white py-12 md:py-16">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredItems.map((item) => (
                  <div
                    key={item.id}
                    className="group flex flex-col bg-white border border-[rgba(139,115,85,0.1)] rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="relative overflow-hidden bg-[#F5F1EA] aspect-square">
                      <Image
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        width={400}
                      />
                    </div>
                    <div className="flex flex-col flex-1 p-4">
                      <p className="font-paragraph text-xs text-secondary mb-2 uppercase tracking-wide">
                        {item.category}
                      </p>
                      <h3 className="font-heading text-lg text-primary mb-3 line-clamp-2">
                        {item.name}
                      </h3>
                      <div className="mb-4 flex-1">
                        <p className="font-paragraph text-xs text-secondary mb-2">Colores disponibles:</p>
                        <div className="flex flex-wrap gap-1">
                          {item.colors.map((color) => (
                            <span
                              key={color}
                              className="inline-block px-2 py-1 bg-[#F5F1EA] text-primary font-paragraph text-xs rounded"
                            >
                              {color}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Button
                        onClick={handleWhatsApp}
                        className="w-full bg-primary text-primary-foreground hover:opacity-90 transition-opacity font-paragraph"
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Consultar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="font-heading text-2xl text-primary mb-2">No hay productos</p>
                <p className="font-paragraph text-secondary">
                  Intenta ajustar tus filtros para ver más resultados
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full bg-gradient-to-r from-[#D9D2C9] to-[#E8DFD5] py-12 md:py-16">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 text-center">
            <h2 className="font-heading text-4xl md:text-5xl text-primary mb-4">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="font-paragraph text-lg text-secondary mb-8 max-w-2xl mx-auto">
              Contacta con nuestro equipo a través de WhatsApp para consultar disponibilidad y realizar pedidos personalizados.
            </p>
            <Button
              onClick={handleWhatsApp}
              className="bg-primary text-primary-foreground hover:opacity-90 transition-opacity font-paragraph text-base px-8 py-3 h-auto"
            >
              <MessageCircle className="h-5 w-5 mr-2" />
              Contactar por WhatsApp
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
