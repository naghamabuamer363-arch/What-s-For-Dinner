var mealTitle = document.getElementById("mealTitle");
var mealDescription = document.getElementById("mealDescription");
var mealImage = document.getElementById("mealImage");
var prepTime = document.getElementById("prepTime");
var cookTime = document.getElementById("cookTime");
var difficulty = document.getElementById("difficulty");
var category = document.getElementById("category");
var ingredientsBox = document.getElementById("ingredientsBox");
var instructionsBox = document.getElementById("instructionsBox");
var nutritionBox = document.getElementById("nutritionBox");
var tipsBox = document.getElementById("tipsBox");
var calories = document.getElementById("calories");
var protein = document.getElementById("protein");
var carbs = document.getElementById("carbs");
var fat = document.getElementById("fat");
var fiber = document.getElementById("fiber");
var sodium = document.getElementById("sodium");
var mealRating = document.getElementById("mealRating");
var servings = document.getElementById("servings");

var meals = [

  {
    title: "Vegetable Curry",

    description: "Hearty vegetarian curry with coconut milk",

    image :"imges/Vegetable-Curry.jpg",

    rating: 4.5,

    prepTime: "20 min",

    cookTime: "30 min",

    servings: "4 people",

    difficulty: "Easy",

    category: "Asian",

    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 large onion, diced",
      "3 cloves garlic, minced",
      "2 tbsp curry powder",
      "200ml coconut milk",
      "2 tbsp olive oil"
    ],

    calories: "530 kcal",
    protein: "24g",
    carbs: "38g",
    fat: "18g",
    fiber: "10g",
    sodium: "620mg",
    instructions: [
      "Heat olive oil in a large pan over medium heat.",
      "Add onion and garlic, cook until soft.",
      "Add ground lamb and cook until browned.",
      "Stir in curry powder and tomatoes.",
      "Add eggplants and cook for 10 minutes.",
      "Pour coconut milk and simmer gently.",
      "Cook until vegetables are tender.",
      "Serve hot with rice or naan bread."
    ],
    tips: [
      "Use fresh vegetables for better flavor",
      "Add extra coconut milk for creamier texture",
      "Serve hot with rice or naan bread",
      "Store leftovers in refrigerator for 2 days"
    ]
  },

  {
    title: "Cheese Burger",

    description: "Juicy beef burger with melted cheese",

    image:"imges/Cheese-Burger.jpg",

    rating: 4.8,

    prepTime: "15 min",

    cookTime: "20 min",

    servings: "2 people",

    difficulty: "Medium",

    category: "American",

    ingredients: [
      "Burger buns",
      "Beef patties (500g ground beef)",
      "Cheddar cheese slices",
      "Lettuce leaves",
      "Tomato slices",
      "Onion rings",
      "Pickles",
      "Ketchup and mustard sauce"
    ],

    calories: "590 kcal",
    protein: "36g",
    carbs: "32g",
    fat: "32g",
    fiber: "8g",
    sodium: "820mg",
    instructions: [
      "Season the beef patties with salt and pepper.",
      "Cook patties on a hot grill for 4 minutes each side.",
      "Add cheddar cheese until melted.",
      "Toast burger buns lightly.",
      "Layer lettuce, tomato, and onion on buns.",
      "Place cooked burger patty on top.",
      "Add ketchup and mustard sauce.",
      "Serve with fries and pickles."
    ],
    tips: [
      "Use fresh vegetables for better flavor",
      "Add extra coconut milk for creamier texture",
      "Serve hot with rice or naan bread",
      "Store leftovers in refrigerator for 2 days"
    ]

  },

  {
    title: "Italian Pasta",

    description: "Creamy pasta with parmesan cheese",

    image:"imges/Italian-Pasta.jpg",
    
    rating: 4.7,

    prepTime: "10 min",

    cookTime: "25 min",

    servings: "3 people",

    difficulty: "Easy",

    category: "Italian",

    ingredients: [
      "250g pasta (spaghetti or fettuccine)",
      "2 tbsp olive oil",
      "3 cloves garlic, minced",
      "200ml cooking cream",
      "100g parmesan cheese, grated",
      "1 tbsp butter",
      "Fresh parsley, chopped",
      "Salt and black pepper to taste"
    ],
    calories: "580 kcal",
    protein: "20g",
    carbs: "48g",
    fat: "22g",
    fiber: "6g",
    sodium: "540mg",

    instructions: [
      "Boil pasta in salted water until al dente.",
      "Heat olive oil and butter in a pan.",
      "Cook garlic until fragrant.",
      "Add cooking cream and stir well.",
      "Mix in parmesan cheese gradually.",
      "Season with salt and black pepper.",
      "Add cooked pasta to the sauce.",
      "Garnish with parsley and serve hot."
    ],
    tips: [
      "Use fresh vegetables for better flavor",
      "Add extra coconut milk for creamier texture",
      "Serve hot with rice or naan bread",
      "Store leftovers in refrigerator for 2 days"
    ]


  },
  {
  title: "Margherita Pizza",

  description: "Classic Italian pizza with fresh basil, mozzarella, and tomato sauce",

  image: "imges/Margherita-Pizza.png",

  rating: 4.7,

  prepTime: "20 min",

  cookTime: "15 min",

  servings: "2-3 people",

  difficulty: "Easy",

  category: "Italian",

  ingredients: [
    "Pizza dough",
    "Tomato sauce",
    "Mozzarella cheese",
    "Fresh basil leaves",
    "Olive oil",
    "Salt",
    "Black pepper"
  ],

  calories: "280 kcal",
  protein: "12g",
  carbs: "35g",
  fat: "10g",
  fiber: "3g",
  sodium: "450mg",

  instructions: [
    "Preheat oven to 220°C.",
    "Roll out pizza dough on a floured surface.",
    "Spread tomato sauce evenly over the base.",
    "Add mozzarella cheese on top.",
    "Bake for 12–15 minutes until golden.",
    "Add fresh basil after baking.",
    "Drizzle olive oil and serve hot."
  ],

  tips: [
    "Use fresh mozzarella for better taste",
    "Don’t overload toppings to keep it crispy",
    "Bake on high heat for best crust",
    "Let dough rest before rolling"
  ]
},


];




