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

export const SOCIAL_LINKS = [
  {
    label: "Facebook",
    path: "M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z",
  },
  {
    label: "Instagram",
    path: "M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 2.127h-.396c-2.36 0-2.687.01-3.603.052-.97.044-1.5.203-1.85.34a2.775 2.775 0 00-1.023.666 2.775 2.775 0 00-.667 1.023c-.135.35-.296.88-.34 1.85-.042.916-.052 1.243-.052 3.603v.396c0 2.36.01 2.687.052 3.603.044.97.203 1.5.34 1.85.132.343.326.638.667.93a2.775 2.775 0 001.023.667c.35.135.88.296 1.85.34.916.042 1.243.052 3.603.052h.396c2.36 0 2.687-.01 3.603-.052.97-.044 1.5-.203 1.85-.34.343-.132.638-.326.93-.667.31-.344.536-.677.667-1.023.135-.35.296-.88.34-1.85.042-.916.052-1.243.052-3.603v-.396c0-2.36-.01-2.687-.052-3.603-.044-.97-.203-1.5-.34-1.85a2.775 2.775 0 00-.667-1.023 2.775 2.775 0 00-1.023-.666c-.35-.135-.88-.296-1.85-.34-.916-.042-1.243-.052-3.603-.052zM12 7.765a4.235 4.235 0 100 8.47 4.235 4.235 0 000-8.47zm0 6.343a2.108 2.108 0 110-4.216 2.108 2.108 0 010 4.216zm6.118-6.903a1.102 1.102 0 11-2.203 0 1.102 1.102 0 012.203 0z",
  },
  {
    label: "YouTube",
    path: "M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 4-8 4z",
  },
  {
    label: "TikTok",
    path: "M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.59-1.01V15.5c0 1.42-.45 2.79-1.31 3.89-1.98 2.6-5.4 3.65-8.47 2.65-3.07-1-5.11-3.8-5.11-7.04 0-3.24 2.04-6.04 5.11-7.04 1.62-.53 3.39-.44 4.93.26l.01 4.09c-1.3-.61-2.84-.66-4.18-.14-1.34.52-2.31 1.66-2.5 3.09-.19 1.43.34 2.87 1.43 3.84 1.09.97 2.58 1.27 3.96.79 1.38-.48 2.33-1.74 2.34-3.2l.01-16.59z",
  },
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
