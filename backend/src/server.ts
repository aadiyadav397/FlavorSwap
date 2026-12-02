import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import axios from "axios";
import { searchFoodNutrition } from "./services/nutrition.service";
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("FlavorSwap Backend is running!");
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "FlavorSwap API is healthy!"
    });
});

const recipes = [
  {
    id: 1,
    name: "Butter Chicken",
    category: "North Indian",
    isVegetarian: false,
    cookingTime: 35,
    emoji: "🍛",
    ingredients: [
    "Chicken — 500g",
    "Butter — 2 tbsp",
    "Cream — 100ml",
    "Tomatoes — 3 medium",
    "Yogurt — ½ cup",
    "Spices — 2 tbsp"
    ]
  },
  {
    id: 2,
    name: "Paneer Butter Masala",
    category: "North Indian",
    isVegetarian: true,
    cookingTime: 30,
    emoji: "🥘",
    ingredients: [
    "Paneer — 250g",
    "Butter — 2 tbsp",
    "Cream — 100ml",
    "Tomatoes — 3 medium",
    "Cashews — 10 pieces",
    "Spices — 2 tbsp"
    ]
  },
  {
    id: 3,
    name: "Masala Dosa",
    category: "South Indian",
    isVegetarian: true,
    cookingTime: 25,
    emoji: "🥞",
    ingredients: [
    "Rice — 1 cup",
    "Urad Dal — ½ cup",
    "Potatoes — 2 medium",
    "Onion — 1 medium",
    "Oil — 2 tbsp",
    "Spices — 1 tbsp"
    ]
  },
  {
    id: 4,
    name: "Veg Biryani",
    category: "Rice & Grains",
    isVegetarian: true,
    cookingTime: 40,
    emoji: "🍚",
    ingredients: [
        "Basmati Rice — 1 cup",
        "Vegetables — 1 cup",
        "Oil — 2 tbsp",
        "Yogurt — ½ cup",
        "Spices — 2 tbsp"
    ]
  }
  ,
  {
    id: 5,
    name: "Chole",
    category: "North Indian",
    isVegetarian: true,
    cookingTime: 35,
    emoji: "🫘",
    ingredients: [
      "Chickpeas — 1 cup",
      "Onion — 2 medium",
      "Tomatoes — 2 medium",
      "Oil — 2 tbsp",
      "Spices — 2 tbsp"
    ]
  },
  {
    id: 6,
    name: "Rajma Masala",
    category: "North Indian",
    isVegetarian: true,
    cookingTime: 45,
    emoji: "🍲",
    ingredients: [
      "Kidney Beans — 1 cup",
      "Onion — 2 medium",
      "Tomatoes — 2 medium",
      "Oil — 2 tbsp",
      "Spices — 2 tbsp"
    ]
  },
  {
    id: 7,
    name: "Dal Tadka",
    category: "North Indian",
    isVegetarian: true,
    cookingTime: 30,
    emoji: "🥣",
    ingredients: [
      "Toor Dal — 1 cup",
      "Onion — 1 medium",
      "Tomato — 1 medium",
      "Ghee — 1 tbsp",
      "Spices — 1 tbsp"
    ]
  },
  {
    id: 8,
    name: "Aloo Gobi",
    category: "North Indian",
    isVegetarian: true,
    cookingTime: 30,
    emoji: "🥔",
    ingredients: [
      "Potatoes — 2 medium",
      "Cauliflower — 1 medium",
      "Onion — 1 medium",
      "Oil — 2 tbsp",
      "Spices — 1 tbsp"
    ]
  },
  {
    id: 9,
    name: "Palak Paneer",
    category: "North Indian",
    isVegetarian: true,
    cookingTime: 35,
    emoji: "🥬",
    ingredients: [
      "Paneer — 200g",
      "Spinach — 2 cups",
      "Onion — 1 medium",
      "Cream — 2 tbsp",
      "Oil — 1 tbsp"
    ]
  },
  {
    id: 10,
    name: "Chicken Tikka",
    category: "North Indian",
    isVegetarian: false,
    cookingTime: 40,
    emoji: "🍗",
    ingredients: [
      "Chicken — 500g",
      "Yogurt — ½ cup",
      "Lemon Juice — 2 tbsp",
      "Oil — 1 tbsp",
      "Spices — 2 tbsp"
    ]
  },
  {
    id: 11,
    name: "Idli Sambar",
    category: "South Indian",
    isVegetarian: true,
    cookingTime: 30,
    emoji: "🥟",
    ingredients: [
      "Idli Batter — 2 cups",
      "Toor Dal — ½ cup",
      "Vegetables — 1 cup",
      "Tamarind — 1 tbsp",
      "Oil — 1 tbsp"
    ]
  },
  {
    id: 12,
    name: "Uttapam",
    category: "South Indian",
    isVegetarian: true,
    cookingTime: 25,
    emoji: "🫓",
    ingredients: [
      "Dosa Batter — 2 cups",
      "Onion — 1 medium",
      "Tomato — 1 medium",
      "Capsicum — ½ cup",
      "Oil — 1 tbsp"
    ]
  },
  {
    id: 13,
    name: "Vegetable Pulao",
    category: "Rice & Grains",
    isVegetarian: true,
    cookingTime: 30,
    emoji: "🍚",
    ingredients: [
      "Basmati Rice — 1 cup",
      "Mixed Vegetables — 1 cup",
      "Oil — 1 tbsp",
      "Onion — 1 medium",
      "Spices — 1 tbsp"
    ]
  },
  {
    id: 14,
    name: "Poha",
    category: "Breakfast",
    isVegetarian: true,
    cookingTime: 20,
    emoji: "🍋",
    ingredients: [
      "Flattened Rice — 1 cup",
      "Onion — 1 medium",
      "Peanuts — 2 tbsp",
      "Oil — 1 tbsp",
      "Lemon Juice — 1 tbsp"
    ]
  },
  {
    id: 15,
    name: "Upma",
    category: "Breakfast",
    isVegetarian: true,
    cookingTime: 25,
    emoji: "🥣",
    ingredients: [
      "Semolina — 1 cup",
      "Onion — 1 medium",
      "Mixed Vegetables — ½ cup",
      "Oil — 1 tbsp",
      "Mustard Seeds — 1 tsp"
    ]
  },
  {
    id: 16,
    name: "Fish Curry",
    category: "Non-Vegetarian",
    isVegetarian: false,
    cookingTime: 40,
    emoji: "🐟",
    ingredients: [
      "Fish — 500g",
      "Tomatoes — 2 medium",
      "Onion — 1 medium",
      "Coconut Milk — ½ cup",
      "Oil — 1 tbsp",
      "Spices — 2 tbsp"
    ]
  }
];

