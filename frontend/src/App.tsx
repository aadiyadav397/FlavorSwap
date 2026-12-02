
import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import ScrollReveal from "./components/ScrollReveal";
import "./App.css";
import FallingLeaves from "./FallingLeaves";

interface Dish {
  id: number;
  name: string;
  category: string;
  isVegetarian: boolean;
  cookingTime: number;
  emoji: string;
  ingredients: string[];
}
interface IngredientSwap {
  original: string;
  alternative: string;
  reason: string;
  flavorNote: string;
}

interface SwapResponse {
  success: boolean;
  recipeName: string;
  swaps: IngredientSwap[];
}
const steps = [
  { number: "01", title: "Choose your dish", description: "Search for a favourite recipe or pick one from our collection.", icon: "🍽️" },
  { number: "02", title: "Discover smarter swaps", description: "Find ingredient alternatives designed to preserve the dish's flavour.", icon: "🔄" },
  { number: "03", title: "Compare the nutrition", description: "See the difference between your original recipe and its healthier version.", icon: "📊" },
];
const demoNutrition = [
  { name: "Calories", unit: "kcal", before: 650, after: 420, lowerIsBetter: true },
  { name: "Protein", unit: "g", before: 32, after: 35, lowerIsBetter: false },
  { name: "Carbohydrates", unit: "g", before: 28, after: 22, lowerIsBetter: true },
  { name: "Total Fat", unit: "g", before: 42, after: 19, lowerIsBetter: true },
  { name: "Sodium", unit: "mg", before: 820, after: 510, lowerIsBetter: true },
];

function App() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [swaps, setSwaps] = useState<IngredientSwap[]>([]);
  const [swapLoading, setSwapLoading] = useState(false);
  const [swapError, setSwapError] = useState("");
  const [showNutrition, setShowNutrition] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("flavorswap-theme") === "dark";
});
useEffect(() => {
  document.documentElement.setAttribute(
    "data-theme",
    darkMode ? "dark" : "light"
  );

  localStorage.setItem(
    "flavorswap-theme",
    darkMode ? "dark" : "light"
  );
}, [darkMode]);
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:5000/api/recipes?search=${encodeURIComponent(search)}`
        );

        if (!response.ok) {
          throw new Error("Could not fetch recipes");
        }

        const data = await response.json();
        setDishes(data.recipes);
      } catch {
        setError("Unable to load recipes. Please check your backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [search]);

  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) =>
      activeFilter === "All" || dish.isVegetarian
    );
  }, [dishes, activeFilter]);

  const fetchSwaps = async () => {
  if (!selectedDish) return;

  try {
    setSwapLoading(true);
    setSwapError("");
    setSwaps([]);

    const response = await fetch(
      `http://localhost:5000/api/recipes/${selectedDish.id}/swaps`
    );

    if (!response.ok) {
      throw new Error("Could not fetch healthier swaps");
    }

    const data: SwapResponse = await response.json();
    setSwaps(data.swaps);
  } catch {
    setSwapError("Unable to load healthier swaps. Please try again.");
  } finally {
    setSwapLoading(false);
  }
  };
  const scrollToDishes = () => {
    document.getElementById("dishes")?.scrollIntoView({ behavior: "smooth" });
  };


  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">✳</span>
          flavor<span>swap</span>
        </a>

        <div className="nav-links">
          <FallingLeaves />
          <a href="#how-it-works">How it works</a>
          <a href="#dishes">Explore dishes</a>
          <a href="#why-flavorswap">Our approach</a>
        </div>

        
<div className="nav-actions">
  <button
    className="theme-toggle"
    onClick={() => setDarkMode(!darkMode)}
    aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
    title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
  >
    {darkMode ? "☀️" : "🌙"}
  </button>

  <button className="nav-cta" onClick={scrollToDishes}>
    Find your recipe <span>↗</span>
  </button>
