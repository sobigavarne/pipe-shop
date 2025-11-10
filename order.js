document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  
  alert("✅ Your order has been placed successfully!");
  
  // Optional: redirect to billing page
  window.location.href = "billing.html";
});
