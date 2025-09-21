// constants.ts
import { PageData } from './types';

export const INITIAL_PAGE_DATA: PageData = {
  header: {
    logoUrl: 'https://placehold.co/100x40/png',
    title: 'Landing Page Incrível',
    subtitle: 'A solução definitiva para seus problemas. Rápido, fácil e eficiente.',
    ctaButton: {
      text: 'Compre Agora',
      link: '#product',
    },
  },
  product: {
    imageUrl: 'https://placehold.co/600x400/png',
    name: 'Produto Fantástico',
    description: 'Este produto vai revolucionar a sua vida. Com tecnologia de ponta e design inovador, ele é tudo que você precisava.',
    price: 'R$ 99,90',
    features: [
      'Funcionalidade A',
      'Benefício B',
      'Característica C',
    ],
    ctaButton: {
      text: 'Adicionar ao Carrinho',
      link: '#',
    },
  },
  testimonials: [
    {
      author: 'Cliente Satisfeito',
      text: '"Nunca vi nada igual! Transformou completamente meu dia a dia. Recomendo a todos!"',
      imageUrl: 'https://placehold.co/100x100/png',
    },
    {
      author: 'Usuária Feliz',
      text: '"Excelente produto, superou todas as minhas expectativas. A entrega foi super rápida."',
      imageUrl: 'https://placehold.co/100x100/png',
    },
  ],
  social: {
    whatsapp: '5511999999999',
    instagram: 'meuproduto',
    facebook: 'meuproduto',
    email: 'contato@meuproduto.com',
  },
  styling: {
    primaryColor: '#6D28D9', // purple-600
    secondaryColor: '#4F46E5', // indigo-600
    backgroundColor: '#111827', // gray-900
    textColor: '#F9FAFB', // gray-50
    fontFamily: 'sans-serif',
  },
};