app.get("/api/recipes", (req, res) => {
  const search = String(req.query.search || "").toLowerCase();

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search)
  );

  res.json({
    success: true,
    count: filteredRecipes.length,
    recipes: filteredRecipes
  });
});
const healthierSwaps: Record<number, object[]> = {
  1: [
    {
      original: "Butter",
      alternative: "Olive oil",
      reason: "Can reduce saturated fat when used in an appropriate quantity.",
      flavorNote: "Keeps the dish rich while slightly changing its flavour."
    },
    {
      original: "Heavy cream",
      alternative: "Plain low-fat Greek yogurt",
      reason: "Can reduce fat while adding protein.",
      flavorNote: "Keeps a creamy texture with a slightly tangy taste."
    }
  ],

  2: [
    {
      original: "Butter",
      alternative: "Olive oil",
      reason: "Can reduce saturated fat.",
      flavorNote: "Maintains richness with a slightly different flavour."
    },
    {
      original: "Heavy cream",
      alternative: "Plain low-fat Greek yogurt",
      reason: "Can reduce fat while adding protein.",
      flavorNote: "Adds creaminess and mild tanginess."
    }
  ],

  3: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce the dish's total fat and calories.",
      flavorNote: "The dosa can remain crisp when cooked carefully."
    }
  ],

  4: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "The spices still provide much of the biryani's flavour."
    }
  ],
  5: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "Chole spices continue to provide a rich flavour."
    }
  ],

  6: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "Rajma retains its familiar masala flavour."
    }
  ],

  7: [
    {
      original: "Ghee",
      alternative: "A smaller measured quantity of olive oil",
      reason: "Can reduce saturated fat.",
      flavorNote: "The dal's spices still provide its characteristic flavour."
    }
  ],

  8: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "Roasting the vegetables helps retain their flavour."
    }
  ],

  9: [
    {
      original: "Cream",
      alternative: "Plain low-fat Greek yogurt",
      reason: "Can reduce fat while adding protein.",
      flavorNote: "Adds creaminess with a slightly tangy taste."
    }
  ],

  10: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "Yogurt and spices help maintain the tikka's flavour."
    }
  ],

  11: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "Sambar spices continue to provide flavour."
    }
  ],

  12: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "Vegetable toppings add plenty of flavour."
    }
  ],

  13: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "Whole spices maintain the pulao's aroma."
    }
  ],

  14: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "Lemon and curry leaves help maintain flavour."
    }
  ],

  15: [
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "Mustard seeds and vegetables provide flavour."
    }
  ],

  16: [
    {
      original: "Coconut Milk",
      alternative: "A smaller measured quantity of light coconut milk",
      reason: "Can reduce the total fat content.",
      flavorNote: "Retains coconut flavour with a lighter consistency."
    },
    {
      original: "Oil",
      alternative: "A smaller measured quantity of oil",
      reason: "Using less oil can reduce total fat and calories.",
      flavorNote: "The spices continue to provide the curry's flavour."
    }
  ],
};

app.get("/api/recipes/:id/swaps", (req, res) => {
  const recipeId = Number(req.params.id);

  const recipe = recipes.find((item) => item.id === recipeId);

  if (!recipe) {
    return res.status(404).json({
      success: false,
      message: "Recipe not found"
    });
  }

  res.json({
    success: true,
    recipeName: recipe.name,
    swaps: healthierSwaps[recipeId] || []
  });
});
app.get("/api/nutrition/search", async (req, res) => {
  try {
    const query = String(req.query.query || "").trim();

    if (!query) {
      return res.status(400).json({
        success: false,
        message: "Please provide a food name."
      });
    }

    const results = await searchFoodNutrition(query);

    const excludedTerms = ["almond", "croissant", "fruit butter"];

    const foods = results.filter((food: any) => {
      const description = food.description.toLowerCase();

      const isExcluded = excludedTerms.some((term) =>
        description.includes(term)
      );

      const hasAllNutrients = Object.values(food.nutrients).every(
        (value) => value !== null
      );

      return (
        description.includes(query.toLowerCase()) &&
        !isExcluded &&
        hasAllNutrients
      );
    });

    res.json({
      success: true,
      count: foods.length,
      foods
    });
  } catch (error: any) {
    console.error("USDA API error:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });

    res.status(500).json({
      success: false,
      message: "Unable to fetch nutrition data from USDA."
    });
  }
});

    // const requiredNutrients = [1003, 1004, 1005, 1008, 1093];



app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});