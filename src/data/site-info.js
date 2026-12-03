import { LuFileText, LuRefreshCw, LuShieldCheck, LuTruck } from "react-icons/lu";

/** Shared store content used by the home page, header, footer and info pages. */

export const PHONE = "+88019 82 211 000";
export const PHONE_HREF = "tel:+8801982211000";
export const EMAIL = "support@muktomart.com";
export const ADDRESS_LINES = ["House #1/A, Road #6, K Block", "Halishahar, Chittagong-4216"];

export const HERO_SLIDES = [
  {
    id: "devices",
    title: "Office, home & kitchen devices — *genuine products*, written warranty",
    text: "Every item is checked before it ships. Cameras, smart locks and routers also get technician setup.",
    image:
      "https://images.pexels.com/photos/30047570/pexels-photo-30047570.jpeg?auto=compress&cs=tinysrgb&w=1600",
  },
  {
    id: "gifts",
    title: "Ceramic dinner sets *with free gift wrap*",
    text: "Wedding-season gifts delivered across Bangladesh — breakage on delivery is replaced.",
    image:
      "https://images.pexels.com/photos/4992827/pexels-photo-4992827.jpeg?auto=compress&cs=tinysrgb&w=1000",
  },
  {
    id: "install",
    title: "Installation for cameras, *locks & routers*",
    text: "A technician sets it up at your home or shop and shows you the app.",
    image:
      "https://images.pexels.com/photos/5589597/pexels-photo-5589597.jpeg?auto=compress&cs=tinysrgb&w=1000",
  },
];

export const SERVICE_PROMISES = [
  {
    title: "100% genuine",
    text: "Fake proven → full refund",
    icon: LuShieldCheck,
  },
  {
    title: "Written warranty",
    text: "Period printed on the memo",
    icon: LuFileText,
  },
  {
    title: "Fast delivery",
    text: "Chittagong 24 h · elsewhere 2–4 days",
    icon: LuTruck,
  },
  {
    title: "7-day replacement",
    text: "Faulty items replaced",
    icon: LuRefreshCw,
  },
];

export const OPENING_HOURS = [
  { days: "Saturday – Thursday", time: "10:00 AM – 9:00 PM" },
  { days: "Friday", time: "10:00 AM – 9:00 PM" },
  { days: "Support hotline", time: "Same hours, every day" },
];

export const EXPLORE_LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Categories" },
  { href: "/about-us", label: "About Us" },
  { href: "/contact", label: "Contact" },
  { href: "/track-order", label: "Track Your Order" },
  { href: "/faqs", label: "FAQs" },
];

export const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy" },
  { href: "/exchange-refund", label: "Refunds" },
  { href: "/shipping-policy", label: "Shipping" },
  { href: "/return-policy", label: "Returns" },
];

export const FAQ_GROUPS = [
  {
    title: "About Mukto Mart",
    items: [
      {
        q: "Where is Mukto Mart?",
        a: "House #1/A, Road #6, K Block, Halishahar, Chittagong-4216. The store and hotline are open every day, 10 AM – 9 PM, Friday included.",
      },
      {
        q: "Are the products genuine?",
        a: "Yes. Every item is original and checked before it ships. If a product is proven fake, we refund the full price.",
      },
      {
        q: "Do you offer written warranty?",
        a: "Yes. The warranty period is printed on your memo. Within warranty, repair or replacement is free.",
      },
    ],
  },
  {
    title: "Ordering & Delivery",
    items: [
      {
        q: "How do I order online?",
        a: "Open the Shop, pick a product, choose the variant and colour, then add it to your cart. Go to Checkout to confirm your address and payment.",
      },
      {
        q: "Which areas do you deliver to?",
        a: "All of Bangladesh. Delivery is ৳70 inside Chittagong city and ৳130 elsewhere. Orders above ৳5,000 ship free inside Chittagong.",
      },
      {
        q: "How long does delivery take?",
        a: "Usually within 24 hours in Chittagong city and 2–4 days for the rest of Bangladesh.",
      },
      {
        q: "Can I track my order?",
        a: "Yes. Use Track Order with your order number and phone number to see where your parcel is.",
      },
    ],
  },
  {
    title: "Products & Warranty",
    items: [
      {
        q: "Can I choose model or colour?",
        a: "Most products come in a capacity or model option (for example 65W / 100W) and a colour. Pick them before adding to cart.",
      },
      {
        q: "What is your replacement policy?",
        a: "Check the product at delivery. If it is faulty, tell us within 7 days and we replace it.",
      },
      {
        q: "Do you install cameras and routers?",
        a: "Yes. Technicians install Wi-Fi cameras, smart locks and routers in Chittagong and Dhaka — from ৳500, with 30 days of free support.",
      },
    ],
  },
  {
    title: "Payment & Support",
    items: [
      {
        q: "Which payment methods do you accept?",
        a: "Cash on delivery, bKash, Nagad and cards. For orders above ৳10,000 the delivery charge is paid in advance.",
      },
      {
        q: "How do I request installation?",
        a: "Use the installation form on the home or contact page, or call the hotline. We call back to fix a time.",
      },
      {
        q: "Can I cancel my order?",
        a: "Yes, free of charge until the parcel is handed to the courier. Call the hotline with your order number.",
      },
    ],
  },
];

export const BOOKING_TIMES = [
  "10:00 AM", "11:00 AM", "12:00 PM", "2:00 PM", "3:00 PM",
  "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM",
];
