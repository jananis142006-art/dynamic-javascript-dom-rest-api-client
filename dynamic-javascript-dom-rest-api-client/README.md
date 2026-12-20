# Dynamic JavaScript DOM Logic & RESTful API Client

**Internship Task 05**

This project is a small product browser built with HTML, CSS and JavaScript ES6+.

## Features
- Loads product data asynchronously from the Fake Store API using `fetch`, `async` and `await`.
- Displays loading skeletons while data is being requested.
- Shows a friendly error message if the API request fails.
- Filters products by category and search text without reloading the page.
- Sorts products by name and price.
- Saves cart items in `localStorage` so the cart remains after refreshing the page.
- Uses separate `api.js` and `app.js` files.

## Files
- `index.html` – page structure
- `style.css` – page styling and loading skeletons
- `api.js` – REST API request functions
- `app.js` – DOM updates, filtering, sorting and cart state

## Run
1. Extract the ZIP file.
2. Open the folder in VS Code.
3. Run `index.html` using VS Code Live Server, or another local web server.
4. Make sure you have an internet connection so the public API can load product data.

## API
The project uses the public Fake Store API endpoint: `https://fakestoreapi.com/products`.

## Manual checks
- Search for a product by title.
- Select a category.
- Change the sort option.
- Add a product to the cart and refresh the page to check saved cart state.
- Turn off the internet or use an unavailable API endpoint temporarily to check the error message.

## Prepared by
Janani
