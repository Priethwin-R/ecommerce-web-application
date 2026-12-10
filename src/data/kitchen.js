
const kitchenProducts = [
  {
    id: 84,
    title: "Mixer Grinder",
    category: "Kitchen Appliances",
    price: 2499,
    oldPrice: 2999,
    discount: "17% OFF",
    rating: 4.5,
    reviewCount: 0,
    image: "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80",
    description: "Powerful mixer grinder for blending and grinding."
  },
  {
    id: 85,
    title: "Electric Kettle",
    category: "Kitchen Appliances",
    price: 999,
    oldPrice: 1299,
    discount: "23% OFF",
    rating: 4.4,
    reviewCount: 0,
    image:"https://images.unsplash.com/photo-1738520420652-0c47cea3922b?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Electric kettle for quickly boiling water."
  },
  {
    id: 86,
    title: "Pop-Up Toaster",
    category: "Kitchen Appliances",
    price: 1499,
    oldPrice: 1799,
    discount: "17% OFF",
    rating: 4.3,
    reviewCount: 0,
    image: "https://plus.unsplash.com/premium_photo-1667238579781-cb4bd6126ffd?q=80&w=711&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Compact toaster for crispy breakfast toast."
  },
  {
    id: 87,
    title: "Air Fryer",
    category: "Kitchen Appliances",
    price: 4999,
    oldPrice: 5999,
    discount: "17% OFF",
    rating: 4.7,
    reviewCount: 0,
    image: "https://images.unsplash.com/photo-1649264191931-9235c8dd03ef?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Air fryer for preparing food with less oil."
  },
  {
    id: 88,
    title: "Microwave Oven",
    category: "Kitchen Appliances",
    price: 6999,
    oldPrice: 7999,
    discount: "13% OFF",
    rating: 4.6,
    reviewCount: 0,
    image: "https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?auto=format&fit=crop&w=600&q=80",
    description: "Convenient microwave oven for heating and cooking."
  },
  {
    id: 89,
    title: "Rice Cooker",
    category: "Kitchen Appliances",
    price: 1899,
    oldPrice: 2299,
    discount: "17% OFF",
    rating: 4.4,
    reviewCount: 0,
    image: "https://images.unsplash.com/photo-1544233726-9f1d2b27be8b?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Automatic rice cooker for everyday meals."
  },
  {
    id: 90,
    title: "Juicer Machine",
    category: "Kitchen Appliances",
    price: 2199,
    oldPrice: 2699,
    discount: "19% OFF",
    rating: 4.5,
    reviewCount: 0,
    image:  "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=600&q=80",
    description: "Juicer machine for fresh fruit and vegetable juices."
  },
  {
    id: 91,
    title: "Electric Sandwich Maker",
    category: "Kitchen Appliances",
    price: 1299,
    oldPrice: 1599,
    discount: "19% OFF",
    rating: 4.3,
    reviewCount: 0,
    image:"https://plus.unsplash.com/premium_photo-1700581633509-7248225ce39e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Sandwich maker for quick and easy snacks."
  },
  {
    id: 92,
    title: "Hand Blender",
    category: "Kitchen Appliances",
    price: 1199,
    oldPrice: 1499,
    discount: "20% OFF",
    rating: 4.2,
    reviewCount: 0,
    image: "https://images.unsplash.com/photo-1480215825332-69732b261cc2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    description: "Hand blender for soups, sauces and smoothies."
  },
  {
    id: 93,
    title: "Coffee Maker",
    category: "Kitchen Appliances",
    price: 3499,
    oldPrice: 3999,
    discount: "13% OFF",
    rating: 4.6,
    reviewCount: 0,
    image: "https://media.istockphoto.com/id/183419534/photo/coffee-maker-with-clipping-path.jpg?s=2048x2048&w=is&k=20&c=YChaCoQLQsv1Rv2bt9B1cFyAFDClr_I9f6FzXGNehQ4=",
    description: "Coffee maker for preparing fresh coffee at home."
  },
  {
    id: 94,
    title: "Electric Rice Steamer",
    category: "Kitchen Appliances",
    price: 1999,
    oldPrice: 2499,
    discount: "20% OFF",
    rating: 4.3,
    reviewCount: 0,
    image: "https://media.istockphoto.com/id/1218421458/photo/kitchen-equipment-automatic-rice-cooker-gray.jpg?s=2048x2048&w=is&k=20&c=QnNcnRxTG9hlCvz5ow2O9qrhpm0dnoCaWV-pf_CYgik=",
    description: "Electric steamer for preparing vegetables and meals."
  },
  {
    id: 95,
    title: "Food Processor",
    category: "Kitchen Appliances",
    price: 3999,
    oldPrice: 4599,
    discount: "13% OFF",
    rating: 4.5,
    reviewCount: 0,
    image: "https://media.istockphoto.com/id/500455404/photo/single-electric-food-processor-in-retail-store.jpg?s=2048x2048&w=is&k=20&c=LrcEKLgS9t-jMGQMnr7iL84sHtEjCrf-P43BrkYLRMU=",
    description: "Multi-purpose food processor for kitchen preparation."
  },
  {
    id: 96,
    title: "Electric Egg Boiler",
    category: "Kitchen Appliances",
    price: 899,
    oldPrice: 1199,
    discount: "25% OFF",
    rating: 4.2,
    reviewCount: 0,
    image: "https://media.istockphoto.com/id/500877492/photo/egg-cooker.jpg?s=2048x2048&w=is&k=20&c=EFKo3Jr1wWRFySL80Xni5dOvkvNDLwxYh9ce4I1hhZA=",
    description: "Compact egg boiler for convenient breakfast preparation."
  }
];

export default kitchenProducts;
