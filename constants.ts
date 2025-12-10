import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'prod_01',
    name: 'product.aim_color_flex.name',
    tagline: 'product.aim_color_flex.tagline',
    price: 'R$ 89,90',
    status: 'available',
    features: [
      'product.aim_color_flex.features.0',
      'product.aim_color_flex.features.1',
      'product.aim_color_flex.features.2',
      'product.aim_color_flex.features.3'
    ]
  },
  {
    id: 'prod_02',
    name: 'product.aim_color_adapts.name',
    tagline: 'product.aim_color_adapts.tagline',
    price: 'R$ 89,90',
    status: 'available',
    features: [
      'product.aim_color_adapts.features.0',
      'product.aim_color_adapts.features.1',
      'product.aim_color_adapts.features.2',
      'product.aim_color_adapts.features.3'
    ]
  },
  {
    id: 'prod_03',
    name: 'product.macro_suite.name',
    tagline: 'product.macro_suite.tagline',
    price: 'R$ 19,90',
    status: 'private',
    features: [
      'product.macro_suite.features.0',
      'product.macro_suite.features.1',
      'product.macro_suite.features.2',
      'product.macro_suite.features.3',
      'product.macro_suite.features.4'
    ]
  }
];

export const DEMO_VIDEOS = [
  {
    id: 1,
    title: 'demo_videos.1.title',
    description: 'demo_videos.1.description',
    // Usando placeholders de vídeo confiáveis para demonstração. Substitua pelas URLs reais dos seus vídeos.
    url: '/videos/1.mp4' 
  },
  {
    id: 2,
    title: 'demo_videos.2.title',
    description: 'demo_videos.2.description',
    url: '/videos/2.mp4'
  },
  {
    id: 3,
    title: 'demo_videos.3.title',
    description: 'demo_videos.3.description',
    url: '/videos/3.mp4'
  }
];