</div>

      </nav>

      <section className="hero" id="home">
        <ScrollReveal className="hero-content">
          <div className="eyebrow"><span className="eyebrow-dot" /> A smarter way to eat well</div>

          <h1>
            Same cravings.<br />
            <span>Smarter ingredients.</span>
          </h1>

          <p className="hero-description">
            Your favourite food, reimagined. Discover healthier ingredient
            swaps that keep the flavour you love and make every bite count.
          </p>

          <div className="hero-search">
            <span className="search-icon">⌕</span>
            <input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (e.target.value) setActiveFilter("All");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") scrollToDishes();
              }}
              placeholder="What are you craving today?"
              aria-label="Search for a dish"
            />
            <button onClick={scrollToDishes}>Explore <span>→</span></button>
          </div>

          <div className="hero-note">
            <span>✦</span> Eat better without giving up what you love.
          </div>
        </ScrollReveal>

        <ScrollReveal className="hero-visual" delay={0.2}>
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="hero-food">🍲</div>
          <div className="floating-card swap-card">
            <span className="mini-icon">↗</span>
            <div><strong>Smarter swaps</strong><small>Made for your favourites</small></div>
          </div>
          <div className="floating-card nutrition-card">
            <span className="nutrition-icon">✳</span>
            <div><strong>Nutrition matters</strong><small>Know what goes in</small></div>
          </div>
          <span className="visual-spark spark-one">✳</span>
          <span className="visual-spark spark-two">✦</span>
          <div className="visual-caption">GOOD FOOD, THOUGHTFULLY MADE.</div>
        </ScrollReveal>
        <div className="hero-bottom-label">FLAVOUR FIRST. ALWAYS.</div>
      </section>

      <section className="trust-strip">
        <span>MADE FOR EVERYDAY EATING</span>
        <i />
        <span>BUILT AROUND FLAVOUR</span>
        <i />
        <span>INSPIRED BY REAL RECIPES</span>
      </section>

      
