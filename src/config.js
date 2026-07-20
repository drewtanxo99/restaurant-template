/* ============================================================
   CONFIG — this is the ONLY file you need to edit per client.
   Swap the business info, images, menu items, reviews, and FAQ
   below, and the whole site updates across all pages.
   ============================================================ */

export const business = {
  name: "Demo Restaurant",
tagline: "Your restaurant, online.",
overlineLeft: "Dharan, Nepal",
overlineRight: "Your City Here",
intro:
  "This is a demo site — showing what your restaurant could look like online. Everything here can be customized: your name, photos, signature dishes, hours, and contact details.",
story:
  "Imagine your restaurant's story here. We'd write this to match your voice — whether that's a family kitchen, a live grill, a bar-and-diner, or anything in between.",
storyExtended:
  "A second paragraph about your restaurant goes here. This section can talk about your kitchen, your team, your regulars — whatever makes your place worth coming back to.",
phone: "9800000000",
whatsappMessage: "Hi! I'd like to know more about your restaurant.",
address: "Your Address, Dharan",
mapEmbedUrl: "https://www.google.com/maps?q=Dharan&output=embed",
hours: "Open daily — hours vary",
hoursDetailed: [
  { day: "Monday – Thursday", time: "12:00 PM – 10:00 PM" },
  { day: "Friday – Saturday", time: "12:00 PM – 11:30 PM" },
  { day: "Sunday", time: "1:00 PM – 10:00 PM" },
],
};

export const hero = {
  image:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
};

export const aboutImage =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop";

export const aboutImageSecondary =
  "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=1200&auto=format&fit=crop";

export const gallery = [
  {
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
    alt: "Sizzling grilled platter",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
    alt: "Restaurant bar with drinks",
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=800&auto=format&fit=crop",
    alt: "Open flame grilling",
  },
  {
    src: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=800&auto=format&fit=crop",
    alt: "Restaurant interior seating at night",
  },
  {
    src: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800&auto=format&fit=crop",
    alt: "Plated dinner special",
  },
  {
    src: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=800&auto=format&fit=crop",
    alt: "Cocktail on bar counter",
  },
];

export const highlights = [
  {
    name: "Fire-Grilled Platter",
    note: "Smoked overnight, finished over open flame",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "House Special Sizzler",
    note: "The dish we built the name on",
    image:
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Bar Favorites",
    note: "Cocktails poured generously, all night",
    image:
      "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?q=80&w=600&auto=format&fit=crop",
  },
];

export const rating = {
  score: "4.7",
  label: "Excellent",
  basedOn: "Based on 180+ reviews",
};

export const reviews = [
  {
    text: "The grill platter alone is worth the trip. Smoky, generous portions, and the staff actually remember regulars.",
    author: "Bipin K.",
    source: "Google",
  },
  {
    text: "Best evening spot in Khorsane Chowk right now. Great for groups, great for a quiet date too.",
    author: "Sangita R.",
    source: "Facebook",
  },
  {
    text: "Their bar program is underrated. Came for dinner, stayed for two more rounds.",
    author: "Anish T.",
    source: "Google",
  },
];

export const faq = [
  {
    q: "Do I need a reservation?",
    a: "Walk-ins are welcome, but for groups of 6 or more, messaging us ahead on WhatsApp helps us hold a table for you.",
  },
  {
    q: "Do you have vegetarian options?",
    a: "Yes — a full vegetarian selection is available alongside our grill menu. Just ask when you arrive.",
  },
  {
    q: "Is there parking nearby?",
    a: "Street parking is available right around Khorsane Chowk, with additional space just behind the building.",
  },
  {
    q: "Can you host private events?",
    a: "Yes, we've hosted birthdays and small celebrations before — message us on WhatsApp to talk through your date and group size.",
  },
];
