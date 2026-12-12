import { useState } from 'react';
import { X } from 'lucide-react';
import { Image } from '@/components/ui/image';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

interface ColorCard {
  id: number;
  image: string;
  colorCodes: string[];
}

const colorCards: ColorCard[] = [
  {
    id: 1,
    image: 'https://static.wixstatic.com/media/37e681_a079f7d415b34b5bb7cd3339caec5385~mv2.jpg',
    colorCodes: ['P9/613', 'P8/613', 'P18A/VB/613', 'VB/613', 'P12/silver']
  },
  {
    id: 2,
    image: 'https://static.wixstatic.com/media/37e681_0f704e298954481ead73b4e87447e359~mv2.jpg',
    colorCodes: ['VB', 'P18A/silver', 'VB/ice', 'P9/55', 'P9A/55', 'P7/9A']
  },
  {
    id: 3,
    image: 'https://static.wixstatic.com/media/37e681_20e816bbd29e4c029da5b294a3811823~mv2.jpg',
    colorCodes: ['P7/ice-B', 'Silver/7/pla-B', 'P7/pla-B', 'P7/silver-B', 'P7/20-B', 'P7/55-B', 'P7/613-B']
  },
  {
    id: 4,
    image: 'https://static.wixstatic.com/media/37e681_eba744c7bbac470d967f7badceb0657a~mv2.jpg',
    colorCodes: ['#1', '#NC', '#1A', '#1B', '#1A-95', '#2', '#4', '#6']
  },
  {
    id: 5,
    image: 'https://static.wixstatic.com/media/37e681_b4e1cbb52a0f42b8a68db2119c465cab~mv2.jpg',
    colorCodes: ['P6/16', 'P3q/27', 'P4q/613q', 'P3q/60c', 'T7/ice', 'T7-B', 'T5/9/silver']
  },
  {
    id: 6,
    image: 'https://static.wixstatic.com/media/37e681_24c654e2e82a49ccbf56d376a3e24b17~mv2.jpg',
    colorCodes: ['P4/20', 'P2r/60C', 'T5-7/20', 'SB', 'T3/20', 'T5A/60']
  },
  {
    id: 7,
    image: 'https://static.wixstatic.com/media/37e681_ff95cdc783d74e54ac71cfb2beb9a774~mv2.jpg',
    colorCodes: ['P2/8', 'P2/8A', 'P4/6/7', 'P4/8', 'P4/18', 'P4/CL', 'P4/27']
  },
  {
    id: 8,
    image: 'https://static.wixstatic.com/media/37e681_58eff54a378d460f9b9d55468b25210c~mv2.jpg',
    colorCodes: ['Silver/7/pla-W', 'P7/pla-W', 'P7/ice-W', 'P7/silver', 'P7/silver-W', 'T4-M4/5A (so)', 'T7/ice/7-W']
  },
  {
    id: 9,
    image: 'https://static.wixstatic.com/media/37e681_1420c2dfaf914210825809e3b9705967~mv2.jpg',
    colorCodes: ['Silver', 'Ice', 'P', 'Platinum', 'silver/ice', '1001A', '#613', '#60']
  },
  {
    id: 10,
    image: 'https://static.wixstatic.com/media/37e681_f08fb8980f694e3591d2bde33d1dc428~mv2.jpg',
    colorCodes: ['R2-DXB/18', 'P2/5Q', 'P1A-95/5Q', 'P4/22', 'DU', 'T1B-4/8', 'T1C-4/18/2', '4/46', 'T1C/24', 'BM']
  },
  {
    id: 11,
    image: 'https://static.wixstatic.com/media/37e681_83739b3252ea44618e99137802ca739e~mv2.jpg',
    colorCodes: ['P7/55-W', 'P7/613-W', 'P7/20-W', 'P2/613', 'P2/ice', 'P1A-95/60ash']
  },
  {
    id: 12,
    image: 'https://static.wixstatic.com/media/37e681_2aa72c50920041e1a568dd3b1922a2ac~mv2.jpg',
    colorCodes: ['Silver', 'grey', '60', 'ash', '#34', '#30', '#33', '#99J', '#530', '#350']
  }
];

export default function StocksEnChinaPage() {
  const [selectedCard, setSelectedCard] = useState<ColorCard | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="w-full max-w-[100rem] mx-auto px-4 py-12 md:py-16">
        {/* Page Header */}
        <div className="mb-12 md:mb-16">
          <h1 className="font-heading text-5xl md:text-6xl text-primary mb-4">
            Stock en China · 7 días a México
          </h1>
          <p className="font-paragraph text-lg text-secondary max-w-2xl">
            Explora los tonos por código. Consulta disponibilidad antes de confirmar el pedido.
          </p>
        </div>

        {/* Color Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {colorCards.map((card) => (
            <div key={card.id} className="flex flex-col">
              {/* Image Container */}
              <button
                onClick={() => setSelectedCard(card)}
                className="mb-4 overflow-hidden rounded-lg bg-white hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Image
                  src={card.image}
                  alt={`Carta ${String(card.id).padStart(2, '0')}`}
                  width={400}
                  height={500}
                  className="w-full h-auto object-cover"
                />
              </button>

              {/* Card Label */}
              <h2 className="font-heading text-2xl text-primary mb-3">
                Carta {String(card.id).padStart(2, '0')}
              </h2>

              {/* Color Codes */}
              <div className="flex flex-wrap gap-2">
                {card.colorCodes.map((code, idx) => (
                  <span
                    key={idx}
                    className="inline-block px-3 py-1 bg-buttonbackground text-primary text-sm font-paragraph rounded"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Modal for Full Image */}
      {selectedCard && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] bg-white rounded-lg overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCard(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6 text-primary" />
            </button>

            {/* Full Image */}
            <Image
              src={selectedCard.image}
              alt={`Carta ${String(selectedCard.id).padStart(2, '0')} - Full`}
              width={800}
              height={1000}
              className="w-full h-auto"
            />

            {/* Color Codes in Modal */}
            <div className="p-6 bg-background">
              <h3 className="font-heading text-2xl text-primary mb-4">
                Carta {String(selectedCard.id).padStart(2, '0')}
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedCard.colorCodes.map((code, idx) => (
                  <span
                    key={idx}
                    className="inline-block px-3 py-2 bg-white text-primary text-sm font-paragraph rounded border border-primary"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
