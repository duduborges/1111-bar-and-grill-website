export const businessInfo = {
  name: "11:11 Bar & Grill",
  tagline: "Smash Burgers. Cold Beer. Good Times.",
  address: "615 S Farragut St, Bay City, MI 48708",
  phone: "(989) 439-1003",
  phoneHref: "tel:+19894391003",
  googleMapsUrl:
    "https://www.google.com/maps/place/11:11+Bar+and+Grill/@43.5841805,-83.8800596,17z",
  facebook: "https://www.facebook.com/p/1111-BAR-GRILL-61557219533072/",
  doordash:
    "https://www.doordash.com/en/store/11:11-bar-and-grill-bay-city-28134655/",
  ubereats:
    "https://www.ubereats.com/store/11:11-bar-and-grill-bay-city/EXJxUN1mU0ywr9DuQz96_Q",
  postmates:
    "https://postmates.com/store/11:11-bar-and-grill-bay-city/EXJxUN1mU0ywr9DuQz96_Q",
  hours: [
    { day: "Monday", time: "11:00 AM - 11:00 PM" },
    { day: "Tuesday", time: "11:00 AM - 11:00 PM" },
    { day: "Wednesday", time: "11:00 AM - 11:00 PM" },
    { day: "Thursday", time: "11:00 AM - 11:00 PM" },
    { day: "Friday", time: "11:00 AM - 1:00 AM" },
    { day: "Saturday", time: "11:00 AM - 1:00 AM" },
    { day: "Sunday", time: "12:00 PM - 9:00 PM" },
  ],
  rating: 4.2,
  totalReviews: 223,
};

export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  badge?: string;
}

