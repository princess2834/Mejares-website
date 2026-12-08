const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

if (contactForm && formMessage) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            formMessage.textContent = "Please complete all fields.";
            formMessage.style.color = "red";
        } else {
            formMessage.textContent =
                "Thank you for your inquiry. We appreciate your interest!";

            formMessage.style.color = "green";
            contactForm.reset();
        }
    });

    contactForm.addEventListener("input", function() {
        formMessage.textContent = "";
    });

    contactForm.addEventListener("invalid", function() {
        formMessage.textContent = "Please complete all fields.";
        formMessage.style.color = "red";
    }, true);
}

const menuToggle = window.document.getElementById("menu-toggle");

const navLinks = window.document.querySelectorAll(".nav-links a");

if (menuToggle) {

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            menuToggle.checked = false;

        });

    });

}

let selectedProduct = null;

const checkoutModal = document.createElement("div");

checkoutModal.className = "checkout-modal";
checkoutModal.hidden = true;

checkoutModal.innerHTML = `
    <div class="checkout-box">

        <button type="button" id="close-checkout"
            class="close-checkout">×</button>

        <h2>Checkout</h2>
        <p>Complete your order details.</p>

        <form id="buy-now-form">

            <h3 id="checkout-name"></h3>
            <p id="checkout-price"></p>

            <label>Quantity</label>
            <input type="number" id="checkout-quantity"
                min="1" value="1" required>

            <p>Total: <strong id="checkout-total"></strong></p>

            <label>Your Name</label>
            <input type="text" id="customer-name"
                required placeholder="Enter your name">

            <label>Contact Number</label>
            <input type="tel" id="customer-contact"
                required placeholder="Enter your contact number">

            <label>Delivery Address</label>
            <textarea id="customer-address"
                required placeholder="Enter your complete address"></textarea>

            <button type="submit" class="checkout-submit">
                Place Order
            </button>

        </form>
    </div>
`;

document.body.appendChild(checkoutModal);

// Get checkout elements
const checkoutName = checkoutModal.querySelector("#checkout-name");
const checkoutPrice = checkoutModal.querySelector("#checkout-price");
const checkoutQuantity = checkoutModal.querySelector("#checkout-quantity");
const checkoutTotal = checkoutModal.querySelector("#checkout-total");
const buyNowForm = checkoutModal.querySelector("#buy-now-form");

// Buy Now buttons
const buyNowButtons = document.querySelectorAll(".buy-now");

buyNowButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedProduct = {
            name: button.dataset.name,
            price: Number(button.dataset.price)
        };

        checkoutName.textContent = selectedProduct.name;

        checkoutPrice.textContent =
            "Price: ₱" + selectedProduct.price.toFixed(2);

        checkoutQuantity.value = 1;

        checkoutTotal.textContent =
            "₱" + selectedProduct.price.toFixed(2);

        checkoutModal.hidden = false;
        checkoutModal.style.display = "flex";

    });

});

checkoutQuantity.addEventListener("input", function() {

    let quantity = Number(checkoutQuantity.value);

    if (quantity < 1 || !Number.isInteger(quantity)) {
        checkoutTotal.textContent = "Invalid quantity";
        return;
    }

    checkoutTotal.textContent =
        "₱" + (selectedProduct.price * quantity).toFixed(2);

});

// Close checkout button
const closeCheckout = checkoutModal.querySelector("#close-checkout");

closeCheckout.addEventListener("click", function(event) {
    event.preventDefault();

    checkoutModal.hidden = true;
    checkoutModal.style.display = "none";
});


// Place order
buyNowForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!selectedProduct) return;

    const quantity = Math.max(1, Number(checkoutQuantity.value) || 1);

    alert(
        "Thank you for your order!\n\n" +
        "Product: " + selectedProduct.name + "\n" +
        "Quantity: " + quantity + "\n" +
        "Total: ₱" + (selectedProduct.price * quantity).toFixed(2)
    );

    checkoutModal.hidden = true;
    buyNowForm.reset();

});


