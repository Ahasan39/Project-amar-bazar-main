// Static catalog and storefront data for SaudaGhor
import saudaghorBrand from "@/assets/saudaghor-brand.png";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import mid1 from "@/assets/mid-1.jpg";
import mid2 from "@/assets/mid-2.jpg";
import catOilGhee from "@/assets/cat-oil-ghee.jpg";
import catOrganic from "@/assets/cat-organic.jpg";
import catHoney from "@/assets/cat-honey.jpg";
import catDates from "@/assets/cat-dates.jpg";
import catSpices from "@/assets/cat-spices.jpg";
import catNuts from "@/assets/cat-nuts.jpg";
import catBeverage from "@/assets/cat-beverage.jpg";
import catRice from "@/assets/cat-rice.jpg";
import catFlour from "@/assets/cat-flour.jpg";
import catFunctional from "@/assets/cat-functional.jpg";
import productHoney from "@/assets/product-honey.jpg";
import productOil from "@/assets/product-oil.jpg";
import productGhee from "@/assets/product-ghee.jpg";
import productDates from "@/assets/product-dates.jpg";
import productOrganic from "@/assets/product-organic.jpg";
import productSpice from "@/assets/product-spice.jpg";
import productRice from "@/assets/product-rice.jpg";

// Distinct per-product imagery
import pSundarbanHoney from "@/assets/products/sundarban-honey.jpg";
import pMustardOil5l from "@/assets/products/mustard-oil-5l.jpg";
import pLachchaSemai from "@/assets/products/lachcha-semai.jpg";
import pGawaGhee1kg from "@/assets/products/gawa-ghee-1kg.jpg";
import pBlackSeedHoney from "@/assets/products/black-seed-honey.jpg";
import pLichuHoney from "@/assets/products/lichu-honey.jpg";
import pAfricanHoney from "@/assets/products/african-honey.jpg";
import pSundarbanHoney2 from "@/assets/products/sundarban-honey-2.jpg";
import pHoneycomb from "@/assets/products/honeycomb.jpg";
import pSundarban500 from "@/assets/products/sundarban-500.jpg";
import pSidrHoney from "@/assets/products/sidr-honey.jpg";
import pCrystalHoney2kg from "@/assets/products/crystal-honey-2kg.jpg";
import pWildHoneycomb from "@/assets/products/wild-honeycomb.jpg";
import pCrystalHoney1kg from "@/assets/products/crystal-honey-1kg.jpg";
import pMedjoolMedium from "@/assets/products/medjool-medium.jpg";
import pMedjoolLarge from "@/assets/products/medjool-large.jpg";
import pAjwaLarge from "@/assets/products/ajwa-large.jpg";
import pSukkari from "@/assets/products/sukkari.jpg";
import pMedjoolJumbo from "@/assets/products/medjool-jumbo.jpg";
import pSafawi from "@/assets/products/safawi.jpg";
import pAjwa500 from "@/assets/products/ajwa-500.jpg";
import pAjwaJumbo from "@/assets/products/ajwa-jumbo.jpg";
import pAjwa500Jumbo from "@/assets/products/ajwa-500-jumbo.jpg";
import pGawaGhee500 from "@/assets/products/gawa-ghee-500.jpg";
import pMustard2l from "@/assets/products/mustard-2l.jpg";
import pMasoorDal from "@/assets/products/masoor-dal.jpg";
import pChiliPowder from "@/assets/products/chili-powder.jpg";
import pCumin from "@/assets/products/cumin.jpg";
import pMustard1l from "@/assets/products/mustard-1l.jpg";
import pMustardSeed from "@/assets/products/mustard-seed.jpg";
import pRiceFlour from "@/assets/products/rice-flour.jpg";
import pLaalAtta from "@/assets/products/laal-atta.jpg";
import pRataboroRice from "@/assets/products/rataboro-rice.jpg";
import pAfricanOrganic from "@/assets/products/african-organic.jpg";
import pSpirulina from "@/assets/products/spirulina.jpg";
import pCoconutMilk from "@/assets/products/coconut-milk.jpg";
import pCoconutSugar from "@/assets/products/coconut-sugar.jpg";
import pAppleCider from "@/assets/products/apple-cider.jpg";
import pMedjoolSuper from "@/assets/products/medjool-super.jpg";
import pOliveOil from "@/assets/products/olive-oil.jpg";
import pAfrican250 from "@/assets/products/african-250.jpg";
import pCoconutVinegar from "@/assets/products/coconut-vinegar.jpg";
import pAppleCider250 from "@/assets/products/apple-cider-250.jpg";
import pHealthyGut from "@/assets/products/healthy-gut.jpg";