export interface MenuCategory {
  name: string;
  slug: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    name: "Smash Burgers",
    slug: "burgers",
    items: [
      {
        name: "11:11 Burger",
        price: "$11.11",
        description:
          "Our signature smash burger with all the fixings. The one that started it all.",
        badge: "Signature",
      },
      {
        name: "Ring Master Burger",
        price: "$15.00",
        description:
          "Topped with crispy onion rings, bacon, and our house sauce.",
        badge: "Fan Favorite",
      },
      {
        name: "Bacon Cheeseburger",
        price: "$15.00",
        description: "Smash patty with crispy bacon, American cheese, lettuce, tomato, and pickle.",
      },
      {
        name: "Buffalo Blue Burger",
        price: "$13.00",
        description: "Buffalo sauce, blue cheese crumbles, lettuce, and tomato.",
      },
      {
        name: "Mushroom Swiss Burger",
        price: "$15.00",
        description: "Sauteed mushrooms, Swiss cheese, and garlic aioli.",
      },
      {
        name: "Hawaiian Burger",
        price: "$13.00",
        description: "Grilled pineapple, teriyaki glaze, Swiss cheese, and lettuce.",
      },
      {
        name: "Avocado Burger",
        price: "$15.00",
        description: "Fresh avocado, pepper jack cheese, bacon, and chipotle mayo.",
      },
      {
        name: "Jalapeno Pepper Jack Burger",
        price: "$15.00",
        description:
          "Pepper jack cheese, fresh jalapenos, bacon, and spicy ranch.",
      },
      {
        name: "Deluxe Cheeseburger",
        price: "$14.00",
        description: "American cheese, lettuce, tomato, onion, pickle, and special sauce.",
      },
      {
        name: "Burger Slider Flight",
        price: "$15.00",
        description: "A flight of three mini burgers with different toppings.",
      },
      {
        name: "Hamburger",
        price: "$10.00",
        description: "Classic smash patty with lettuce, tomato, onion, and pickle.",
      },
    ],
  },
  {
    name: "Wings",
    slug: "wings",
    items: [
      {
        name: "8 Wings",
        price: "$12.00",
        description: "Tossed in your choice of sauce. Traditional or boneless.",
      },
      {
        name: "12 Wings",
        price: "$18.00",
        description: "Tossed in your choice of sauce. Traditional or boneless.",
      },
      {
        name: "20 Wings",
        price: "$28.00",
        description: "Perfect for sharing. Tossed in your choice of sauce.",
        badge: "Best Value",
      },
      {
        name: "Chicken Tenders",
        price: "$12.00",
        description: "Hand-breaded and golden fried. Served with your choice of dipping sauce.",
      },
    ],
  },
  {
    name: "Sandwiches",
    slug: "sandwiches",
    items: [
      {
        name: "Philly Steak & Cheese",
        price: "$15.00",
        description:
          "Shaved steak, sauteed peppers and onions, melted provolone on a hoagie roll.",
        badge: "Top Rated",
      },
      {
        name: "Southwest Chicken Sandwich",
        price: "$15.00",
        description:
          "Grilled chicken, pepper jack, avocado, chipotle mayo, lettuce, and tomato.",
        badge: "Fan Favorite",
      },
      {
        name: "Buffalo Chicken Sandwich",
        price: "$15.00",
        description: "Crispy chicken tossed in buffalo sauce with blue cheese and lettuce.",
      },
      {
        name: "Crispy Chicken Sandwich",
        price: "$14.00",
        description: "Hand-breaded chicken breast with lettuce, tomato, and mayo.",
      },
      {
        name: "Loaded Grilled Cheese",
        price: "$13.00",
        description: "Three cheeses, bacon, tomato on grilled sourdough.",
      },
    ],
  },
  {
    name: "Appetizers",
    slug: "appetizers",
    items: [
      { name: "Cheese Curds", price: "$9.00", description: "Golden fried Wisconsin cheese curds." },
      { name: "Queso & Chips", price: "$9.00", description: "Warm queso dip with seasoned tortilla chips." },
      { name: "Jalapeno Poppers", price: "$10.00", description: "Cream cheese filled jalapenos, breaded and fried." },
      { name: "Pretzels & Cheese", price: "$9.00", description: "Warm soft pretzel bites with beer cheese dip." },
      { name: "Onion Rings", price: "$9.00", description: "Beer-battered thick-cut onion rings." },
      { name: "Spinach Dip", price: "$10.00", description: "Creamy spinach artichoke dip with tortilla chips." },
      { name: "Cheese Sticks", price: "$9.00", description: "Mozzarella sticks with marinara." },
      { name: "Mushrooms", price: "$9.00", description: "Beer-battered button mushrooms, golden fried." },
      { name: "Pickles", price: "$9.00", description: "Crispy fried dill pickle chips." },
      { name: "Corn Nuggets", price: "$9.00", description: "Sweet corn nuggets, golden fried." },
      { name: "Cauliflower", price: "$9.00", description: "Crispy fried cauliflower bites with ranch." },
      { name: "Mini Tacos", price: "$9.00", description: "Crispy mini beef tacos with salsa and sour cream." },
      { name: "Bar Chips", price: "$3.00", description: "House-seasoned tortilla chips." },
    ],
  },
  {
    name: "Fries & Sides",
    slug: "fries",
    items: [
      { name: "Basket of Fries", price: "$6.00", description: "Classic golden fries." },
      { name: "Waffle Fries", price: "$8.00", description: "Crispy waffle-cut fries." },
      { name: "Chili Cheese Fries", price: "$10.00", description: "Fries topped with chili and nacho cheese." },
      { name: "Loaded Fries", price: "$12.00", description: "Fries with bacon, cheese, sour cream, and green onion." },
      { name: "Loaded Waffle Fries", price: "$13.00", description: "Waffle fries with all the loaded toppings." },
      { name: "Philly Fries", price: "$14.00", description: "Fries topped with shaved steak, peppers, onions, and provolone.", badge: "New" },
    ],
  },
  {
    name: "Salads",
    slug: "salads",
    items: [
      { name: "House Salad", price: "$8.00", description: "Mixed greens, tomato, cucumber, onion, croutons, and your choice of dressing." },
      { name: "Chicken Tender Salad", price: "$14.00", description: "Crispy chicken tenders over mixed greens with all the fixings." },
      {
        name: "Buffalo Chicken & Blue Cheese Salad",
        price: "$15.00",
        description:
          "Crispy buffalo chicken, blue cheese crumbles, bacon, egg, tomato, and onion.",
        badge: "Top Rated",
      },
    ],
  },
  {
    name: "Dogs & Desserts",
    slug: "dogs-desserts",
    items: [
      { name: "1 Coney Dog", price: "$5.00", description: "Classic coney dog with chili, mustard, and onion." },
      { name: "2 Coney Dogs", price: "$10.00", description: "Double up on the classics." },
      { name: "Deep Fried Oreos", price: "$10.00", description: "Golden fried Oreos dusted with powdered sugar.", badge: "Sweet Treat" },
    ],
  },
  {
    name: "Beverages",
    slug: "beverages",
    items: [
      { name: "Draft Beer", price: "Varies", description: "Rotating selection of local and national craft beers on tap." },
      { name: "Bottled Beer", price: "Varies", description: "Full selection of domestic and imported bottles." },
      { name: "Cocktails & Spirits", price: "Varies", description: "Classic cocktails and premium spirits." },
      { name: "Blue Motorcycle", price: "$10.00", description: "House specialty mixed drink.", badge: "House Special" },
      { name: "Frozen Drinks", price: "Varies", description: "Blended frozen cocktails." },
      { name: "Soft Drinks", price: "$2.99", description: "Coke, Diet Coke, Sprite, Ginger Ale, Lemonade." },
      { name: "Juices", price: "$2.99", description: "Orange, Cranberry, Pineapple, Grapefruit." },
      { name: "Red Bull", price: "$4.00", description: "Original Red Bull energy drink." },
    ],
  },
];

