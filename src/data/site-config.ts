export const siteConfig = {
  name: 'The Aanchar Hub',
  tagline: 'Tradition in Every Jar',
  description:
    'Discover the authentic taste of traditional homemade aanchar, crafted with love and packed with flavour.',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '', // Configurable via NEXT_PUBLIC_WHATSAPP_NUMBER or set directly
  currency: 'INR',
  currencySymbol: '₹',
  social: {
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '', // Same as whatsappNumber above
    instagram: '', // Optional
    facebook: '', // Optional
  },
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@theaancharhub.com',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '',
  },
  seo: {
    title: 'The Aanchar Hub | Traditional Homemade Indian Pickle',
    description:
      'Discover the authentic taste of traditional homemade aanchar. Handcrafted with traditional recipes and the finest ingredients.',
    keywords: [
      'aanchar',
      'pickle',
      'Indian pickle',
      'homemade pickle',
      'traditional pickle',
      'mango pickle',
      'achaar',
    ],
  },
};
