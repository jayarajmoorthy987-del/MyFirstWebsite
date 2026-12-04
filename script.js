// Array to store cart items
var cart = [];

// Add an item to the cart
function addToCart(name, price) {
  var item = { name: name, price: price };
  cart.push(item);
  showCart();
}

// Remove one item from the cart
function removeItem(index) {
  cart.splice(index, 1);
  showCart();
}

// Empty the whole cart
function clearCart() {
  cart = [];
  showCart();
}

// Show cart items and total on the page
function showCart() {
  var list = document.getElementById("cart-list");
  var totalText = document.getElementById("total");

  list.innerHTML = ""; // clear old list
  var total = 0;

  for (var i = 0; i < cart.length; i++) {
    var li = document.createElement("li");
    li.textContent = cart[i].name + " - Rs. " + cart[i].price;

    var btn = document.createElement("button");
    btn.textContent = "X";
    btn.setAttribute("onclick", "removeItem(" + i + ")");

    li.appendChild(btn);
    list.appendChild(li);

    total = total + cart[i].price;
  }

  totalText.textContent = total;
}