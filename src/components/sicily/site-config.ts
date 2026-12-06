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
    mapUrl: "https://maps.google.com/?q=Los+Angeles",
    distance: "1.2 mi",
  },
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
  credit: { label: "Royalz Store", href: "https://github.com/mesbahismail/Sicily" },
}

export type MenuItem = {
  name: string
  description: string
  price: string
}

export type MenuCategory = {
  title: string
  items: MenuItem[]
}

export const menu: MenuCategory[] = [
  {
    title: "Entrées",
    items: [
      { name: "Fried Spring Rolls", description: "Chicken or vegetable", price: "$3.00" },
      { name: "Gai Of Nuur Satay", description: "Skewered chicken or beef with a peanut sauce", price: "$5.50" },
      { name: "Thai Summer Roll", description: "With shrimp in a tamarind sauce", price: "$4.50" },
      { name: "Fried Tiger Shrimp Rolls", description: "With a plum sauce", price: "$4.00" },
    ],
  },
  {
    title: "Main dishes",
    items: [
      { name: "Beef And Broccoli", description: "Sauteed in oyster sauce", price: "$15.50" },
      { name: "Gai Of Nuur Satay", description: "Skewered chicken or beef with a peanut sauce", price: "$14.00" },
      { name: "Chicken And Broccoli", description: "Sauteed in oyster sauce", price: "$12.50" },
      { name: "Capesante e Basilico", description: "Risotto with scallops, pureed basil", price: "$19.00" },
      { name: "Al fontanile", description: "Saffron risotto with shrimp, calamari, scallops", price: "$19.00" },
      { name: "Al Tartufo", description: "Fresh black truffle risotto with butter", price: "$18.50" },
      { name: "All'aragosta", description: "Risotto with lobster meat in a lightly tomato sauce", price: "$14.50" },
    ],
  },
  {
    title: "Dessert",
    items: [
      { name: "Crépe with Nutella", description: "Rice flour crêpe with Nutella and hazelnuts", price: "$9.00" },
      { name: "Creme Fraiche Cheesecake", description: "Orange marmalade and fennel crisp", price: "$11.00" },
      { name: "Warm Valrhona Chocolate Cake", description: "Cocoa bean brittle, vanilla ice cream", price: "$7.50" },
      { name: "Pasion Pavlova", description: "Whipped cream, passion seeds", price: "$12.50" },
      { name: "Warm Rhubarb Crisp", description: "Basil ice cream", price: "$5.00" },
    ],
  },
]

export const todaysMenu: MenuItem[] = [
  { name: "Fried Spring Rolls", description: "Chicken or vegetable", price: "$23.00" },
  { name: "Thai Summer Roll", description: "With shrimp in a tamarind sauce", price: "$14.50" },
  { name: "Gai Of Nuur Satay", description: "Skewered chicken or beef with a peanut sauce", price: "$15.50" },
]

export type Chef = { name: string; role: string; image: string }

export const chefs: Chef[] = [
  { name: "Ben Burnley", role: "Main chef", image: img("chef-1.jpg") },
  { name: "Chad Williams", role: "Sous-chef", image: img("chef-2.jpg") },
  { name: "Sarah Parker", role: "Manager", image: img("chef-3.jpg") },
  { name: "Brad Carlos", role: "Sous-chef", image: img("chef-4.jpg") },
  { name: "Siena Allison", role: "Sous-chef", image: img("chef-5.jpg") },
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
    image: img("hero-dining.jpg"),
    cta: { label: "Check the menu", href: "/menu" },
  },
  {
    eyebrow: "Since 1998",
    title: "“A table for friends, a kitchen for the curious, a room for everyone”",
    image: img("restaurant.jpg"),
    cta: { label: "Book a table", href: "/book" },
  },
  {
    eyebrow: "Today's menu",
    title: "“Enjoy the day's dish, straight from the chef to you”",
    image: img("today-chef.jpg"),
    cta: { label: "Check the menu", href: "/menu" },
  },
  {
    eyebrow: "The idea behind",
    title: "“We are better people when we have less on our plate”",
    image: img("interior.jpg"),
    cta: { label: "About us", href: "/about" },
  },
  {
    eyebrow: "Wine & dine",
    title: "“Simple food, honest wine and a long evening ahead”",
    image: img("post.jpg"),
    cta: { label: "Book a table", href: "/book" },
  },
  {
    eyebrow: "Sicily restaurant",
    title: "“Merchants might be princes, but our guests are kings”",
    image: img("dining.jpg"),
    cta: { label: "Check the menu", href: "/menu" },
  },
]

export const gallery: { image: string; alt: string }[] = [
  { image: img("restaurant.jpg"), alt: "A busy dining room on a sunny afternoon" },
  { image: img("hero-dining.jpg"), alt: "A guest enjoying dinner by candlelight" },
  { image: img("interior.jpg"), alt: "The main hall with wooden chairs and warm lights" },
  { image: img("dining.jpg"), alt: "A waiter taking an order at a busy table" },
  { image: img("post.jpg"), alt: "A glass of white wine and a fresh salad" },
  { image: img("today-chef.jpg"), alt: "The chef plating a dish in the kitchen" },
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
    image: img("blog-1.jpg"),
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
    image: img("blog-2.jpg"),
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
    image: img("blog-3.jpg"),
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
    image: img("blog-4.jpg"),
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
    image: img("blog-5.jpg"),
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
  image: img("post.jpg"),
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
