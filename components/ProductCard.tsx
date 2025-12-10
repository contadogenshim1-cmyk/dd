import React from 'react';
import { ShieldCheck, Cpu, Zap } from 'lucide-react';
import { Product } from '../types';
import { Button } from './Button';
import { ShinyText } from './ShinyText';
import { useTranslation } from 'react-i18next';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t } = useTranslation();
  return (
    <div className="group relative bg-graphite-800/40 backdrop-blur-sm border border-neutral-800 p-8 hover:border-metal-red/60 transition-colors duration-500 overflow-hidden flex flex-col h-full">
      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-metal-red/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-0 right-0 w-[1px] h-8 bg-metal-red/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-0 right-0 h-[1px] w-8 bg-metal-red/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="mb-6">
        <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-bold tracking-[0.2em] text-metal-red uppercase">{product.status === 'available' ? t('product.status.active') : t('product.status.private')}</span>
            <ShieldCheck className="w-5 h-5 text-neutral-600 group-hover:text-metal-red transition-colors duration-300" />
        </div>
        <h3 className="text-3xl font-bold mb-1">
          <ShinyText>{t(product.name)}</ShinyText>
        </h3>
        <p className="text-neutral-500 font-medium tracking-wide text-sm">{t(product.tagline)}</p>
      </div>

      <div className="space-y-4 mb-8 flex-grow">
        {product.features.map((feature, idx) => (
          <div key={idx} className="flex items-center gap-3 group/item">
            <div className="w-1 h-1 bg-neutral-600 group-hover/item:bg-metal-red transition-colors duration-300" />
            <span className="text-neutral-400 text-sm group-hover/item:text-neutral-200 transition-colors duration-300">
              {t(feature)}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-6 border-t border-neutral-800/50 flex items-center justify-between">
        <div>
           <span className="block text-xs text-neutral-500 uppercase tracking-wider">{t('products.lifetime_access')}</span> 
           <span className="text-xl font-bold text-neutral-200">{product.price}</span>
        </div>
        <Button variant="secondary" className="px-6 py-2 text-xs" icon={false} onClick={() => window.open('https://discord.gg/7zj3GfFeX', '_blank')}>
          {t('products.buy')}
        </Button>
      </div>
    </div>
  );
};