
import fashionProducts from "./fashion";
import electronicsProducts from "./electronics";
import beautyProducts from "./beauty";
import homeDecorProducts from "./homeDecor";

import sportsProducts from "./sports";
import footwearProducts from "./footwear";
import bagsProducts from "./bags";
import furnitureProducts from "./furniture";
import groceryProducts from "./grocery";
import kitchenProducts from "./kitchen";
import toysProducts from "./toys";
import stationeryProducts from "./stationery";
const products = [
  ...fashionProducts,
  ...electronicsProducts,
  ...beautyProducts,
  ...homeDecorProducts,

  ...sportsProducts,
  ...footwearProducts,
  ...bagsProducts,
  ...furnitureProducts,
  ...groceryProducts,
  ...kitchenProducts,
  ...toysProducts,
   ...stationeryProducts,
].map((product) => ({
  ...product,
  id: `${product.category}:${product.id}`,
}));

export default products;