export const productImages = {
  honey: productHoney,
  oil: productOil,
  ghee: productGhee,
  dates: productDates,
  organic: productOrganic,
  spice: productSpice,
  rice: productRice,
};

export interface Category {
  id: string;
  name: string;
  image: string;
  slug: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  image: string;
  price: number;
  originalPrice?: number;
  badge?: "offered" | "best-selling" | "new-arrival";
  discount?: string;
  inStock?: boolean;
}

export interface Brand {
  id: string;
  name: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  text: string;
}

export const categories: Category[] = [
  { id: "1", name: "Oil & Ghee", image: catOilGhee, slug: "oil-ghee" },
  { id: "2", name: "Organic", image: catOrganic, slug: "organic" },
  { id: "3", name: "Honey", image: catHoney, slug: "honey" },
  { id: "4", name: "Dates", image: catDates, slug: "dates" },
  { id: "5", name: "Spices", image: catSpices, slug: "spices" },
  { id: "6", name: "Nuts & Seeds", image: catNuts, slug: "nuts-seeds" },
  { id: "7", name: "Beverage", image: catBeverage, slug: "beverage" },
  { id: "8", name: "Rice", image: catRice, slug: "rice" },
  { id: "9", name: "Flours & Lentils", image: catFlour, slug: "flours-lentils" },
  { id: "10", name: "Functional Food", image: catFunctional, slug: "functional-food" },
];

export const navCategories = [
  { name: "EID 2026", slug: "eid-2026", children: [] },
  { name: "Offer Zone", slug: "offer-zone", children: [] },
  { name: "Oil & Ghee", slug: "oil-ghee", children: [] },
  { name: "Honey", slug: "honey", children: ["Sundarban Honey", "Black Seed Honey", "Lichu Flower Honey", "Sidr Honey", "Honeycomb"] },
  { name: "Dates", slug: "dates", children: ["Safawi/Kalmi", "Medjool", "Sukkari", "Ajwa", "Mabroom"] },
  { name: "Spices", slug: "spices", children: ["Whole Spices", "Basic Spices", "Mixed Spices"] },
  { name: "Nuts & Seeds", slug: "nuts-seeds", children: ["Nuts", "Seeds"] },
  { name: "Beverage", slug: "beverage", children: ["Tea", "Coffee"] },
  { name: "Rice", slug: "rice", children: [] },
  { name: "Flours & Lentils", slug: "flours-lentils", children: ["Flours", "Lentils"] },
  { name: "Certified", slug: "certified", children: [] },
  { name: "Pickle", slug: "pickle", children: [] },
];

export const topSellingProducts: Product[] = [
  { id: 1, name: "Sundarban Honey 1kg", slug: "sundarban-honey", image: pSundarbanHoney, price: 2200, originalPrice: 2500, badge: "offered" },
  { id: 2, name: "Deshi Mustard Oil 5 liter", slug: "mustard-oil-5l", image: pMustardOil5l, price: 1550, badge: "best-selling" },
  { id: 3, name: "Lachcha Semai 1kg", slug: "lachcha-semai", image: pLachchaSemai, price: 1300, originalPrice: 1500, badge: "best-selling" },
  { id: 4, name: "Gawa Ghee 1kg", slug: "gawa-ghee-1kg", image: pGawaGhee1kg, price: 1700, originalPrice: 1800, badge: "best-selling" },
];

