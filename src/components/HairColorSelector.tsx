import { Image } from '@/components/ui/image';
import { allColors } from '@/lib/colorData';
import { Search, X } from 'lucide-react';
import { useState } from 'react';

interface HairColor {
  code: string;
  series: 'virgin' | 'remy' | 'customized' | 'additional';
  seriesLabel: string;
  imageUrl?: string;
  hasImage: boolean;
}

interface HairColorSelectorProps {
  onSelect?: (code: string) => void;
  selectedCode?: string;
  compact?: boolean;
}

export default function HairColorSelector({ onSelect, selectedCode, compact = false }: HairColorSelectorProps) {
  const [selectedColor, setSelectedColor] = useState<HairColor | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredColors = allColors.filter(c => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase().trim();
      if (!c.code.toLowerCase().includes(q)) return false;
    }
    return true;
  });


  const handleSelectColor = (color: HairColor) => {
    setSelectedColor(color);
    if (onSelect) onSelect(color.code);
  };

  const currentSelected = selectedColor || filteredColors.find(c => c.code === selectedCode);

  return (
    <div className="w-full">
      {/* Search and Filters */}
      <div className="space-y-4 mb-8">
        {/* Search Bar */}
        <div>
          <label className="font-paragraph text-sm text-secondary/70 block mb-3 uppercase tracking-wide">
            Buscar código
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-secondary/40" />
            <input
              type="text"
              placeholder="Ej: 613, P9A/24, R2-P9A/16A..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-secondary/20 bg-white text-secondary placeholder-secondary/40 font-paragraph text-sm focus:outline-none focus:border-secondary/50"
            />
          </div>
        </div>

      </div>

      {/* Selected Preview - Large Square at Top */}
      {currentSelected && (
        <div className="mb-12 p-8 border border-secondary/20 bg-secondary/2">
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Large Hair Square Preview */}
            <div className="flex-shrink-0">
              <div className="relative w-44 h-44 md:w-56 md:h-56 border border-secondary/20 rounded-md bg-white p-2">

                {/* Hair Image or Placeholder */}
                <div className="w-full h-full overflow-hidden bg-secondary/5 flex items-center justify-center">
                  {currentSelected.hasImage && currentSelected.imageUrl ? (
                    <Image
                      src={currentSelected.imageUrl}
                      alt={currentSelected.code}
                      className="w-full h-full object-cover"
                      width={420}
                    />
                  ) : (
                    <div className="text-center px-4">
                      <p className="font-paragraph text-xs text-secondary/50">Imagen pendiente</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Text Info */}
            <div className="flex-1">
              <div className="mb-4">
                <h3 className="font-heading text-3xl md:text-4xl text-secondary mb-2">
                  {currentSelected.code}
                </h3>
                <p className="font-paragraph text-lg text-secondary/70">
                  {currentSelected.seriesLabel}
                </p>
              </div>
              <div className="space-y-2 text-sm font-paragraph text-secondary/60">
                <p><span className="font-semibold">Código:</span> {currentSelected.code}</p>
                {!currentSelected.hasImage && (
                  <p className="text-secondary/70 italic">Imagen pendiente</p>
                )}
              </div>
            </div>

            {/* Close Button */}
            {selectedColor && (
              <button
                onClick={() => setSelectedColor(null)}
                className="p-2 hover:bg-secondary/10 transition-colors"
              >
                <X size={24} className="text-secondary" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Color Grid - Square Reference Cards */}
      <div className="mb-8">
        <p className="font-paragraph text-sm text-secondary/60 mb-6">
          {filteredColors.length} referencias de tono
        </p>
        <div className={`grid gap-4 md:gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4`}>
          {filteredColors.map((color, index) => (
            <button
              key={`${color.series}-${color.code}-${index}`}
              onClick={() => handleSelectColor(color)}
              className="flex flex-col items-stretch gap-2 text-left"
              style={{
                backgroundColor: 'transparent',
                border: 'none',
                boxShadow: 'none'
              }}
              title={color.code}
            >
              {/* Square Swatch - Image with border-radius and thin border */}
              <div className="relative">
                <div
                  className={`w-full aspect-square overflow-hidden flex items-center justify-center ${
                    selectedColor?.code === color.code || selectedCode === color.code
                      ? 'ring-4 ring-secondary ring-offset-2'
                      : ''
                  }`}
                  style={{
                    backgroundColor: color.hasImage ? 'transparent' : '#f0f0f0',
                    borderRadius: '8px',
                    border: '1px solid rgba(73,63,54,0.10)',
                    transform: 'scale(1)',
                    transformOrigin: 'center',
                    transition: 'transform 300ms ease-in-out'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.01)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  {color.hasImage && color.imageUrl ? (
                    <Image
                      src={color.imageUrl}
                      alt={color.code}
                      loading="lazy"
                      className="w-full h-full object-cover"
                      width={420}
                    />
                  ) : (
                    <span className="text-sm text-secondary/50 font-medium text-center px-3">Foto pendiente</span>
                  )}
                </div>
              </div>

              {/* Code Label */}
              <span className={`font-paragraph text-base font-semibold text-center leading-tight break-all ${
                selectedColor?.code === color.code || selectedCode === color.code
                  ? 'text-secondary'
                  : 'text-secondary/70'
              }`}>
                {color.code}
              </span>
              <span className="font-paragraph text-[10px] uppercase tracking-wide text-secondary/50 text-center">{color.seriesLabel}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredColors.length === 0 && (
        <div className="py-12 text-center">
          <p className="font-paragraph text-secondary/60">
            No hay referencias de tono con los filtros seleccionados.
          </p>
        </div>
      )}
    </div>
  );
}
