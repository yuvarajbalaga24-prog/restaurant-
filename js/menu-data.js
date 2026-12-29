/* ==========================================================================
   AURELIA — Kitchen & Hearth
   Catalog Data for All Separate Category Pages
   ========================================================================== */

window.AURELIA_DATA = {
  brand: {
    name: 'Aurelia',
    tagline: 'Kitchen & Hearth',
    address: '214 Olive Terrace, Arts District',
    phone: '+1 (555) 239-8840',
    email: 'hello@aureliakitchen.com'
  },

  categories: [
    {
      slug: 'starters',
      href: 'starters.html',
      label: 'Starters',
      fullTitle: 'Starters & Small Plates',
      eyebrow: 'First Course',
      heroImage: 'images/cat-starters.jpg',
      description: 'Crisp seasonal produce, whipped cheeses, charred sourdough, and bright Mediterranean plates meant to open the table.',
      countLabel: '6 Dishes',
      featuredOnHome: true,
      wide: true
    },
    {
      slug: 'mains',
      href: 'mains.html',
      label: 'Mains',
      fullTitle: 'Wood-Fired Mains',
      eyebrow: 'Signature Plates',
      heroImage: 'images/cat-mains.jpg',
      description: 'Line-caught coastal seafood, pasture-raised cuts seared over oak embers, and hand-rolled heirloom pastas.',
      countLabel: '6 Dishes',
      featuredOnHome: true,
      wide: true
    },
    {
      slug: 'pizza',
      href: 'pizza.html',
      label: 'Pizza',
      fullTitle: 'Sourdough Pizzas',
      eyebrow: 'From the Brick Oven',
      heroImage: 'images/cat-pizza.jpg',
      description: '72-hour naturally fermented sourdough crusts blistered at 900°F with crushed San Marzano tomatoes and alpine cheeses.',
      countLabel: '6 Pies',
      featuredOnHome: true,
      wide: false
    },
    {
      slug: 'desserts',
      href: 'desserts.html',
      label: 'Desserts',
      fullTitle: 'Artisanal Desserts',
      eyebrow: 'Sweet Finale',
      heroImage: 'images/cat-desserts.jpg',
      description: 'Honey-roasted orchard fruits, small-batch gelato, dark couverture tarts, and espresso-soaked classics.',
      countLabel: '5 Creations',
      featuredOnHome: true,
      wide: false
    },
    {
      slug: 'drinks',
      href: 'drinks.html',
      label: 'Drinks',
      fullTitle: 'Craft Drinks & Cellar',
      eyebrow: 'Bar & Sommelier',
      heroImage: 'images/cat-drinks.jpg',
      description: 'Garden-botanical aperitifs, barrel-aged cocktails, zero-proof elixirs, and biodynamic Mediterranean pours.',
      countLabel: '6 Pours',
      featuredOnHome: true,
      wide: false
    }
  ],

  items: [
    /* -------------------- STARTERS -------------------- */
    {
      id: 'st-burrata',
      category: 'starters',
      name: 'Heirloom Burrata & Sourdough',
      price: 16,
      image: 'images/cat-starters.jpg',
      description: 'Creamy Pugliese burrata with blistered heirloom tomatoes, cold-pressed basil oil, flaky sea salt, and charred levain.',
      prepTime: '10 min',
      tags: ['Vegetarian', 'Chef Pick'],
      featured: true,
      allergens: 'Dairy, Gluten',
      pairing: 'Blood Orange Spritz or Vermentino'
    },
    {
      id: 'st-peach-salad',
      category: 'starters',
      name: 'Heirloom Caprese & Basil Pesto',
      price: 18,
      image: 'images/dish-salad.jpg',
      description: 'Vine-ripened heirloom tomato carpaccio topped with whole artisan burrata, house basil pesto, extra virgin olive oil, and sea salt.',
      prepTime: '10 min',
      tags: ['Gluten-Free', 'Vegetarian'],
      featured: true,
      allergens: 'Dairy, Tree Nuts',
      pairing: 'Sage & Cucumber Basil Martini'
    },
    {
      id: 'st-fig-tartine',
      category: 'starters',
      name: 'Whipped Ricotta & Fig Tartine',
      price: 15,
      image: 'images/cat-desserts.jpg',
      description: 'Wood-toasted sourdough layered with lemon-zest ricotta, roasted black mission figs, wildflower honey, and crushed pistachios.',
      prepTime: '8 min',
      tags: ['Vegetarian'],
      featured: false,
      allergens: 'Dairy, Gluten, Tree Nuts',
      pairing: 'Rosemary Honey Fizz (Zero-Proof)'
    },
    {
      id: 'st-mushroom-toast',
      category: 'starters',
      name: 'Wild Chanterelle Flatbread',
      price: 17,
      image: 'images/dish-pasta.jpg',
      description: 'Crisp semolina crisp crowned with wood-roasted chanterelles, thyme cream, aged pecorino shavings, and cracked tellicherry pepper.',
      prepTime: '14 min',
      tags: ['Vegetarian', 'Chef Pick'],
      featured: false,
      allergens: 'Dairy, Gluten',
      pairing: 'Pinot Noir, Willamette Valley'
    },
    {
      id: 'st-crudo',
      category: 'starters',
      name: 'Citrus Sea Bass Crudo',
      price: 21,
      image: 'images/cat-mains.jpg',
      description: 'Delicate slices of line-caught sea bass cured in blood orange, fennel pollen, olive oil pearls, and crispy capers.',
      prepTime: '10 min',
      tags: ['Gluten-Free', 'Dairy-Free'],
      featured: true,
      allergens: 'Fish',
      pairing: 'Dry Sicilian Grillo'
    },
    {
      id: 'st-steak-bites',
      category: 'starters',
      name: 'Ember-Seared Ribeye Skewers',
      price: 22,
      image: 'images/dish-steak.jpg',
      description: 'Char-kissed prime ribeye medallions brushed with smoked rosemary butter alongside blistered vine cherry tomatoes.',
      prepTime: '15 min',
      tags: ['Gluten-Free'],
      featured: false,
      allergens: 'Dairy',
      pairing: 'Chianti Classico Riserva'
    },

    /* -------------------- MAINS -------------------- */
    {
      id: 'mn-seabass',
      category: 'mains',
      name: 'Crispy-Skin Mediterranean Sea Bass',
      price: 36,
      image: 'images/cat-mains.jpg',
      description: 'Pan-seared wild sea bass over silky golden saffron fennel purée with charred baby leeks, blistered lemon, and herb oil.',
      prepTime: '22 min',
      tags: ['Gluten-Free', 'Chef Pick'],
      featured: true,
      allergens: 'Fish, Dairy',
      pairing: 'Chablis Premier Cru'
    },
    {
      id: 'mn-ribeye',
      category: 'mains',
      name: 'Dry-Aged Ribeye & Herb Butter',
      price: 48,
      image: 'images/dish-steak.jpg',
      description: '14oz 35-day dry-aged ribeye grilled over white oak embers, finished with roasted garlic rosemary butter and blistered tomatoes.',
      prepTime: '25 min',
      tags: ['Gluten-Free', 'Chef Pick'],
      featured: true,
      allergens: 'Dairy',
      pairing: 'Super Tuscan Red Blend'
    },
    {
      id: 'mn-tagliatelle',
      category: 'mains',
      name: 'Black Truffle Mushroom Tagliatelle',
      price: 31,
      image: 'images/dish-pasta.jpg',
      description: 'House-rolled egg tagliatelle tossed with seared golden chanterelles, shaved black truffle, aged pecorino, and garden thyme.',
      prepTime: '18 min',
      tags: ['Vegetarian', 'Chef Pick'],
      featured: true,
      allergens: 'Gluten, Egg, Dairy',
      pairing: 'Barolo DOCG'
    },
    {
      id: 'mn-harvest-bowl',
      category: 'mains',
      name: 'Roasted Tomato & Burrata Bowl',
      price: 26,
      image: 'images/dish-salad.jpg',
      description: 'Warm marinated heirloom tomatoes, creamy burrata, basil pesto oil, toasted pine nuts, and sea salt served with charred levain.',
      prepTime: '14 min',
      tags: ['Vegetarian', 'Gluten-Free'],
      featured: false,
      allergens: 'Dairy, Tree Nuts',
      pairing: 'Dry Provençal Rosé'
    },
    {
      id: 'mn-hearth-chicken',
      category: 'mains',
      name: 'Hearth-Roasted Half Chicken',
      price: 29,
      image: 'images/about-kitchen.jpg',
      description: 'Pasture-raised chicken brined overnight in citrus and herbs, flame-roasted for crackling skin with pan jus and charred lemon.',
      prepTime: '24 min',
      tags: ['Gluten-Free', 'Dairy-Free'],
      featured: false,
      allergens: 'None',
      pairing: 'Coastal Chardonnay'
    },
    {
      id: 'mn-tomato-gnocchi',
      category: 'mains',
      name: 'Smoked Tomato & Burrata Gnocchi',
      price: 28,
      image: 'images/cat-starters.jpg',
      description: 'Pillow-soft potato gnocchi folded into slow-roasted heirloom tomato ragù, fresh basil oil, and torn Pugliese burrata.',
      prepTime: '17 min',
      tags: ['Vegetarian'],
      featured: false,
      allergens: 'Gluten, Egg, Dairy',
      pairing: 'Nero d’Avola'
    },

    /* -------------------- WOOD-FIRED PIZZA -------------------- */
    {
      id: 'pz-margherita',
      category: 'pizza',
      name: 'Classic Margherita DOP',
      price: 21,
      image: 'images/cat-pizza.jpg',
      description: 'Blistered 72-hour sourdough crust, crushed San Marzano tomatoes, fior di latte mozzarella, sweet basil, and extra virgin olive oil.',
      prepTime: '12 min',
      tags: ['Vegetarian', 'Chef Pick'],
      featured: true,
      allergens: 'Gluten, Dairy',
      pairing: 'Blood Orange Spritz'
    },
    {
      id: 'pz-truffle-shroom',
      category: 'pizza',
      name: 'Wild Mushroom & Black Truffle',
      price: 26,
      image: 'images/dish-pasta.jpg',
      description: 'White pie with roasted chanterelles, taleggio cream, shaved black truffle, crisp thyme, and lemon zest.',
      prepTime: '14 min',
      tags: ['Vegetarian', 'Chef Pick'],
      featured: true,
      allergens: 'Gluten, Dairy',
      pairing: 'Pinot Noir or Amaro Soda'
    },
    {
      id: 'pz-prosciutto-peach',
      category: 'pizza',
      name: 'Prosciutto, Fig & Arugula',
      price: 25,
      image: 'images/dish-salad.jpg',
      description: 'Mozzarella base topped post-oven with 18-month prosciutto, charred peach ribbons, peppery arugula, and aged balsamic.',
      prepTime: '13 min',
      tags: ['Chef Pick'],
      featured: false,
      allergens: 'Gluten, Dairy',
      pairing: 'Lambrusco Secco'
    },
    {
      id: 'pz-burrata-heirloom',
      category: 'pizza',
      name: 'Heirloom Tomato & Burrata',
      price: 24,
      image: 'images/cat-starters.jpg',
      description: 'San Marzano base crowned with whole torn burrata after baking, sweet blistered tomatoes, basil oil, and flaky sea salt.',
      prepTime: '12 min',
      tags: ['Vegetarian'],
      featured: false,
      allergens: 'Gluten, Dairy',
      pairing: 'Vermentino'
    },
    {
      id: 'pz-spicy-ember',
      category: 'pizza',
      name: 'Charred Garlic & Smoked Pepper',
      price: 23,
      image: 'images/dish-steak.jpg',
      description: 'Slow-roasted garlic confit, Calabrian chili honey, blistered cherry tomatoes, smoked scamorza, and toasted oregano.',
      prepTime: '13 min',
      tags: ['Spicy'],
      featured: false,
      allergens: 'Gluten, Dairy',
      pairing: 'Crisp Italian Pilsner'
    },
    {
      id: 'pz-herb-garden',
      category: 'pizza',
      name: 'Mediterranean Herb Bianco',
      price: 22,
      image: 'images/cat-mains.jpg',
      description: 'Lemon ricotta, shaved fennel, saffron oil drizzle, charred baby leeks, flaky Maldon salt, and garden microgreens.',
      prepTime: '12 min',
      tags: ['Vegetarian'],
      featured: false,
      allergens: 'Gluten, Dairy',
      pairing: 'Cucumber Basil Martini'
    },

    /* -------------------- DESSERTS -------------------- */
    {
      id: 'ds-fig-tart',
      category: 'desserts',
      name: 'Honey Fig Tart & Pistachio Gelato',
      price: 14,
      image: 'images/cat-desserts.jpg',
      description: 'Caramelized orchard figs over flaky butter puff pastry with a quenelle of house-churned pistachio gelato and wildflower honey.',
      prepTime: '8 min',
      tags: ['Vegetarian', 'Chef Pick'],
      featured: true,
      allergens: 'Gluten, Dairy, Tree Nuts',
      pairing: 'Vin Santo Dessert Wine'
    },
    {
      id: 'ds-peach-galette',
      category: 'desserts',
      name: 'Honey Citrus Fig Plate',
      price: 13,
      image: 'images/cat-desserts.jpg',
      description: 'Warm roasted mission figs dressed with wildflower honey, orange zest, crushed pistachios, and cool mascarpone cream.',
      prepTime: '8 min',
      tags: ['Gluten-Free', 'Vegetarian'],
      featured: false,
      allergens: 'Dairy, Tree Nuts',
      pairing: 'Moscato d’Asti'
    },
    {
      id: 'ds-tiramisu-espresso',
      category: 'desserts',
      name: 'Smoked Espresso Mascarpone',
      price: 14,
      image: 'images/about-kitchen.jpg',
      description: 'Silky whipped mascarpone layered with house espresso-soaked savoiardi, dark cocoa dust, and toasted hazelnut praline.',
      prepTime: '6 min',
      tags: ['Vegetarian', 'Chef Pick'],
      featured: true,
      allergens: 'Gluten, Egg, Dairy, Tree Nuts',
      pairing: 'Amaro Montenegro'
    },
    {
      id: 'ds-pistachio-affogato',
      category: 'desserts',
      name: 'Sicilian Pistachio Affogato',
      price: 11,
      image: 'images/cat-drinks.jpg',
      description: 'Double scoop of roasted pistachio gelato drowned tableside with hot single-origin espresso and orange peel twist.',
      prepTime: '5 min',
      tags: ['Gluten-Free', 'Vegetarian'],
      featured: false,
      allergens: 'Dairy, Tree Nuts',
      pairing: 'Biscotti on the side'
    },
    {
      id: 'ds-olive-cake',
      category: 'desserts',
      name: 'Warm Olive Oil & Honey Cake',
      price: 12,
      image: 'images/cat-starters.jpg',
      description: 'Tender citrus olive oil sponge brushed with thyme syrup, topped with lightly whipped crème fraîche and flaky salt.',
      prepTime: '6 min',
      tags: ['Vegetarian'],
      featured: false,
      allergens: 'Gluten, Egg, Dairy',
      pairing: 'Chamomile Bergamot Tea'
    },

    /* -------------------- DRINKS -------------------- */
    {
      id: 'dr-blood-orange',
      category: 'drinks',
      name: 'Charred Rosemary Blood Orange Spritz',
      price: 15,
      image: 'images/cat-drinks.jpg',
      description: 'Fresh Sicilian blood orange, dry prosecco, botanical bitter aperitivo, clear block ice, and smoked garden rosemary.',
      prepTime: '4 min',
      tags: ['Signature', 'Chef Pick'],
      featured: true,
      allergens: 'Sulfites',
      pairing: 'Heirloom Burrata & Margherita'
    },
    {
      id: 'dr-cucumber-martini',
      category: 'drinks',
      name: 'Sage & Cucumber Basil Martini',
      price: 16,
      image: 'images/cat-drinks.jpg',
      description: 'Small-batch dry gin shaken crisp with pressed English cucumber, sweet garden basil, sage leaf, and dry vermouth.',
      prepTime: '4 min',
      tags: ['Signature'],
      featured: true,
      allergens: 'None',
      pairing: 'Citrus Sea Bass Crudo'
    },
    {
      id: 'dr-zero-fizz',
      category: 'drinks',
      name: 'Rosemary Honey Citrus Fizz',
      price: 10,
      image: 'images/cat-drinks.jpg',
      description: 'Zero-proof botanical infusion of charred grapefruit, wildflower honey syrup, rosemary distillate, and sparkling mineral water.',
      prepTime: '3 min',
      tags: ['Zero-Proof', 'Chef Pick'],
      featured: true,
      allergens: 'None',
      pairing: 'Pairs with every course'
    },
    {
      id: 'dr-saffron-sour',
      category: 'drinks',
      name: 'Saffron & Fig Bourbon Sour',
      price: 17,
      image: 'images/about-kitchen.jpg',
      description: 'Kentucky rye bourbon layered with black fig reduction, golden saffron bitters, fresh lemon, and velvety aquafaba foam.',
      prepTime: '5 min',
      tags: ['Signature'],
      featured: false,
      allergens: 'None',
      pairing: 'Dry-Aged Ribeye'
    },
    {
      id: 'dr-coastal-vermentino',
      category: 'drinks',
      name: 'Sardinian Vermentino (Glass)',
      price: 14,
      image: 'images/cat-mains.jpg',
      description: 'Bright saline minerality, white peach, and crushed herbs from small biodynamic hillside vineyards overlooking the sea.',
      prepTime: '2 min',
      tags: ['Wine'],
      featured: false,
      allergens: 'Sulfites',
      pairing: 'Crispy-Skin Sea Bass'
    },
    {
      id: 'dr-garden-tonic',
      category: 'drinks',
      name: 'Mediterranean Yuzu & Olive Tonic',
      price: 11,
      image: 'images/cat-desserts.jpg',
      description: 'Bright aromatic zero-proof refresher combining pressed yuzu, coastal olive leaf tea, cracked cardamom, and craft tonic.',
      prepTime: '3 min',
      tags: ['Zero-Proof'],
      featured: false,
      allergens: 'None',
      pairing: 'Wood-Fired Flatbreads'
    }
  ],

  testimonials: [
    {
      quote: 'Every plate felt unhurried and deeply thoughtful. The burrata and wood-fired margherita alone are worth the evening.',
      author: 'Camille Laurent',
      role: 'Food Critic, The Table Edit'
    },
    {
      quote: 'Warm lighting, attentive service, and a honey fig tart that I am still thinking about weeks later. Truly a neighborhood gem.',
      author: 'Daniel Okoro',
      role: 'Guest · Friday Dinner'
    },
    {
      quote: 'Having each course crafted with such precision — from the rosemary spritz to the saffron sea bass — made our anniversary unforgettable.',
      author: 'Priya & Arjun Nair',
      role: 'Private Dining Guests'
    }
  ]
};
