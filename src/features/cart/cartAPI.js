const API_URL = "http://localhost:8010/api/cart";

export async function getCartItems(userId) {
  const res = await fetch(`${API_URL}/items`, {
    headers: { "X-User-Id": userId }
  });
  return res.json();
}

export async function addToCart(productId, quantity = 1, userId) {
  return fetch(`${API_URL}/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-User-Id": userId,
    },
    body: JSON.stringify({ productId, quantity }),
  });
}

export async function updateCartItem(productId, quantity, userId) {
  return fetch(`${API_URL}/update`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "X-User-Id": userId,
    },
    body: JSON.stringify({ productId, quantity }),
  });
}

export async function removeCartItem(productId, userId) {
  return fetch(`${API_URL}/remove?productId=${productId}`, {
    method: "DELETE",
    headers: { "X-User-Id": userId },
  });
}