export const honeyProducts: Product[] = [
  { id: 10, name: "Black Seed Honey 1kg", slug: "black-seed-honey", image: pBlackSeedHoney, price: 1440, originalPrice: 1600, badge: "offered", discount: "10%" },
  { id: 11, name: "Lichu Flower Honey 1kg", slug: "lichu-honey", image: pLichuHoney, price: 1000, originalPrice: 1200, discount: "17%" },
  { id: 12, name: "African Organic Wild Honey 1kg", slug: "african-honey", image: pAfricanHoney, price: 2200, originalPrice: 2500, discount: "12%" },
  { id: 13, name: "Sundarban Honey 1kg", slug: "sundarban-honey-2", image: pSundarbanHoney2, price: 2200, originalPrice: 2500, badge: "offered", discount: "12%" },
  { id: 14, name: "Natural Honeycomb 1kg", slug: "honeycomb", image: pHoneycomb, price: 2250, originalPrice: 2500, discount: "10%" },
  { id: 15, name: "Sundarban Honey 500 gm", slug: "sundarban-500", image: pSundarban500, price: 1100, originalPrice: 1250, badge: "offered", discount: "12%" },
  { id: 16, name: "Kashmiri Sidr Honey 800g", slug: "sidr-honey", image: pSidrHoney, price: 1800, originalPrice: 2000, badge: "new-arrival", discount: "10%" },
  { id: 17, name: "Crystal Honey 2kg", slug: "crystal-honey-2kg", image: pCrystalHoney2kg, price: 2000, originalPrice: 2200, discount: "9%" },
  { id: 18, name: "Natural Wild Honeycomb 1200gm", slug: "wild-honeycomb", image: pWildHoneycomb, price: 3240, originalPrice: 3600, discount: "10%" },
  { id: 19, name: "Crystal Honey 1kg", slug: "crystal-honey-1kg", image: pCrystalHoney1kg, price: 1000, originalPrice: 1100, discount: "9%" },
];

export const dateProducts: Product[] = [
  { id: 20, name: "Egyptian Medjool Medium 1kg", slug: "medjool-medium", image: pMedjoolMedium, price: 1810, originalPrice: 2000, discount: "10%" },
  { id: 21, name: "Egyptian Medjool Large 1kg", slug: "medjool-large", image: pMedjoolLarge, price: 1980, originalPrice: 2200, discount: "10%" },
  { id: 22, name: "Ajwa Premium Dates Large 1kg", slug: "ajwa-large", image: pAjwaLarge, price: 1980, originalPrice: 2200, discount: "10%" },
  { id: 23, name: "Sukkari Mufattal Malaki 1kg", slug: "sukkari", image: pSukkari, price: 1350, originalPrice: 1500, discount: "10%", inStock: false },
  { id: 24, name: "Egyptian Medjool Jumbo 1kg", slug: "medjool-jumbo", image: pMedjoolJumbo, price: 2200, originalPrice: 2500, discount: "12%" },
  { id: 25, name: "Safawi/Kalmi Dates (A Grade) 1kg", slug: "safawi", image: pSafawi, price: 1170, originalPrice: 1300, discount: "10%" },
  { id: 26, name: "Medjool Super Jumbo 1kg", slug: "medjool-super", image: pMedjoolSuper, price: 2430, originalPrice: 2700, discount: "10%" },
  { id: 27, name: "Ajwa Premium Dates 500g (Large)", slug: "ajwa-500", image: pAjwa500, price: 1100 },
  { id: 28, name: "Ajwa Premium Dates 1kg (Jumbo)", slug: "ajwa-jumbo", image: pAjwaJumbo, price: 2250, originalPrice: 2500, badge: "new-arrival", discount: "10%" },
  { id: 29, name: "Ajwa Premium Dates 500g (Jumbo)", slug: "ajwa-500-jumbo", image: pAjwa500Jumbo, price: 1250 },
];

export const cookingProducts: Product[] = [
  { id: 30, name: "Gawa Ghee 500gm", slug: "gawa-ghee-500", image: pGawaGhee500, price: 850, originalPrice: 900, discount: "6%" },
  { id: 31, name: "Deshi Mustard Oil 2 liter", slug: "mustard-2l", image: pMustard2l, price: 620 },
  { id: 32, name: "Masoor Dal 1 Kg", slug: "masoor-dal", image: pMasoorDal, price: 170 },
  { id: 33, name: "Chili (Morich) Powder 500g", slug: "chili-powder", image: pChiliPowder, price: 400 },
  { id: 34, name: "Cumin 500g", slug: "cumin", image: pCumin, price: 600 },
  { id: 35, name: "Deshi Mustard Oil 1 liter", slug: "mustard-1l", image: pMustard1l, price: 310 },
  { id: 36, name: "Local Mustard Seed 500g", slug: "mustard-seed", image: pMustardSeed, price: 165 },
  { id: 37, name: "Rice Flour (Chaler Gura) 2kg", slug: "rice-flour", image: pRiceFlour, price: 200 },
  { id: 38, name: "Laal Atta 2kg", slug: "laal-atta", image: pLaalAtta, price: 200 },
  { id: 39, name: "Rataboro Rice 1kg", slug: "rataboro-rice", image: pRataboroRice, price: 175 },
];

