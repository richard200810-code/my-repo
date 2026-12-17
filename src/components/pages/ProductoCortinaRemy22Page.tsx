import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Image } from '@/components/ui/image';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function ProductoCortinaRemy22Page() {
  const [selectedLength, setSelectedLength] = useState('22');
  const [selectedTone, setSelectedTone] = useState('');
  const [quantity, setQuantity] = useState(1);

  const handleWhatsAppClick = () => {
    const productName = 'Cortina Remy';
    const length = '22 pulgadas';
    const tone = selectedTone || 'Consultar tonos disponibles';
    const message = `Hola, me interesa: ${productName} · ${length} · Tono: ${tone} · Cantidad: ${quantity}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/5255395558886?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-1 w-full">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-[100rem] mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2 text-sm font-paragraph">
              <a href="/" className="text-primary hover:underline">Inicio</a>
              <ChevronRight size={16} className="text-secondary" />
              <a href="/products" className="text-primary hover:underline">Productos</a>
              <ChevronRight size={16} className="text-secondary" />
              <span className="text-secondary">Cortina Remy 22"</span>
            </div>
          </div>
        </div>

        {/* Product Section */}
        <div className="max-w-[100rem] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

            {/* Product Image */}
            <div className="flex items-center justify-center bg-white rounded-lg p-4 sm:p-6 lg:p-8 border border-gray-100">
              <Image
                src="https://static.wixstatic.com/media/37e681_1335c27faa324cfabf95b39a6083e334~mv2.png"
                alt="Cortina Remy 22 pulgadas"
                width={400}
                className="w-full h-auto object-contain"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-start">
              {/* Title */}
              <h1 className="font-heading text-4xl sm:text-5xl text-primary mb-4 leading-tight">
                Cortina Remy
              </h1>
              <p className="font-heading text-2xl text-secondary mb-6">
                22 pulgadas
              </p>

              {/* Selling Points */}
              <div className="mb-8 space-y-3">
                <p className="font-paragraph text-base text-secondary leading-relaxed">
                  Descubre la Cortina Remy de 22 pulgadas. Cabello de calidad premium en presentación de cortina, perfecto para transformar tu look con elegancia y volumen.
                </p>
                <ul className="space-y-2 text-secondary font-paragraph text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-buttonbackground mt-1">✓</span>
                    <span>Cabello Remy de alta calidad</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-buttonbackground mt-1">✓</span>
                    <span>Largo de 22 pulgadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-buttonbackground mt-1">✓</span>
                    <span>Variedad de tonos disponibles</span>
                  </li>
                </ul>
              </div>

              {/* Selectors */}
              <div className="space-y-6 mb-8">

                {/* Length Selector */}
                <div>
                  <label className="block font-heading text-sm text-secondary mb-3">
                    Largo
                  </label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setSelectedLength('22')}
                      className={`px-4 py-2 rounded border font-paragraph text-sm transition-all ${
                        selectedLength === '22'
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white text-primary border-buttonborder hover:bg-buttonbackground'
                      }`}
                    >
                      22"
                    </button>
                  </div>
                </div>

                {/* Tone Selector */}
                <div>
                  <label className="block font-heading text-sm text-secondary mb-3">
                    Tono
                  </label>
                  <input
                    type="text"
                    placeholder="Selecciona un tono"
                    value={selectedTone}
                    onChange={(e) => setSelectedTone(e.target.value)}
                    className="w-full px-4 py-2 border border-buttonborder rounded font-paragraph text-sm focus:outline-none focus:ring-2 focus:ring-buttonbackground"
                  />
                  <p className="text-xs text-secondary mt-2 font-paragraph">
                    Tonos disponibles por consulta
                  </p>
                </div>

                {/* Quantity */}
                <div>
                  <label className="block font-heading text-sm text-secondary mb-3">
                    Cantidad
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-2 border border-buttonborder rounded hover:bg-buttonbackground transition-colors"
                    >
                      −
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 px-3 py-2 border border-buttonborder rounded text-center font-paragraph text-sm focus:outline-none focus:ring-2 focus:ring-buttonbackground"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-2 border border-buttonborder rounded hover:bg-buttonbackground transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Price Section */}
              <div className="mb-8">
                <p className="font-heading text-3xl text-primary font-bold">
                  MXN $3,005
                </p>
              </div>

              {/* Purchase Button */}
              <Button
                disabled
                className="w-full bg-gray-300 text-gray-600 font-heading text-base py-3 rounded cursor-not-allowed"
              >
                Comprar
              </Button>
              <p className="text-xs text-secondary text-center mt-3 font-paragraph">
                Pago en línea próximamente
              </p>
            </div>
          </div>
        </div>

        {/* Product Details Sections */}
        <div className="bg-buttonbackground bg-opacity-20 py-12 sm:py-16">
          <div className="max-w-[100rem] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">

              {/* Detalles del Producto */}
              <div>
                <h2 className="font-heading text-2xl text-primary mb-4">
                  Detalles del producto
                </h2>
                <div className="space-y-4 font-paragraph text-secondary text-sm leading-relaxed">
                  <p>
                    La Cortina Remy de 22 pulgadas es una extensión de cabello natural de alta calidad, ideal para agregar volumen y largo a tu cabello. Presentada en formato de cortina para facilitar su aplicación.
                  </p>
                  <p>
                    Cabello 100% Remy, lo que garantiza que todas las cutículas están orientadas en la misma dirección, proporcionando un aspecto natural y duradero.
                  </p>
                  <p>
                    El tono puede variar ligeramente según la iluminación. Te recomendamos revisar la imagen en diferentes condiciones de luz para elegir el que mejor se adapte a tu cabello.
                  </p>
                </div>
              </div>

              {/* Cómo Elegir el Tono */}
              <div>
                <h2 className="font-heading text-2xl text-primary mb-4">
                  Cómo elegir el tono
                </h2>
                <div className="space-y-4 font-paragraph text-secondary text-sm leading-relaxed">
                  <p>
                    Elige el tono que mejor se adapte a tu cabello natural o al resultado que deseas lograr. Contamos con una amplia variedad de tonos para que encuentres el perfecto.
                  </p>
                  <p>
                    Para seleccionar el tono ideal, te recomendamos:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-2">
                    <li>Comparar bajo luz natural</li>
                    <li>Considerar el tono de raíz y puntas de tu cabello</li>
                    <li>Consultar con un profesional si lo necesitas</li>
                  </ul>
                  <p>
                    Si tienes dudas sobre qué tono elegir, nuestro equipo está disponible para ayudarte.
                  </p>
                </div>
              </div>

              {/* Antes de elegir */}
              <div>
                <h2 className="font-heading text-2xl text-primary mb-4">
                  Antes de comprar
                </h2>
                <div className="space-y-4 font-paragraph text-secondary text-sm leading-relaxed">
                  <p>
                    Verifica que el largo y el tono sean los que buscas. La Cortina Remy de 22 pulgadas es perfecta para un look voluminoso y natural.
                  </p>
                  <p>
                    Considera tu tipo de cabello y el resultado que deseas lograr. Si tienes dudas sobre la aplicación o el cuidado, nuestro equipo puede orientarte.
                  </p>
                  <p>
                    Selecciona la cantidad que necesitas y procede con tu compra. Estamos aquí para ayudarte a conseguir el look que deseas.
                  </p>
                </div>
              </div>

              {/* Preguntas Frecuentes */}
              <div>
                <h2 className="font-heading text-2xl text-primary mb-4">
                  Preguntas frecuentes
                </h2>
                <div className="space-y-4 font-paragraph text-secondary text-sm leading-relaxed">
                  <div>
                    <p className="font-semibold mb-1">¿Qué es el cabello Remy?</p>
                    <p>El cabello Remy es cabello natural de alta calidad donde todas las cutículas están orientadas en la misma dirección, garantizando durabilidad y un aspecto natural.</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">¿Cómo elijo el tono correcto?</p>
                    <p>Compara el tono con tu cabello bajo luz natural. Si buscas un tono específico, escríbelo en el campo de selección y nuestro equipo te confirmará la disponibilidad.</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">¿Cuál es el precio?</p>
                    <p>El precio es MXN $3,005 por la Cortina Remy de 22 pulgadas. Puedes seleccionar la cantidad que necesites.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
