
import shirtImg from "../assets/shirt.jpg";
import shoesImg from "../assets/shoes.jpg";

const fashionProducts = [
  {
    id: 1,
    title: "Classic Casual Wear",
    category: "Fashion",
    price: 799,
    oldPrice: 1299,
    discount: "38% OFF",
    rating: 4.5,
    reviewCount: 120,
    image: shirtImg,
    description: "Breathable cotton-blend casual shirt tailored for everyday comfort and smart-casual outings."
  },
  {
    id: 3,
    title: "Everyday Running Sneakers",
    category: "Fashion",
    price: 1499,
    oldPrice: 2499,
    discount: "40% OFF",
    rating: 4.4,
    reviewCount: 95,
    image: shoesImg,
    description: "Lightweight cushioned sneakers with slip-resistant grip designed for daily walks and workouts."
  },
  {
    id: 7,
    title: "Oversized Streetwear Cotton Hoodie",
    category: "Fashion",
    price: 1299,
    oldPrice: 2199,
    discount: "41% OFF",
    rating: 4.7,
    reviewCount: 164,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
    description: "Heavyweight cotton fleece hoodie with drop shoulders, ribbed cuffs and a front kangaroo pocket."
  },
  {
    id: 8,
    title: "Vintage Wash Denim Jacket",
    category: "Fashion",
    price: 1799,
    oldPrice: 2999,
    discount: "40% OFF",
    rating: 4.6,
    reviewCount: 142,
    image: "https://images.unsplash.com/photo-1772985451338-6bbc32aeedf1?q=80&w=687&auto=format&fit=crop",
    description: "Classic denim trucker jacket with antique metal buttons and a versatile everyday fit."
  },
  {
    id: 9,
    title: "Relaxed Fit Cargo Utility Trousers",
    category: "Fashion",
    price: 1399,
    oldPrice: 2299,
    discount: "39% OFF",
    rating: 4.5,
    reviewCount: 88,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80",
    description: "Durable cotton-twill cargo pants with six functional pockets and an elasticated drawstring waist."
  },
  {
    id: 10,
    title: "Essential Crewneck Cotton T-Shirt",
    category: "Fashion",
    price: 499,
    oldPrice: 899,
    discount: "44% OFF",
    rating: 4.6,
    reviewCount: 230,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
    description: "Soft bio-washed cotton crewneck tee with a tailored regular fit."
  },
  {
    id: 32,
    title: "Men's Casual Cotton Shirt",
    category: "Fashion",
    price: 899,
    oldPrice: 1499,
    discount: "40% OFF",
    rating: 4.6,
    reviewCount: 120,
    image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=600&q=80",
    description: "Comfortable cotton casual shirt suitable for everyday wear."
  },
  {
    id: 33,
    title: "Women's Floral Summer Dress",
    category: "Fashion",
    price: 1199,
    oldPrice: 1999,
    discount: "40% OFF",
    rating: 4.7,
    reviewCount: 145,
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=600&q=80",
    description: "Elegant floral summer dress with a comfortable and stylish fit."
  },
  {
    id: 34,
    title: "Men's Slim Fit Jeans",
    category: "Fashion",
    price: 1399,
    oldPrice: 2199,
    discount: "36% OFF",
    rating: 4.5,
    reviewCount: 110,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
    description: "Classic slim-fit denim jeans for casual everyday outfits."
  },
  {
    id: 35,
    title: "Women's Casual Top",
    category: "Fashion",
    price: 699,
    oldPrice: 1099,
    discount: "36% OFF",
    rating: 4.6,
    reviewCount: 95,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=600&q=80",
    description: "Stylish casual top designed for daily comfort."
  },
  {
    id: 36,
    title: "Men's Formal Shirt",
    category: "Fashion",
    price: 999,
    oldPrice: 1599,
    discount: "38% OFF",
    rating: 4.7,
    reviewCount: 130,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
    description: "Smart formal shirt suitable for office and special occasions."
  },
  {
    id: 37,
    title: "Women's Denim Jacket",
    category: "Fashion",
    price: 1599,
    oldPrice: 2499,
    discount: "36% OFF",
    rating: 4.6,
    reviewCount: 100,
    image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=600&q=80",
    description: "Trendy denim jacket for everyday casual styling."
  },
  {
    id: 38,
    title: "Men's Casual Hoodie",
    category: "Fashion",
    price: 1299,
    oldPrice: 1999,
    discount: "35% OFF",
    rating: 4.5,
    reviewCount: 115,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
    description: "Soft and comfortable hoodie for casual everyday wear."
  },
  {
    id: 39,
    title: "Women's Wide Leg Trousers",
    category: "Fashion",
    price: 1099,
    oldPrice: 1799,
    discount: "39% OFF",
    rating: 4.6,
    reviewCount: 90,
    image: "https://images.unsplash.com/photo-1789110520755-058df30bf9cb?q=80&w=687&auto=format&fit=crop",
    description: "Modern wide-leg trousers with a relaxed and comfortable fit."
  },
  {
    id: 40,
    title: "Men's Printed T-Shirt",
    category: "Fashion",
    price: 599,
    oldPrice: 999,
    discount: "40% OFF",
    rating: 4.5,
    reviewCount: 160,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
    description: "Soft cotton printed T-shirt for everyday casual outfits."
  },
  {
    id: 41,
    title: "Women's Traditional Kurti",
    category: "Fashion",
    price: 899,
    oldPrice: 1499,
    discount: "40% OFF",
    rating: 4.7,
    reviewCount: 125,
    image: "https://images.unsplash.com/photo-1760287363878-1a09af715b80?q=80&w=687&auto=format&fit=crop",
    description: "Comfortable traditional-inspired kurti for everyday and festive wear."
  }
];

export default fashionProducts;