<section className="dishes-section section-pad" id="dishes">
  <ScrollReveal className="section-heading">
    <div>
      <div className="eyebrow">YOUR NEXT FAVOURITE</div>
      <h2>What are you <span>craving?</span></h2>
      <p>Start with a dish you already love. We'll help you rethink what's in it.</p>
    </div>
    <span className="dish-count">01 / EXPLORE</span>
  </ScrollReveal>

  <div className="filter-row">
    {["All", "Vegetarian"].map((filter) => (
      <button
        key={filter}
        className={`filter-chip ${activeFilter === filter ? "active" : ""}`}
        onClick={() => setActiveFilter(filter)}
      >
        {filter}
      </button>
    ))}
  </div>

  {loading ? (
    <p className="demo-note">Loading recipes...</p>
  ) : error ? (
    <p className="demo-note">{error}</p>
  ) : (
    <div className="dish-grid">
      {filteredDishes.map((dish) => (
        <motion.button
    className="dish-card"
    key={dish.id}
    onClick={() => setSelectedDish(dish)}
    initial={{ opacity: 0, y: 35 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    whileHover={{ y: -8, scale: 1.02 }}
    transition={{ duration: 0.4 }}
>
          <div className="dish-art">
            <span className="dish-emoji">{dish.emoji}</span>
            <span className="dish-tag">
              {dish.isVegetarian ? "Vegetarian" : "Non-vegetarian"}
            </span>
            <span className="dish-arrow">↗</span>
          </div>

          <div className="dish-info">
            <div>
              <h3>{dish.name}</h3>
              <p>{dish.category}</p>
            </div>
            <span className="dish-time">◷ {dish.cookingTime} min</span>
          </div>
        </motion.button>
      ))}

      {filteredDishes.length === 0 && (
        <div className="empty-state">
          <span>🍽️</span>
          <h3>No dishes found just yet.</h3>
          <p>Try another search or choose a different filter.</p>
          <button onClick={() => {
            setSearch("");
            setActiveFilter("All");
          }}>
            Clear search
          </button>
        </div>
      )}
    </div>
  )}
  {selectedDish && (
  <div className="recipe-details">
    <button
      className="back-button"
      onClick={() => setSelectedDish(null)}
    >
      ← Back to recipes
    </button>

    <div className="recipe-details-header">
      <span className="recipe-details-emoji">
        {selectedDish.emoji}
      </span>

      <div>
        <p>{selectedDish.category}</p>
        <h2>{selectedDish.name}</h2>
        <span>{selectedDish.cookingTime} minutes</span>
      </div>
    </div>

    <div className="ingredients-section">
      <h3>Ingredients you'll need</h3>

      <ul>
        {selectedDish.ingredients.map((ingredient, index) => (
          <li key={index}>{ingredient}</li>
        ))}
      </ul>
    </div>

    <button
    className="swap-button"
    onClick={fetchSwaps}
    disabled={swapLoading}
  >
    {swapLoading ? "Finding swaps..." : "Find Healthier Swaps →"}
</button>
<button
  className="nutrition-button"
  onClick={() => setShowNutrition(!showNutrition)}
>
  {showNutrition
    ? "Hide Nutrition Comparison ↑"
    : "Compare Nutrition Before & After →"}
</button>
{swapError && (
  <p className="swap-error">{swapError}</p>
)}

{swaps.length > 0 && (
  <div className="swaps-results">
    <h3>Healthier alternatives</h3>

    {swaps.map((swap, index) => (
      <div className="swap-card" key={index}>
        <div className="swap-comparison">
          <div>
            <span>ORIGINAL</span>
            <h4>{swap.original}</h4>
          </div>

          <span className="swap-arrow">→</span>

          <div>
            <span>ALTERNATIVE</span>
            <h4>{swap.alternative}</h4>
          </div>
        </div>

        <p><strong>Why swap?</strong> {swap.reason}</p>
        <p><strong>Flavour note:</strong> {swap.flavorNote}</p>
      </div>
    ))}

{showNutrition && (
  <div className="nutrition-comparison">
    <div className="nutrition-heading">
      <div className="eyebrow">THE DIFFERENCE YOU CAN TASTE</div>
      <h2>Better nutrition, <span>same love.</span></h2>
      <p>
        See how smarter ingredient choices can change
        the nutritional profile of your favourite dish.
      </p>
    </div>

    <div className="nutrition-legend">
      <span><i className="before-dot" /> Original recipe</span>
      <span><i className="after-dot" /> Healthier recipe</span>
    </div>

    <div className="nutrition-grid">
      {demoNutrition.map((item) => {
        const improvement = item.lowerIsBetter
          ? ((item.before - item.after) / item.before) * 100
          : ((item.after - item.before) / item.before) * 100;

        const maxValue = Math.max(item.before, item.after);

        return (
          <div className="nutrition-item" key={item.name}>
            <div className="nutrition-item-top">
              <div>
                <h3>{item.name}</h3>
                <span className="nutrition-unit">
                  Per serving · {item.unit}
                </span>
              </div>

              <span className="improvement-badge">
  {item.lowerIsBetter ? "↓ " : "↑ "}
  {Math.abs(Math.round(improvement))}%
</span>
            </div>

            <div className="nutrition-values">
              <div>
                <span>Before</span>
                <strong>{item.before}</strong>
              </div>

              <div>
                <span>After</span>
                <strong>{item.after}</strong>
              </div>
            </div>

            <div className="nutrition-bars">
              <div className="nutrition-bar-track">
                <motion.div
                  className="nutrition-bar before-bar"
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${(item.before / maxValue) * 100}%`
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9 }}
                />
              </div>

              <div className="nutrition-bar-track">
                <motion.div
                  className="nutrition-bar after-bar"
                  initial={{ width: 0 }}
                  whileInView={{
                    width: `${(item.after / maxValue) * 100}%`
                  }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.15 }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>

    <div className="nutrition-summary">
      <div className="summary-icon">✳</div>
      <div>
        <h3>A lighter take on your favourite.</h3>
        <p>
          This demo shows 35% fewer calories and
          55% less total fat per serving.
        </p>
      </div>
    </div>
  </div>
)}

  </div>
)}
  </div>
)}
</section>


      <section className="how-section section-pad" id="how-it-works">
        <ScrollReveal className="how-intro">
          <div className="eyebrow">GOOD FOOD, MADE A LITTLE BETTER</div>
          <h2>Love the dish.<br /><span>Rethink the ingredients.</span></h2>
          <p>Healthy eating shouldn't mean saying goodbye to the food you grew up loving. FlavorSwap helps you explore thoughtful alternatives while keeping taste at the centre.</p>
        </ScrollReveal>
        <div className="steps-list">
          {steps.map((step) => (
            <motion.div
    className="step"
    key={step.number}
    initial={{ opacity: 0, x: 40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: Number(step.number) * 0.08 }}
>
              <span className="step-number">{step.number}</span>
              <span className="step-icon">{step.icon}</span>
              <div className="step-copy"><h3>{step.title}</h3><p>{step.description}</p></div>
              <span className="step-plus">↗</span>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="approach-section section-pad" id="why-flavorswap">
        <ScrollReveal className="approach-copy">
          <div className="eyebrow">THE FLAVORSWAP PROMISE</div>
          <h2>Healthy choices.<br /><span>Full-on flavour.</span></h2>
          <p>We look beyond ingredients alone. The goal is to consider flavour, the role each ingredient plays, and nutritional value — so a smarter swap still makes sense in your recipe.</p>
          <button className="light-button" onClick={scrollToDishes}>Explore your options <span>→</span></button>
        </ScrollReveal>
        <ScrollReveal className="approach-stamp" delay={0.2}>
          <div className="stamp-circle">
            <span>✳</span>
            <strong>FLAVOUR<br />COMES FIRST</strong>
            <small>THE FLAVORSWAP WAY</small>
          </div>
        </ScrollReveal>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home"><span className="brand-icon">✳</span> flavor<span>swap</span></a>
        <p>Eat well. Keep the flavour.</p>
        <span>© 2026 FlavorSwap. Made with a little extra thought.</span>
      </footer>
    </main>
  );
}

export default App;
