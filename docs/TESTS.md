# Test Cases: Recipe Box

| # | Test | Steps | Expected result | Result | Bug found by |
| --- | --- | --- | --- | --- | --- |
| 1 | First load sample recipes | Open `index.html` with empty `localStorage` | 4 sample recipes load automatically (`Saved Recipes (4)`) | Pass | Agent |
| 2 | Normal input | Fill all 5 fields (`Tomato Omelette`, `Breakfast`, `10`, `2 eggs, 1 tomato, salt`, `1. Beat eggs. 2. Cook with tomato.`) and click `Save Recipe` | Recipe is added (`Saved Recipes (5)`) and confirmation message appears on page | Pass | Agent |
| 3 | Empty input | Leave form fields blank and click `Save Recipe` | Friendly error message on the page (`Please fill in all 5 recipe details.`); count stays at 4 | Pass | Agent |
| 4 | Wrong input | Fill all fields with cooking time `0` and click `Save Recipe` | Friendly error message on the page (`Please enter a valid cooking time greater than 0 minutes.`); count stays at 4 | Pass | Agent |
| 5 | Data after refresh | Add `Tomato Omelette`, then refresh the page | `Tomato Omelette` and all 5 recipes remain displayed | Pass | Agent |
| 6 | Phone width | Resize the browser to 375px wide | Everything fits cleanly, no horizontal overflow | Pass | Agent |

## Bugs found and fixed
| Bug | Found by (me / agent) | How it was fixed |
| --- | --- | --- |
