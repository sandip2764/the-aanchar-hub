import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'mango-pickle',
    name: 'Mango Pickle (Aam Ka Achar)',
    slug: 'mango-pickle-aam-ka-achar',
    description:
      'Our signature mango pickle is made using a time-honoured family recipe passed down through generations. Raw mangoes are carefully selected, hand-cut, and blended with a robust mix of traditional spices and mustard oil, then left to mature in the sun for that perfect tangy, spicy flavour. Every jar captures the essence of summers spent in Indian kitchens, where the aroma of freshly prepared achar fills the air.',
    shortDescription:
      'A classic tangy and spicy mango pickle made with sun-ripened raw mangoes and traditional spices.',
    weight: '400g',
    price: 299,
    image: '/images/products/product-mango-pickle.svg',
    badge: 'Bestseller',
    category: 'Fruit Pickles',
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 'lemon-pickle',
    name: 'Lemon Pickle (Nimbu Ka Achar)',
    slug: 'lemon-pickle-nimbu-ka-achar',
    description:
      'Bright, zesty, and wonderfully tangy — our lemon pickle is a staple in every Indian household. Fresh lemons are quartered and marinated in a fragrant blend of spices and salt, then allowed to mature until they develop a rich, mellow sourness that pairs beautifully with any meal. This pickle brings a burst of sunshine to your plate, whether served alongside dal-chawal or a simple paratha.',
    shortDescription:
      'Zesty and tangy lemon pickle marinated with aromatic spices — a refreshing accompaniment to any meal.',
    weight: '350g',
    price: 249,
    image: '/images/products/product-lemon-pickle.svg',
    badge: 'Popular',
    category: 'Fruit Pickles',
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 'mixed-vegetable-pickle',
    name: 'Mixed Vegetable Pickle',
    slug: 'mixed-vegetable-pickle',
    description:
      'A vibrant medley of seasonal vegetables — carrots, cauliflower, turnips, and green chillies — brought together in a bold, spicy masala. Each vegetable retains its distinct crunch while absorbing the deep, complex flavours of the pickling spices. This is the kind of pickle that turns a simple meal into something memorable, offering a different taste and texture in every bite.',
    shortDescription:
      'A crunchy medley of seasonal vegetables pickled in a bold and aromatic spice blend.',
    weight: '400g',
    price: 279,
    image: '/images/products/product-mixed-vegetable-pickle.svg',
    category: 'Vegetable Pickles',
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 'green-chilli-pickle',
    name: 'Green Chilli Pickle (Hari Mirch)',
    slug: 'green-chilli-pickle-hari-mirch',
    description:
      'For those who love a fiery kick with their food, our green chilli pickle delivers bold heat balanced with tangy undertones. Plump green chillies are slit, stuffed with a pungent spice mixture, and preserved in mustard oil until they develop a deep, satisfying warmth. It is the perfect condiment for anyone who believes a meal is incomplete without a touch of spice.',
    shortDescription:
      'Fiery green chillies stuffed with a pungent spice mix — for those who love bold heat.',
    weight: '300g',
    price: 199,
    image: '/images/products/product-green-chilli-pickle.svg',
    category: 'Chilli Pickles',
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 'garlic-pickle',
    name: 'Garlic Pickle (Lahsun Ka Achar)',
    slug: 'garlic-pickle-lahsun-ka-achar',
    description:
      'Whole garlic cloves, peeled and pickled to perfection in a rich, spiced mustard oil base. The garlic mellows as it matures, transforming from sharp and pungent to deeply savoury with a gentle heat. This pickle is a favourite for those who appreciate the warm, earthy depth that garlic brings to traditional Indian cuisine. Enjoy it as a bold side or use it to elevate your everyday meals.',
    shortDescription:
      'Whole garlic cloves pickled in spiced mustard oil — earthy, savoury, and deeply flavourful.',
    weight: '350g',
    price: 269,
    image: '/images/products/product-garlic-pickle.svg',
    badge: 'New',
    category: 'Vegetable Pickles',
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 'amla-pickle',
    name: 'Amla Pickle (Indian Gooseberry)',
    slug: 'amla-pickle-indian-gooseberry',
    description:
      'Tart and tangy Indian gooseberries are transformed into a pickle that is both refreshing and deeply spiced. The amla is carefully prepared and combined with mustard seeds, fenugreek, and a warming blend of spices that complement its naturally sour character. The result is a uniquely flavoured pickle with a pleasant bite — a beloved accompaniment across many Indian households.',
    shortDescription:
      'Tart Indian gooseberries pickled with warming spices — a uniquely refreshing and tangy treat.',
    weight: '350g',
    price: 259,
    image: '/images/products/product-amla-pickle.svg',
    category: 'Fruit Pickles',
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 'red-chilli-pickle',
    name: 'Red Chilli Pickle (Lal Mirch)',
    slug: 'red-chilli-pickle-lal-mirch',
    description:
      'Sun-dried red chillies are ground and blended into a fiery, deeply flavoured pickle that packs serious heat. Made with mustard oil and a traditional spice base, this pickle has a smoky undertone and a lingering warmth that builds with every bite. A little goes a long way — perfect for spice enthusiasts who want to add an authentic kick to their meals.',
    shortDescription:
      'A fiery, smoky red chilli pickle with lingering heat — made for true spice lovers.',
    weight: '300g',
    price: 229,
    image: '/images/products/product-red-chilli-pickle.svg',
    category: 'Chilli Pickles',
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 'ginger-pickle',
    name: 'Ginger Pickle (Adrak Ka Achar)',
    slug: 'ginger-pickle-adrak-ka-achar',
    description:
      'Fresh ginger root is thinly sliced and pickled with a fragrant blend of spices, lemon juice, and mustard oil. The result is a pickle with a sharp, invigorating bite and a warm, peppery finish. Its bright flavour cuts through rich dishes beautifully and adds a refreshing zing to lighter fare. A must-try for ginger lovers and anyone looking for something a little different.',
    shortDescription:
      'Thinly sliced ginger pickled with lemon and spices — sharp, warm, and wonderfully invigorating.',
    weight: '300g',
    price: 239,
    image: '/images/products/product-ginger-pickle.svg',
    category: 'Vegetable Pickles',
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 'raw-turmeric-pickle',
    name: 'Raw Turmeric Pickle (Haldi)',
    slug: 'raw-turmeric-pickle-haldi',
    description:
      'Made with fresh raw turmeric root, this seasonal pickle has a distinctive earthy flavour and a beautiful golden hue. The turmeric is sliced, spiced, and preserved in mustard oil, resulting in a pickle that is mildly pungent, slightly bitter, and wonderfully aromatic. Available in limited quantities due to the seasonal nature of raw turmeric, this is a rare find for pickle connoisseurs.',
    shortDescription:
      'A seasonal golden pickle made from fresh raw turmeric — earthy, aromatic, and available in limited batches.',
    weight: '300g',
    price: 289,
    image: '/images/products/product-raw-turmeric-pickle.svg',
    badge: 'Limited',
    category: 'Vegetable Pickles',
    inStock: true,
    maxQuantity: 10,
  },
  {
    id: 'stuffed-red-chilli-pickle',
    name: 'Stuffed Red Chilli Pickle',
    slug: 'stuffed-red-chilli-pickle',
    description:
      'Whole red chillies, carefully deseeded and generously stuffed with a tangy, spiced filling of ground mustard, fennel, and other aromatic spices. Each chilli is a flavour bomb — the smoky heat of the pepper balanced by the pungent, sour stuffing inside. Preserved in mustard oil and left to mature, this pickle is a showstopper on any plate and a true testament to the art of Indian pickling.',
    shortDescription:
      'Whole red chillies stuffed with a tangy, aromatic spice filling — a true showstopper on any plate.',
    weight: '350g',
    price: 319,
    image: '/images/products/product-stuffed-red-chilli-pickle.svg',
    badge: 'Bestseller',
    category: 'Chilli Pickles',
    inStock: true,
    maxQuantity: 10,
  },
];
