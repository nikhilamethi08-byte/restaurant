const orderButtons = document.querySelectorAll(".order-button");
const orderMessage = document.querySelector("#order-message");

orderButtons.forEach(button => {
  button.addEventListener("click", () => {
    const dish = button.dataset.dish;
    orderMessage.textContent = `${dish} added to your order!`;
  });
});