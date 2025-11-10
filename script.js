// === Toggle Product Details ===
document.querySelectorAll('.product-card ul').forEach((details) => {
  const toggleBtn = document.createElement('button');
  toggleBtn.textContent = 'Show/Hide Details';
  toggleBtn.classList.add('toggle-btn'); // optional class for styling
  details.parentNode.insertBefore(toggleBtn, details);

  toggleBtn.addEventListener('click', () => {
    if (details.style.display === 'none' || details.style.display === '') {
      details.style.display = 'block';
      toggleBtn.textContent = 'Hide Details';
    } else {
      details.style.display = 'none';
      toggleBtn.textContent = 'Show Details';
    }
  });
});
// === Buy Now Button Functionality ===
document.querySelectorAll('.buy-btn').forEach((button) => {
  button.addEventListener('click', () => {
    // Example action: redirect to checkout page
    alert('Redirecting to checkout...');
    window.location.href = 'checkout.html';
  });
});


