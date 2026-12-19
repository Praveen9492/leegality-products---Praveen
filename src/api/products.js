const BASE_URL = "https://dummyjson.com";

async function getData(path) {
  const response = await fetch(BASE_URL + path);
  if (!response.ok) {
    throw new Error("Something went wrong");
  }
  return response.json();
}

export function fetchAllProducts() {
  return getData("/products?limit=0");
}

export function fetchCategories() {
  return getData("/products/categories");
}

export function fetchProductById(id) {
  return getData("/products/" + id);
}

export function fetchProductCount() {
  return getData("/products?limit=1&select=id").then((data) => data.total);
}