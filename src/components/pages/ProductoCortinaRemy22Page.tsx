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
                src="https://static.wixstatic.com/media/37e681_66b621050bb54dc7837bdf4e65e4596e~mv2.jpg"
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
                  Conoce la Cortina Remy de 22 pulgadas. Mira la fotografía real de LUX HAIR y consulta el tono que mejor combina con tu cabello.
                </p>
                <ul className="space-y-2 text-secondary font-paragraph text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-buttonbackground mt-1">✓</span>
                    <span>Fotografía real del producto</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-buttonbackground mt-1">✓</span>
                    <span>Presentación en cortina</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-buttonbackground mt-1">✓</span>
                    <span>Consulta los tonos disponibles</span>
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
                  <p className="text-xs text-secondary mt-2 font-paragraph">
                    Consulta con nuestro equipo si buscas otro largo
                  </p>
                </div>

                {/* Tone Selector */}
                <div>
                  <label className="block font-heading text-sm text-secondary mb-3">
                    Tono
                  </label>
                  <input
                    type="text"
                    placeholder="Consultar tonos disponibles"
                    value={selectedTone}
                    onChange={(e) => setSelectedTone(e.target.value)}
                    className="w-full px-4 py-2 border border-buttonborder rounded font-paragraph text-sm focus:outline-none focus:ring-2 focus:ring-buttonbackground"
                  />
                  <p className="text-xs text-secondary mt-2 font-paragraph">
                    Especifica el tono deseado en tu consulta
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

              {/* Price Notice */}
              <div className="bg-buttonbackground bg-opacity-30 border border-buttonbackground rounded p-4 mb-8">
                <p className="font-paragraph text-sm text-secondary">
                  <strong>Precio y disponibilidad por confirmar</strong>
                </p>
              </div>

              {/* WhatsApp Button */}
              <Button
                onClick={handleWhatsAppClick}
                className="w-full bg-primary hover:bg-secondary text-white font-heading text-base py-3 rounded transition-colors"
              >
                Consultar por WhatsApp
              </Button>
              <p className="text-xs text-secondary text-center mt-3 font-paragraph">
                +52 55 3955 5886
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
                    Esta cortina Remy de 22 pulgadas se muestra con una fotografía real de LUX HAIR. La imagen permite revisar su apariencia general antes de solicitar más información.
                  </p>
                  <p>
                    Para confirmar el material, el peso por pieza y el método de instalación recomendado, consulta las especificaciones vigentes con nuestro equipo.
                  </p>
                  <p>
                    El tono de la fotografía puede variar según la luz y la pantalla. Confirma el color antes de realizar un pedido.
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
                    Indícanos el tono que buscas o comparte una referencia de color. Te ayudaremos a revisar las opciones disponibles.
                  </p>
                  <p>
                    Para seleccionar el tono perfecto, te recomendamos:
                  </p>
                  <ul className="list-disc list-inside space-y-2 ml-2">
                    <li>Comparar bajo luz natural</li>
                    <li>Considerar el tono de raíz y puntas</li>
                    <li>Consultar con un profesional</li>
                  </ul>
                  <p>
                    Consulta la disponibilidad del tono elegido con nuestro equipo.
                  </p>
                </div>
              </div>

              {/* Antes de elegir */}
              <div>
                <h2 className="font-heading text-2xl text-primary mb-4">
                  Antes de elegir
                </h2>
                <div className="space-y-4 font-paragraph text-secondary text-sm leading-relaxed">
                  <p>
                    Compara el tono con tu cabello a la luz del día y considera el resultado que buscas.
                  </p>
                  <p>
                    Si tienes dudas sobre el largo, el tono o la presentación, nuestro equipo puede orientarte antes de comprar.
                  </p>
                  <p>
                    Elige la cantidad que necesitas y confirma precio y disponibilidad antes de realizar tu pedido.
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
                    <p className="font-semibold mb-1">¿Cómo confirmo las especificaciones?</p>
                    <p>Solicítanos los datos actualizados del material, peso y presentación antes de comprar.</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">¿Cómo elijo el tono?</p>
                    <p>Escribe el tono deseado en el formulario. También puedes compartir una referencia con nuestro equipo.</p>
                  </div>
                  <div>
                    <p className="font-semibold mb-1">¿Hay precio y disponibilidad?</p>
                    <p>Te confirmaremos precio y disponibilidad según el tono y la cantidad elegidos.</p>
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
