# Project Spec: Recipe Box

Student: <name> | Approved by instructor: <initials and date>

## What the app is for
Recipe Box is a simple web app for home cooks to save, search, view, favourite, and delete recipes right in their browser using `localStorage`. On first visit, it loads 4 sample recipes so the user can test searching and favouriting right away.

## Features
1. **Save a new recipe (with 4 sample recipes on first load)**
   Save a recipe with 5 required details: recipe title, category (`Breakfast`, `Lunch`, `Dinner`, `Snacks`, `Drinks`), cooking time (minutes), ingredients, and cooking steps, stored in `localStorage`. When the app opens for the first time with no saved data, 4 simple sample recipes are loaded automatically.
   - Check: Filling in all 5 fields and submitting adds the recipe to the list, shows an on-page confirmation message, and keeps the recipe after refreshing the page.
   - Check: Submitting with an empty field or invalid cooking time (0 or negative) shows an on-page error message and does not save the recipe.

2. **Search by ingredient and filter by category**
   Type an ingredient in the search box to find matching recipes, and filter recipes by category (`All`, `Breakfast`, `Lunch`, `Dinner`, `Snacks`, `Drinks`). Clicking `All` shows every saved recipe.
   - Check: Typing an ingredient keyword in the search box filters the list to recipes containing that ingredient, and clearing the box shows all matching recipes again.
   - Check: Selecting a category such as `Breakfast` shows only recipes in that category, and clicking `All` shows all saved recipes.

3. **View full recipe details**
   Select any recipe from the list to view its full details: title, category, cooking time in minutes, ingredients, and cooking steps.
   - Check: Clicking a recipe displays all 5 of its saved details clearly on the page.
   - Check: On first load, clicking any of the 4 sample recipes displays its full ingredients and cooking steps.

4. **Mark or unmark a recipe as favourite**
   Toggle any recipe as a favourite so home cooks can highlight go-to dishes, with favourite status saved in `localStorage`.
   - Check: Clicking the favourite button on a recipe marks it as a favourite and keeps it marked after a page refresh.
   - Check: Clicking the favourite button again on a favourited recipe unmarks it and saves the change after a page refresh.

5. **Delete a recipe**
   Remove a recipe from the Recipe Box and `localStorage` when it is no longer needed.
   - Check: Clicking delete on a recipe removes it from the list, shows an on-page message, and keeps it deleted after a page refresh.
   - Check: Deleting a recipe that is currently open in the details view clears or closes the details view without errors.

## Not in this version
- User accounts, login, or backend database
- Editing existing recipes
- Printing, sharing, or importing/exporting recipes
- Image uploads or nutrition calculations
