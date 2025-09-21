const API_URL = "http://localhost:8010/api/orders";

export async function getUserOrders(userId) {
  const res = await fetch(`${API_URL}/user`, {
    headers: { "X-User-Id": userId }
  });
  return res.json();
}
export async function placeOrder(checkoutRequest, userId) {
  const res = await fetch(`${API_URL}/place`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-User-Id": userId
    },
    body: JSON.stringify(checkoutRequest)
  });
  if (!res.ok) throw new Error("Order failed");
  return res.json();
}


export async function cancelOrder(orderId, userId) {
  const res = await fetch(`${API_URL}/${orderId}/cancel`, {
    method: "POST",
    headers: { "X-User-Id": userId }
  });
  if (!res.ok) throw new Error('Cancel order failed');
}

export async function updateOrderStatus(orderId, status, userId) {
  const res = await fetch(`${API_URL}/${orderId}/status?status=${status}`, {
    method: "PUT",
    headers: { "X-User-Id": userId }
  });
  if (!res.ok) throw new Error('Status update failed');
  return res.json();
}