function displayMeal(meal) {

  mealTitle.innerHTML = meal.title;
  mealDescription.innerHTML = meal.description;
  mealImage.src = meal.image;
  mealRating.innerHTML = meal.rating;
  prepTime.innerHTML = meal.prepTime;
  cookTime.innerHTML = meal.cookTime;
  servings.innerHTML = meal.servings;
  difficulty.innerHTML = meal.difficulty;
  category.innerHTML = meal.category;
  calories.innerHTML = meal.calories;
  protein.innerHTML = meal.protein;
  carbs.innerHTML = meal.carbs;
  fat.innerHTML = meal.fat;
  fiber.innerHTML = meal.fiber;
  sodium.innerHTML = meal.sodium;



  // ingredients
  var html = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    html += `
      <div class="ingredient-item">
      <div class="ingredient-number">${i + 1}</div>
      <div>${meal.ingredients[i]}</div>
     </div>`;
  }
  ingredientsBox.innerHTML = html;

  // instruction
  var instructionHTML = "";
  for (var i = 0; i < meal.instructions.length; i++) {

    instructionHTML += `
  <div class="instruction-item">
    <div class="instruction-number rounded-2">${i + 1}</div>
    <div>${meal.instructions[i]}</div>
  </div>
`;
  }
  instructionsBox.innerHTML = instructionHTML;

  //Tips
  var tipsHmlt ="";
  for(var i = 0 ; i < meal.tips.length ; i++){
    tipsHmlt +=`

    <div class="tips-item">
      <div class="tips-icon">
        <i class="fa-solid fa-check"></i>
      </div>
      <div>
        ${meal.tips[i]}
      </div>
    </div>
  `;
  }
  tipsBox.innerHTML = tipsHmlt;
}




function randomMeal() {

  var randomIndex =
    Math.floor(Math.random() * meals.length);

  var selectedMeal =
    meals[randomIndex];

  displayMeal(selectedMeal);

}
document.getElementById("randomBtn").onclick = randomMeal;
randomMeal();