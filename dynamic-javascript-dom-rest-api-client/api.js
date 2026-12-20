const API_BASE_URL = "https://fakestoreapi.com";

async function fetchProducts() {
  const response = await fetch(`${API_BASE_URL}/products`);
  if (!response.ok) {
    throw new Error(`Product request failed (HTTP ${response.status}).`);
  }
  return response.json();
}

async function fetchCategories() {
  const response = await fetch(`${API_BASE_URL}/products/categories`);
  if (!response.ok) {
    throw new Error(`Category request failed (HTTP ${response.status}).`);
  }
  return response.json();
}
