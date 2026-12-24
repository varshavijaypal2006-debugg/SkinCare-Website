const cartItems = document.querySelectorAll(".cart-item");

function updateCart() {

   let subtotal = 0;
   let totalQuantity = 0;

   document.querySelectorAll(".cart-item").forEach(function(item) {

    const price = Number(item.dataset.price);
    const quantity =
    Number(item.querySelector(".quantity-value").textContent);

    subtotal += price * quantity;
    totalQuantity += quantity;
    });


  // Discount
 let discount = 0;

if (subtotal >= 2000) {
    discount = Math.round(subtotal * 0.10);  
}

    const total = subtotal - discount;

    document.getElementById("subtotal").textContent =
    "₹" + subtotal;

   document.getElementById("discount").textContent =
    "₹" + discount;

   document.getElementById("total").textContent =
     "₹" + total;

 document.getElementById("cartCount").textContent =
    totalQuantity;

}


/* PLUS BUTTON */

 document.querySelectorAll(".plus").forEach(function(button) {

    button.addEventListener("click", function() {

    const quantity =
    button.parentElement.querySelector(".quantity-value");

    let value = Number(quantity.textContent);

     value++;

    quantity.textContent = value;

    updateCart();

});

});


 /* MINUS BUTTON */
 document.querySelectorAll(".minus").forEach(function(button) {

   button.addEventListener("click", function() {

    const quantity =
    button.parentElement.querySelector(".quantity-value");

    let value = Number(quantity.textContent);
    if (value > 1) {

    value--;

    quantity.textContent = value;

    updateCart();

    }

});

});


 /* REMOVE PRODUCT */

document.querySelectorAll(".remove-btn").forEach(function(button) {

    button.addEventListener("click", function() {

    const item = button.closest(".cart-item");

    item.remove();

    updateCart();

});

});


updateCart();