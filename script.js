const STORAGE_KEY = 'recipeBoxRecipes';

// Returns 4 sample recipes for the user's first visit.
function getSampleRecipes() {
  return [
    {
      id: 1,
      title: 'Fluffy Banana Pancakes',
      category: 'Breakfast',
      cookingTime: 15,
      ingredients: '1 ripe banana, 2 eggs, 1/2 cup oats, pinch of cinnamon',
      steps: '1. Mash banana and whisk with eggs and oats. 2. Cook on a pan for 2 minutes each side.',
      isFavourite: false
    },
    {
      id: 2,
      title: 'Garlic Butter Chicken Rice',
      category: 'Lunch',
      cookingTime: 25,
      ingredients: '200g chicken breast, 1 cup cooked rice, 2 tbsp butter, 3 cloves garlic, soy sauce',
      steps: '1. Melt butter and fry garlic. 2. Cook diced chicken. 3. Toss with rice and soy sauce.',
      isFavourite: false
    },
    {
      id: 3,
      title: 'Crispy Cinnamon Apple Slices',
      category: 'Snacks',
      cookingTime: 10,
      ingredients: '1 apple, 1 tsp cinnamon, 1 tbsp honey',
      steps: '1. Slice the apple thinly. 2. Drizzle with honey and sprinkle cinnamon.',
      isFavourite: false
    },
    {
      id: 4,
      title: 'Iced Honey Lemon Tea',
      category: 'Drinks',
      cookingTime: 5,
      ingredients: '1 tea bag, 1 cup hot water, 1 tbsp honey, 1/2 lemon, ice cubes',
      steps: '1. Steep tea in hot water. 2. Stir in honey and lemon juice. 3. Pour over ice.',
      isFavourite: false
    }
  ];
}

// Loads saved recipes from localStorage, or loads sample recipes on first visit.
function loadRecipes() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData === null) {
    const sampleRecipes = getSampleRecipes();
    saveRecipes(sampleRecipes);
    return sampleRecipes;
  }
  return JSON.parse(savedData);
}

// Saves the recipes array to localStorage.
function saveRecipes(recipes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

// Shows a success or error message on the page.
function showMessage(text, isError) {
  const messageElement = document.getElementById('formMessage');
  messageElement.textContent = text;
  messageElement.className = isError ? 'message error' : 'message success';
}

// Checks that all 5 recipe fields are filled and cooking time is a positive number.
function validateRecipeInput(title, category, cookingTimeText, ingredients, steps) {
  if (!title || !category || !cookingTimeText || !ingredients || !steps) {
    return 'Please fill in all 5 recipe details.';
  }
  const cookingTimeNumber = Number(cookingTimeText);
  if (Number.isNaN(cookingTimeNumber) || cookingTimeNumber <= 0) {
    return 'Please enter a valid cooking time greater than 0 minutes.';
  }
  return '';
}

// Creates a recipe card element for the recipes list.
function createRecipeCard(recipe) {
  const card = document.createElement('article');
  card.className = 'recipe-card';

  const titleElement = document.createElement('h3');
  titleElement.textContent = recipe.title;

  const metaElement = document.createElement('div');
  metaElement.className = 'recipe-meta';

  const categoryBadge = document.createElement('span');
  categoryBadge.className = 'badge';
  categoryBadge.textContent = recipe.category;

  const timeText = document.createElement('span');
  timeText.textContent = `${recipe.cookingTime} mins`;

  metaElement.appendChild(categoryBadge);
  metaElement.appendChild(timeText);
  card.appendChild(titleElement);
  card.appendChild(metaElement);
  return card;
}

// Displays all recipes in the saved recipes list on the page.
function renderRecipes(recipes) {
  const recipeList = document.getElementById('recipeList');
  const recipeCount = document.getElementById('recipeCount');
  recipeList.innerHTML = '';
  recipeCount.textContent = String(recipes.length);

  for (const recipe of recipes) {
    const card = createRecipeCard(recipe);
    recipeList.appendChild(card);
  }
}

// Handles form submission to validate and save a new recipe.
function handleFormSubmit(event) {
  event.preventDefault();
  const title = document.getElementById('recipeTitle').value.trim();
  const category = document.getElementById('recipeCategory').value.trim();
  const cookingTimeText = document.getElementById('cookingTime').value.trim();
  const ingredients = document.getElementById('recipeIngredients').value.trim();
  const steps = document.getElementById('recipeSteps').value.trim();

  const errorMessage = validateRecipeInput(title, category, cookingTimeText, ingredients, steps);
  if (errorMessage) {
    showMessage(errorMessage, true);
    return;
  }

  const newRecipe = {
    id: Date.now(),
    title,
    category,
    cookingTime: Number(cookingTimeText),
    ingredients,
    steps,
    isFavourite: false
  };

  const recipes = loadRecipes();
  recipes.unshift(newRecipe);
  saveRecipes(recipes);
  renderRecipes(recipes);
  document.getElementById('recipeForm').reset();
  showMessage(`Saved "${newRecipe.title}" to your Recipe Box!`, false);
}

// Starts the app by loading recipes and setting up the form listener.
function initApp() {
  const recipes = loadRecipes();
  renderRecipes(recipes);
  const recipeForm = document.getElementById('recipeForm');
  recipeForm.addEventListener('submit', handleFormSubmit);
}

initApp();