export const featuredItems = [
  {
    name: "11:11 Burger",
    price: "$11.11",
    description: "Our signature smash burger. The one that started it all.",
    badge: "Signature",
  },
  {
    name: "Ring Master Burger",
    price: "$15.00",
    description: "Crispy onion rings, bacon, and house sauce.",
    badge: "Fan Favorite",
  },
  {
    name: "Philly Steak & Cheese",
    price: "$15.00",
    description: "Shaved steak, peppers, onions, and melted provolone.",
    badge: "Top Rated",
  },
  {
    name: "Wings (12 pc)",
    price: "$18.00",
    description: "Your choice of sauce. Garlic Parm is a must-try.",
    badge: "Popular",
  },
];

export const events = [
  {
    name: "Taco Tuesday",
    day: "Every Tuesday",
    description:
      "Crispy tacos, cold cerveza, and good vibes. The best way to break up the week.",
    icon: "taco",
  },
  {
    name: "Karaoke Night",
    day: "Weekly",
    description:
      "Grab the mic and show Bay City what you've got. Liquid courage available at the bar.",
    icon: "mic",
  },
  {
    name: "Line Dancing",
    day: "Select Nights",
    description:
      "Partnered with Kickin' in the Mitten. Boots optional, fun guaranteed.",
    icon: "music",
  },
  {
    name: "Live Music",
    day: "Weekends",
    description:
      "Local artists and bands bring the house down every weekend. Check our Facebook for the lineup.",
    icon: "guitar",
  },
];

export const reviews = [
  {
    text: "The staff here is consistently excellent. Always friendly, always fast, and they really know how to handle a big group. We brought 15 people in on a Saturday and they didn't miss a beat.",
    author: "Mike R.",
    rating: 5,
    source: "Google",
  },
  {
    text: "Best Philly cheesesteak I've had in Michigan, hands down. The portions are generous and the beer is always ice cold. This place has become our go-to spot.",
    author: "Sarah T.",
    rating: 5,
    source: "Google",
  },
  {
    text: "The Ring Master burger is absolutely insane. Crispy onion rings on top of a perfectly smashed patty. I've been coming back every week since I first tried it.",
    author: "Jason L.",
    rating: 5,
    source: "Yelp",
  },
  {
    text: "Great atmosphere, great food, great prices. The Buffalo Chicken and Blue Cheese salad is honestly the best salad I've ever had at a bar. Not even close.",
    author: "Amanda K.",
    rating: 5,
    source: "Google",
  },
  {
    text: "Love Taco Tuesday here! The whole vibe is just fun and laid back. The bartenders are awesome and the food comes out quick even when it's packed.",
    author: "Chris D.",
    rating: 4,
    source: "Google",
  },
  {
    text: "We stumbled on this place after a baseball game and wow. Super cold beer, killer burgers, and the staff treated us like regulars from the start. Already planning our next visit.",
    author: "Jen M.",
    rating: 5,
    source: "Yelp",
  },
];
