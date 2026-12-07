/**
 * Sicily content. Edit this file to make the template yours: navigation,
 * contact details, menu, chefs, blog posts and images all live here, and
 * every block reads its defaults from it. Each block also accepts props, so
 * you can override any of this per page.
 */

export const IMAGE_DIR = "/sicily"

export const img = (name: string) => `${IMAGE_DIR}/${name}`

export type NavItem = { label: string; href: string }

export const siteConfig = {
  name: "Sicily",
  tagline: "Restaurant",
  description:
    "Sicily is a deluxe restaurant template: menus, reservations, chefs, a gallery and a journal, built with Next.js, Tailwind CSS and shadcn/ui.",
  nav: [
    { label: "Discover", href: "/" },
    { label: "Our menu", href: "/menu" },
    { label: "About us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  cta: { label: "Book a table", href: "/book" },
  contact: {
    phone: "+891 364 7013",
    email: "contact@sicily.theme",
    address: ["1418 Canis Heights Drive", "Los Angeles, CA"],
    mapUrl: "https://maps.google.com/?q=34.0522,-118.2437",
    /** Where the map band centres its pin. */
    coordinates: { lat: 34.0522, lng: -118.2437 },
    distance: "1.2 mi",
  },
  /** Opening hours, Monday first. Each entry can hold several sittings. */
  hours: [
    { day: "Monday", times: ["Closed"] },
    { day: "Tuesday", times: ["5:00pm – 10:30pm"] },
    { day: "Wednesday", times: ["5:00pm – 10:30pm"] },
    { day: "Thursday", times: ["5:00pm – 10:30pm"] },
    { day: "Friday", times: ["5:00pm – 10:30pm"] },
    { day: "Saturday", times: ["12:00pm – 3:00pm", "5:00pm – 10:30pm"] },
    { day: "Sunday", times: ["5:00pm – 10:00pm"] },
  ] satisfies { day: string; times: string[] }[],
  footerLinks: [
    { label: "Our Blog", href: "/blog" },
    { label: "Contact us", href: "/contact" },
    { label: "Delivery service", href: "/book" },
    { label: "Terms of use", href: "/contact" },
  ] satisfies NavItem[],
  social: [
    { label: "Twitter", href: "https://twitter.com", icon: "twitter" },
    { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  ] as const,
  credit: { label: "Mesbah Lab", href: "https://mesbahlab.net" },
}

export type MenuItem = {
  name: string
  description: string
  price: string
}

export type MenuCategory = {
  title: string
  items: MenuItem[]
  /** Two photos shown beside the course, overlapping like "Today's menu". */
  images?: { main: string; inset: string; alt?: string }
}

export const menu: MenuCategory[] = [
  {
    title: "Antipasti",
    images: { main: img("antipasti-barrel.webp"), inset: img("burrata.webp"), alt: "Antipasti on an old wine barrel, and fresh burrata" },
    items: [
      { name: "Arancine al Ragù", description: "Saffron rice balls, slow-cooked beef ragù, peas, caciocavallo", price: "$12.00" },
      { name: "Burrata e Pomodorini", description: "Apulian burrata, heirloom cherry tomatoes, basil, olive oil", price: "$16.00" },
      { name: "Carpaccio di Manzo", description: "Shaved raw beef, rocket, parmigiano, lemon, capers", price: "$17.50" },
      { name: "Caponata Siciliana", description: "Sweet and sour aubergine, celery, olives, pine nuts", price: "$11.00" },
      { name: "Panelle e Crocchè", description: "Palermo chickpea fritters and potato croquettes", price: "$10.50" },
      { name: "Vitello Tonnato", description: "Cold roast veal, tuna and caper sauce", price: "$15.00" },
      { name: "Bruschetta Classica", description: "Grilled sourdough, tomato, garlic, oregano", price: "$9.00" },
      { name: "Tagliere Misto", description: "Prosciutto di Parma, salame, pecorino, olives, giardiniera", price: "$24.00" },
      { name: "Polpette al Sugo", description: "Veal and pork meatballs braised in tomato, basil", price: "$13.00" },
      { name: "Insalata di Arance", description: "Blood orange, fennel, red onion, black olives", price: "$11.50" },
    ],
  },
  {
    title: "Primi",
    images: { main: img("bolognese.webp"), inset: img("pasta-bowl.webp"), alt: "Tagliatelle al ragù, and a bowl of pasta with parmesan" },
    items: [
      { name: "Pasta alla Norma", description: "Rigatoni, fried aubergine, tomato, ricotta salata, basil", price: "$19.00" },
      { name: "Spaghetti alle Vongole", description: "Clams, garlic, white wine, chilli, parsley", price: "$24.00" },
      { name: "Pasta con le Sarde", description: "Bucatini, fresh sardines, wild fennel, raisins, pine nuts", price: "$22.00" },
      { name: "Cacio e Pepe", description: "Tonnarelli, pecorino romano, cracked black pepper", price: "$18.00" },
      { name: "Tagliatelle al Ragù", description: "Hand-cut egg pasta, Bolognese beef and pork ragù", price: "$21.00" },
      { name: "Ravioli di Ricotta", description: "Sheep's ricotta, brown butter, sage, lemon zest", price: "$20.00" },
      { name: "Risotto al Tartufo", description: "Carnaroli rice, fresh black truffle, parmigiano", price: "$28.00" },
      { name: "Risotto ai Frutti di Mare", description: "Saffron risotto, shrimp, calamari, scallops, mussels", price: "$27.00" },
      { name: "Lasagne della Nonna", description: "Layers of fresh pasta, ragù, béchamel, parmigiano", price: "$22.00" },
      { name: "Gnocchi alla Sorrentina", description: "Potato gnocchi, tomato, mozzarella, basil, baked", price: "$19.50" },
      { name: "Linguine al Nero di Seppia", description: "Squid ink, cuttlefish, cherry tomatoes, chilli", price: "$25.00" },
      { name: "Orecchiette e Cime di Rapa", description: "Turnip tops, anchovy, garlic, toasted breadcrumbs", price: "$18.50" },
    ],
  },
  {
    title: "Secondi",
    images: { main: img("grilled-platter.webp"), inset: img("grilled-fish.webp"), alt: "A grilled meat platter, and whole grilled fish" },
    items: [
      { name: "Pesce Spada alla Ghiotta", description: "Swordfish, tomato, olives, capers, potatoes", price: "$32.00" },
      { name: "Branzino al Forno", description: "Whole roasted sea bass, lemon, rosemary, salsa verde", price: "$34.00" },
      { name: "Osso Buco alla Milanese", description: "Braised veal shank, gremolata, saffron risotto", price: "$38.00" },
      { name: "Saltimbocca alla Romana", description: "Veal escalopes, prosciutto, sage, white wine", price: "$29.00" },
      { name: "Pollo alla Cacciatora", description: "Hunter's chicken, tomato, peppers, olives, rosemary", price: "$26.00" },
      { name: "Bistecca alla Fiorentina", description: "Dry-aged T-bone for two, rocket, roast potatoes", price: "$78.00" },
      { name: "Involtini di Pesce Spada", description: "Swordfish rolls, breadcrumbs, pine nuts, raisins, bay", price: "$31.00" },
      { name: "Agnello al Forno", description: "Slow-roasted lamb shoulder, rosemary, potatoes", price: "$36.00" },
      { name: "Melanzane alla Parmigiana", description: "Baked aubergine, tomato, mozzarella, parmigiano", price: "$22.00" },
      { name: "Gamberoni alla Griglia", description: "Grilled Mazara red prawns, lemon, garlic, parsley", price: "$39.00" },
    ],
  },
  {
    title: "Pizze",
    images: { main: img("pizza-spread.webp"), inset: img("pizza-sharing.webp"), alt: "Pizzas across the table, and friends sharing a slice" },
    items: [
      { name: "Margherita", description: "San Marzano tomato, fior di latte, basil", price: "$15.00" },
      { name: "Diavola", description: "Tomato, mozzarella, spicy salame, chilli oil", price: "$18.00" },
      { name: "Quattro Formaggi", description: "Mozzarella, gorgonzola, fontina, parmigiano", price: "$19.00" },
      { name: "Siciliana", description: "Tomato, anchovies, capers, olives, oregano, pecorino", price: "$18.50" },
      { name: "Prosciutto e Rucola", description: "Mozzarella, Parma ham, rocket, shaved parmigiano", price: "$21.00" },
      { name: "Pistacchio e Mortadella", description: "Pistachio pesto, mortadella, burrata, lemon zest", price: "$22.00" },
      { name: "Capricciosa", description: "Tomato, mozzarella, ham, artichokes, mushrooms, olives", price: "$20.00" },
      { name: "Norma", description: "Tomato, fried aubergine, ricotta salata, basil", price: "$18.00" },
      { name: "Salsiccia e Friarielli", description: "Fior di latte, fennel sausage, wild broccoli", price: "$20.50" },
      { name: "Marinara", description: "Tomato, garlic, oregano, olive oil, no cheese", price: "$13.00" },
    ],
  },
  {
    title: "Dolci",
    images: { main: img("piazza-coffee.webp"), inset: img("table-setting.webp"), alt: "Coffee in the piazza, and a table set for dessert" },
    items: [
      { name: "Cannoli Siciliani", description: "Crisp shells, sheep's ricotta, candied orange, pistachio", price: "$10.00" },
      { name: "Tiramisù della Casa", description: "Savoiardi, espresso, mascarpone, cocoa", price: "$11.00" },
      { name: "Cassata Siciliana", description: "Sponge, sweet ricotta, marzipan, candied fruit", price: "$12.00" },
      { name: "Panna Cotta", description: "Vanilla cream, wild berry coulis", price: "$9.50" },
      { name: "Granita e Brioche", description: "Almond or lemon granita with a warm brioche", price: "$8.50" },
      { name: "Affogato al Caffè", description: "Fior di latte gelato drowned in espresso", price: "$7.50" },
      { name: "Semifreddo alle Mandorle", description: "Toasted almond semifreddo, warm chocolate sauce", price: "$10.50" },
      { name: "Sfincione Dolce", description: "Fried ricotta fritters, honey, cinnamon, orange", price: "$9.00" },
    ],
  },
]

export const todaysMenu: MenuItem[] = [
  { name: "Pasta alla Norma", description: "Rigatoni, fried aubergine, tomato, ricotta salata", price: "$19.00" },
  { name: "Pesce Spada alla Ghiotta", description: "Swordfish, tomato, olives, capers", price: "$32.00" },
  { name: "Cannoli Siciliani", description: "Sheep's ricotta, candied orange, pistachio", price: "$10.00" },
]

export type Chef = { name: string; role: string; image: string }

export const chefs: Chef[] = [
  { name: "Ben Burnley", role: "Main chef", image: img("chef-1.webp") },
  { name: "Chad Williams", role: "Sous-chef", image: img("chef-2.webp") },
  { name: "Samuel Parker", role: "Manager", image: img("chef-3.webp") },
  { name: "Brad Carlos", role: "Sous-chef", image: img("chef-4.webp") },
  { name: "Simon Allison", role: "Sous-chef", image: img("chef-5.webp") },
]

export type Feature = {
  title: string
  description: string
  icon: "quality" | "taste" | "service"
}

export const features: Feature[] = [
  {
    title: "High Quality",
    description: "We put only the best quality ingredients in every dish and plate we serve",
    icon: "quality",
  },
  {
    title: "Royal Taste",
    description: "We are dedicated to serve only the finest and tastiest food to our customers",
    icon: "taste",
  },
  {
    title: "Quick Service",
    description: "Worry not about waiting too long for your dish, We got that covered for you!",
    icon: "service",
  },
]

export type Slide = {
  eyebrow: string
  title: string
  image: string
  cta?: NavItem
}

export const heroSlides: Slide[] = [
  {
    eyebrow: "Sicily restaurant",
    title: "“Pull up a chair. Take a taste. Join us. Life is so endlessly delicious”",
    image: img("hero-diner.webp"),
    cta: { label: "Check the menu", href: "/menu" },
  },
  {
    eyebrow: "Since 1998",
    title: "“A table for friends, a kitchen for the curious, a room for everyone”",
    image: img("lake-terrace.webp"),
    cta: { label: "Book a table", href: "/book" },
  },
  {
    eyebrow: "Today's menu",
    title: "“Enjoy the day's dish, straight from the chef to you”",
    image: img("chef-plating.webp"),
    cta: { label: "Check the menu", href: "/menu" },
  },
  {
    eyebrow: "The idea behind",
    title: "“We are better people when we have less on our plate”",
    image: img("evening-interior.webp"),
    cta: { label: "About us", href: "/about" },
  },
  {
    eyebrow: "Wine & dine",
    title: "“Simple food, honest wine and a long evening ahead”",
    image: img("carpaccio.webp"),
    cta: { label: "Book a table", href: "/book" },
  },
  {
    eyebrow: "Sicily restaurant",
    title: "“Merchants might be princes, but our guests are kings”",
    image: img("antipasti-barrel.webp"),
    cta: { label: "Check the menu", href: "/menu" },
  },
]

export const gallery: { image: string; alt: string }[] = [
  { image: img("terrace.webp"), alt: "Waiters setting tables on the Sicily Restaurant terrace" },
  { image: img("hero-diner.webp"), alt: "A guest savouring a forkful of pasta by candlelight" },
  { image: img("grand-hall.webp"), alt: "Pizza, pasta and red wine in the arched dining hall" },
  { image: img("lake-terrace.webp"), alt: "A sunny lakeside terrace under an iron canopy" },
  { image: img("kitchen-chef.webp"), alt: "The chef sending a fresh margherita from the kitchen" },
  { image: img("evening-interior.webp"), alt: "A couple dining in the warmly lit main room" },
  { image: img("antipasti-barrel.webp"), alt: "A waiter arranging tomatoes and pasta on a barrel" },
  { image: img("pizza-spread.webp"), alt: "Wood-fired pizzas spread across a wooden table" },
  { image: img("dinner-table.webp"), alt: "Steak, burrata, arancini and pasta shared at the table" },
  { image: img("burrata.webp"), alt: "Burrata with pesto and roasted cherry tomatoes" },
  { image: img("pizza-table.webp"), alt: "Three Neapolitan pizzas with focaccia and red wine" },
  { image: img("table-setting.webp"), alt: "A table set for lunch beside white mandevilla flowers" },
  { image: img("canal-terrace-night.webp"), alt: "Candlelit tables on a canal-side terrace at night" },
  { image: img("courtyard.webp"), alt: "A cobbled courtyard dressed for the holidays" },
  { image: img("piazza-coffee.webp"), alt: "Coffee on the piazza as the afternoon crowd strolls by" },
  { image: img("chef-plating.webp"), alt: "The chef finishing a dish with samphire at the pass" },
  { image: img("grilled-fish.webp"), alt: "Grilled fish with lemon on a white tablecloth" },
  { image: img("grilled-platter.webp"), alt: "A grill board of steak, potatoes and charred bread" },
  { image: img("pizza-sharing.webp"), alt: "Friends sharing pizza and pasta around the table" },
  { image: img("bistro-window.webp"), alt: "A full dining room by the big bistro windows" },
]

export type Post = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  image: string
  readTime: string
  author: { name: string; articles: number }
  stats: { views: string; likes: number; comments: number }
  body: string[]
}

const lorem = [
  "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
  "If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined.",
  "It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable.",
]

export const posts: Post[] = [
  {
    slug: "consuming-natures-beauty",
    title: "Consuming nature's beauty",
    excerpt: "Praesent sollicitudin pharetra leo finibus accumsan. Nulla varius dignissim bibendum. Proin tempus ipsum.",
    category: "Art",
    date: "Sep 11, 2015",
    image: img("pizza-lemonade.webp"),
    readTime: "25 min ago",
    author: { name: "Bryanna Ecbert", articles: 25 },
    stats: { views: "2.6K", likes: 159, comments: 11 },
    body: lorem,
  },
  {
    slug: "fever-dream-illuminating-thoughts",
    title: "Fever dream, illuminating thoughts & ideas",
    excerpt: "Sed nisi enim, malesuada eu consequat vel, eleifend vel turpis. Nullam porta.",
    category: "People",
    date: "Oct 8, 2015",
    image: img("shrimp-salad.webp"),
    readTime: "1 hour ago",
    author: { name: "Bryanna Ecbert", articles: 25 },
    stats: { views: "1.9K", likes: 98, comments: 7 },
    body: lorem,
  },
  {
    slug: "while-they-create-others-repeat",
    title: "While they create, others repeat.",
    excerpt: "Ut pellentesque ipsum mauris. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
    category: "People",
    date: "Nov 3, 2015",
    image: img("canal-terrace-night.webp"),
    readTime: "2 hours ago",
    author: { name: "Bryanna Ecbert", articles: 25 },
    stats: { views: "3.1K", likes: 204, comments: 18 },
    body: lorem,
  },
  {
    slug: "one-way-ticket",
    title: "One way ticket, start a new and never-ending journey",
    excerpt: "Vivamus auctor urna ut sollicitudin molestie. Sed pharetra finibus tellus.",
    category: "Culture",
    date: "Oct 8, 2015",
    image: img("cafe-window.webp"),
    readTime: "Yesterday",
    author: { name: "Bryanna Ecbert", articles: 25 },
    stats: { views: "1.2K", likes: 76, comments: 4 },
    body: lorem,
  },
  {
    slug: "fyi-were-not-creative",
    title: "FYI, we're not creative!",
    excerpt: "Curabitur faucibus luctus quam a egestas. Proin eget tellus est. In consequat tempor tellus, vel tempor purus euismod ac.",
    category: "Art",
    date: "Oct 17, 2015",
    image: img("courtyard.webp"),
    readTime: "2 days ago",
    author: { name: "Bryanna Ecbert", articles: 25 },
    stats: { views: "980", likes: 41, comments: 3 },
    body: lorem,
  },
]

export const featuredPost: Post = {
  slug: "merchants-might-be-princes",
  title: "Merchants might be Princes, but creators are the new Kings.",
  excerpt: lorem[0],
  category: "Art & design",
  date: "Oct 21, 2015",
  image: img("carpaccio.webp"),
  readTime: "25 min ago",
  author: { name: "Bryanna Ecbert", articles: 25 },
  stats: { views: "2.6K", likes: 159, comments: 11 },
  body: lorem,
}

export const allPosts = [featuredPost, ...posts]

export const blogSidebar = {
  categories: ["Art", "Culture", "People", "Commerce", "Uncategorized"],
  archives: ["November 2015", "December 2015", "January 2016", "February 2016", "March 2016"],
  tags: ["Clean", "Minimal", "Classic", "Company", "Wordpress", "Agency", "Template"],
}

export type Comment = { name: string; time: string; text: string; likes: number; shares: number }

export const comments: Comment[] = [
  { name: "Richard Hall", time: "25 min ago", text: lorem[0], likes: 159, shares: 11 },
  { name: "Brooke Wind", time: "25 min ago", text: lorem[0], likes: 159, shares: 11 },
  { name: "Ben Burnley", time: "1 hour ago", text: lorem[1], likes: 42, shares: 3 },
  { name: "Siena Allison", time: "3 hours ago", text: lorem[2], likes: 18, shares: 1 },
]