export const organicProducts: Product[] = [
  { id: 50, name: "African Organic Wild Honey 1kg", slug: "african-organic", image: pAfricanOrganic, price: 2200, originalPrice: 2500, discount: "12%" },
  { id: 51, name: "Organic Spirulina Powder 250 gm", slug: "spirulina", image: pSpirulina, price: 1140, originalPrice: 1200, badge: "new-arrival", discount: "5%" },
  { id: 52, name: "Ceylon Organic Coconut Milk 400ml", slug: "coconut-milk", image: pCoconutMilk, price: 350, badge: "new-arrival" },
  { id: 53, name: "Ceylon Organic Coconut Sugar 200g", slug: "coconut-sugar", image: pCoconutSugar, price: 650 },
  { id: 54, name: "Organic Apple Cider Vinegar 500ml", slug: "apple-cider", image: pAppleCider, price: 750 },
  { id: 55, name: "Karkuma Organic Healthy Gut", slug: "healthy-gut", image: pHealthyGut, price: 800 },
  { id: 56, name: "Extra Virgin Olive Oil 1 Ltr", slug: "olive-oil", image: pOliveOil, price: 2499 },
  { id: 57, name: "African Organic Wild Honey 250g", slug: "african-250", image: pAfrican250, price: 625 },
  { id: 58, name: "Ceylon Organic Coconut Vinegar 500ml", slug: "coconut-vinegar", image: pCoconutVinegar, price: 1065 },
  { id: 59, name: "Organic Apple Cider Vinegar 250ml", slug: "apple-cider-250", image: pAppleCider250, price: 490 },
];

export const brands: Brand[] = [
  { id: "1", name: "SaudaGhor", image: saudaghorBrand },
  { id: "2", name: "Glarvest", image: "https://backoffice.ghorerbazar.com/brand_images/RNTIU1763611802.png" },
  { id: "3", name: "Khejuri", image: "https://backoffice.ghorerbazar.com/brand_images/8Gpl21757919440.png" },
  { id: "4", name: "Shosti Food", image: "https://backoffice.ghorerbazar.com/brand_images/8matO1757919401.png" },
  { id: "5", name: "Honeyraj", image: "https://backoffice.ghorerbazar.com/brand_images/lCfRt1759553456.png" },
];

export const testimonials: Testimonial[] = [
  { id: 1, name: "Sultana Yesmin", role: "Housewife", image: "https://backoffice.ghorerbazar.com/testimonial/3qPit1758182893.jpg", text: "Thanks SaudaGhor for free Honeyraj. Of course, I got it for being a regular customer." },
  { id: 2, name: "Ayesha Khan", role: "Banker", image: "https://backoffice.ghorerbazar.com/testimonial/0Jti61758182944.png", text: "A trustworthy establishment in this world of disbelief — SaudaGhor." },
  { id: 3, name: "Fariha Akter Tumpa", role: "Entrepreneur", image: "https://backoffice.ghorerbazar.com/testimonial/PZDyt1758183005.jpg", text: "I don't like ghee, but my father really loves it. So I bought some for him. He said this ghee is the best he has ever had." },
  { id: 4, name: "Shahriar Khan Abir", role: "Service Holder", image: "https://backoffice.ghorerbazar.com/testimonial/7XD7v1758183150.jpg", text: "I am a regular customer of SaudaGhor. Among all the pages I've tried, SaudaGhor is the best." },
  { id: 5, name: "Ahmod Al Kamran", role: "Student", image: "https://backoffice.ghorerbazar.com/testimonial/NgeCj1758183204.jpg", text: "Great quality products with fast delivery. Highly recommended for everyone." },
  { id: 6, name: "Tanvir Hossain", role: "Software Engineer", image: "https://i.pravatar.cc/150?img=12", text: "Ordering from SaudaGhor is so easy. Products are fresh, packaging is neat, and delivery is always on time." },
  { id: 7, name: "Nusrat Jahan", role: "Teacher", image: "https://i.pravatar.cc/150?img=47", text: "The honey and dates are absolutely authentic. My whole family loves them. Will keep ordering for sure." },
];

export const heroBanners = [
  { id: 1, image: hero1, link: "/collections/oil-ghee" },
  { id: 2, image: hero2, link: "/shop" },
  { id: 3, image: hero3, link: "/collections/honey" },
];

export const sideBanners = [
  { id: 1, image: mid1, link: "/collections/oil-ghee" },
  { id: 2, image: mid2, link: "/shop" },
];

export const midBanners = [
  { id: 1, image: mid1, link: "/collections/dates" },
  { id: 2, image: mid2, link: "/collections/honey" },
];
