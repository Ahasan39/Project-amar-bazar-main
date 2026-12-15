// Static informational content: FAQs, blog posts, policies snippets

export interface FAQ {
  q: string;
  a: string;
}

export const faqs: FAQ[] = [
  {
    q: "How can I place an order?",
    a: "Browse products, add them to your cart, and proceed to checkout. Fill in your delivery details and choose Cash on Delivery or another payment option to complete your order.",
  },
  {
    q: "What is your delivery time?",
    a: "Inside Dhaka: 1–2 business days. Outside Dhaka: 2–4 business days. You'll receive a confirmation call before dispatch.",
  },
  {
    q: "What is your return policy?",
    a: "If you receive a damaged or wrong item, contact us within 24 hours of delivery. We'll arrange a replacement or refund. Perishable items are non-returnable.",
  },
  {
    q: "Do you deliver outside Bangladesh?",
    a: "Currently we only deliver within Bangladesh. International shipping is not yet available.",
  },
  {
    q: "Is Cash on Delivery available?",
    a: "Yes, Cash on Delivery is available for all orders across Bangladesh.",
  },
  {
    q: "How do I track my order?",
    a: "Use the Track Order page with your order ID and phone number, or sign in to your account to view order status.",
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  body: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "benefits-of-pure-honey",
    title: "10 Health Benefits of Pure Honey You Should Know",
    excerpt:
      "Discover why pure, raw honey is one of nature's most powerful superfoods and how it can improve your daily health.",
    image: "https://backoffice.ghorerbazar.com/productImages/CvT2N1767414529.jpg",
    date: "March 15, 2025",
    author: "GhorerBazar Team",
    body:
      "Pure honey has been used for centuries as both a food and medicine. Rich in antioxidants, it supports heart health, soothes sore throats, aids digestion, helps wound healing, and provides natural energy. At GhorerBazar, we source our honey directly from beekeepers in the Sundarbans and other pristine regions of Bangladesh, ensuring purity and authenticity in every jar.",
  },
  {
    slug: "choosing-best-dates",
    title: "How to Choose the Best Dates for Your Family",
    excerpt:
      "From Medjool to Ajwa — a complete guide to selecting premium dates that suit your taste and budget.",
    image: "https://backoffice.ghorerbazar.com/productImages/vkVdH1767248022.jpg",
    date: "March 10, 2025",
    author: "GhorerBazar Team",
    body:
      "Dates are a nutritional powerhouse, packed with fiber, potassium, and natural sugars. Medjool dates are large, soft, and caramel-like — ideal for snacking. Ajwa dates from Madinah have a unique mild sweetness and are highly valued. Sukkari dates are golden, crunchy, and irresistibly sweet. Choose based on your preference and recipe requirements.",
  },
  {
    slug: "mustard-oil-cooking",
    title: "The Right Way to Cook with Pure Mustard Oil",
    excerpt:
      "Mustard oil is a staple in Bangladeshi kitchens. Learn how to use it for the best flavor and health benefits.",
    image: "https://backoffice.ghorerbazar.com/productImages/vkVdH1767248022.jpg",
    date: "March 5, 2025",
    author: "GhorerBazar Team",
    body:
      "Pure mustard oil has a strong, pungent aroma that mellows when heated. Always heat it to smoking point first, then reduce the flame before adding ingredients. This brings out a sweet, nutty flavor while preserving its heart-healthy omega-3 fatty acids.",
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
