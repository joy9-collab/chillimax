import breakfast from "@/assets/menu-breakfast.jpg";
import burger from "@/assets/menu-burger.jpg";
import pizza from "@/assets/menu-pizza.jpg";
import braai from "@/assets/menu-braai.jpg";
import steak from "@/assets/menu-steak.jpg";
import wings from "@/assets/menu-wings.jpg";
import wraps from "@/assets/menu-wraps.jpg";
import salads from "@/assets/menu-salads.jpg";
import desserts from "@/assets/menu-desserts.jpg";
import drinks from "@/assets/menu-drinks.jpg";

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  image: string;
};

export type MenuCategory = {
  id: string;
  label: string;
  items: MenuItem[];
};

/** Edit this list to update the menu. */
export const menuCategories: MenuCategory[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    items: [
      {
        name: "Chillmax Full House",
        description: "Two eggs, bacon, boerewors, grilled tomato, mushrooms and toast.",
        price: "R95",
        image: breakfast,
      },
      {
        name: "Farmhouse Omelette",
        description: "Three-egg omelette with cheddar, peppers and herbs from the garden.",
        price: "R79",
        image: breakfast,
      },
      {
        name: "Sunrise Stack",
        description: "Buttermilk flapjacks, crispy bacon and warm maple butter.",
        price: "R72",
        image: breakfast,
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    items: [
      {
        name: "The Chillmax Classic",
        description: "200g flame-grilled beef, aged cheddar, house relish and skinny fries.",
        price: "R125",
        image: burger,
      },
      {
        name: "Smoky Bacon Stack",
        description: "Double patty, streaky bacon, caramelised onion and smoked mayo.",
        price: "R148",
        image: burger,
      },
      {
        name: "Garden Halloumi",
        description: "Grilled halloumi, avocado, rocket and lemon aioli on a brioche bun.",
        price: "R118",
        image: burger,
      },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    items: [
      {
        name: "Margherita Bianca",
        description: "San Marzano tomato, fior di latte and fresh basil.",
        price: "R99",
        image: pizza,
      },
      {
        name: "Boerewors & Chakalaka",
        description: "A proudly local pizza with wors, chakalaka and mozzarella.",
        price: "R135",
        image: pizza,
      },
      {
        name: "Olive Grove",
        description: "Kalamata olives, feta, red onion and rosemary oil.",
        price: "R122",
        image: pizza,
      },
    ],
  },
  {
    id: "braai",
    label: "Braai",
    items: [
      {
        name: "Chillmax Braai Platter",
        description: "Boerewors, lamb chops, chicken and pap with tomato & onion gravy.",
        price: "R289",
        image: braai,
      },
      {
        name: "Sticky Pork Ribs",
        description: "500g slow-basted ribs, chargrilled over open coals.",
        price: "R215",
        image: braai,
      },
      {
        name: "Boerewors Roll",
        description: "Coil wors on a soft roll with relish and crispy onions.",
        price: "R79",
        image: braai,
      },
    ],
  },
  {
    id: "steak",
    label: "Steak",
    items: [
      {
        name: "300g Ribeye",
        description: "Grain-fed ribeye, herb butter, roast garlic and hand-cut chips.",
        price: "R265",
        image: steak,
      },
      {
        name: "250g Fillet",
        description: "Tender fillet with green peppercorn sauce and seasonal veg.",
        price: "R285",
        image: steak,
      },
      {
        name: "T-Bone for Two",
        description: "800g T-bone carved at the table with two sides.",
        price: "R445",
        image: steak,
      },
    ],
  },
  {
    id: "wings",
    label: "Wings",
    items: [
      {
        name: "Peri Peri Wings",
        description: "Six wings basted in our house peri peri with cooling dip.",
        price: "R89",
        image: wings,
      },
      {
        name: "Honey Smoke Wings",
        description: "Twelve wings glazed in honey, smoked paprika and lime.",
        price: "R149",
        image: wings,
      },
      {
        name: "Lemon Herb Wings",
        description: "Grilled wings with lemon, thyme and garlic butter.",
        price: "R95",
        image: wings,
      },
    ],
  },
  {
    id: "wraps",
    label: "Wraps",
    items: [
      {
        name: "Grilled Chicken Wrap",
        description: "Chargrilled chicken, avocado, greens and garlic yoghurt.",
        price: "R98",
        image: wraps,
      },
      {
        name: "Steak & Rocket Wrap",
        description: "Sliced sirloin, rocket, parmesan and mustard mayo.",
        price: "R119",
        image: wraps,
      },
      {
        name: "Falafel Garden Wrap",
        description: "Crispy falafel, hummus, cucumber and pickled onion.",
        price: "R89",
        image: wraps,
      },
    ],
  },
  {
    id: "salads",
    label: "Salads",
    items: [
      {
        name: "Botanical Greens",
        description: "Baby leaves, avocado, feta, seeds and citrus dressing.",
        price: "R92",
        image: salads,
      },
      {
        name: "Warm Chicken Salad",
        description: "Grilled chicken, roast veg, olives and a herb vinaigrette.",
        price: "R115",
        image: salads,
      },
      {
        name: "Beetroot & Goat Cheese",
        description: "Roasted beets, whipped goat cheese and toasted walnuts.",
        price: "R105",
        image: salads,
      },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    items: [
      {
        name: "Malva Pudding",
        description: "Warm malva with vanilla custard, the way ouma made it.",
        price: "R68",
        image: desserts,
      },
      {
        name: "Dark Chocolate Fondant",
        description: "Molten centre, cream and cocoa dust.",
        price: "R85",
        image: desserts,
      },
      {
        name: "Peppermint Crisp Tart",
        description: "Layered caramel, cream and crushed peppermint.",
        price: "R72",
        image: desserts,
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    items: [
      {
        name: "Estate Wine Selection",
        description: "A rotating pour from South African boutique cellars.",
        price: "R65",
        image: drinks,
      },
      {
        name: "Olive Grove Spritz",
        description: "Rosemary, citrus and sparkling wine over ice.",
        price: "R89",
        image: drinks,
      },
      {
        name: "Craft Beer on Tap",
        description: "Local lager and ale, poured cold all day.",
        price: "R48",
        image: drinks,
      },
    ],
  },
];

export type BudgetDay = {
  day: string;
  dish: string;
  description: string;
};

/** Update these five entries each week. */
export const budgetDays: BudgetDay[] = [
  {
    day: "Monday",
    dish: "Granny's Macaroni & Cheese",
    description:
      "Creamy, homemade mac & cheese topped with rich tomato & onion gravy and crispy bacon, served with fresh cocktail buns.",
  },
  {
    day: "Tuesday",
    dish: "Creamy Chicken & Mushroom Pie",
    description:
      "Golden, flaky pastry filled with creamy chicken and mushrooms, served with fluffy mashed potatoes, peas and sweet corn.",
  },
  {
    day: "Wednesday",
    dish: "Braai Day",
    description:
      "Juicy, flame-grilled boerewors served with soft pap and a rich, homemade tomato & onion gravy.",
  },
  {
    day: "Thursday",
    dish: "Gammon",
    description:
      "Tender, juicy gammon slices served with fluffy rice, green beans and golden pumpkin fritters.",
  },
  {
    day: "Friday",
    dish: "Bazaar Curry & Rice",
    description:
      "A rich, flavour-packed curry served with fluffy rice and fresh, crunchy sambals for the perfect finish.",
  },
];

export const budgetPricing = [
  { label: "Daily", price: "R75", note: "One freshly cooked meal" },
  { label: "Weekly", price: "R350", note: "Monday to Friday, five meals" },
  { label: "Monthly", price: "R1300", note: "Best value for the whole month" },
];
