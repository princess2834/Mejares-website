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

//Mobile Navigation//
const menuToggle = window.document.getElementById("menu-toggle");

const navLinks = window.document.querySelectorAll(".nav-links a");

if (menuToggle) {

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            menuToggle.checked = false;

        });

    });

}

// SEE MORE / SEE LESS BUTTON
const seeMoreBtn = document.getElementById("seeMoreBtn");
const extraProducts = document.querySelectorAll(".extra-product");

if (seeMoreBtn) {
    seeMoreBtn.addEventListener("click", function () {
        const isExpanded =
            seeMoreBtn.textContent.trim() === "See More";

        extraProducts.forEach(function (product) {
            product.classList.toggle("show", isExpanded);
        });

        seeMoreBtn.textContent = isExpanded ? "See Less" : "See More";
    });
}

// SWEET BAKERY SHOPPING CART

let cart = [];

const cartSection = document.getElementById("cartSection");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutForm = document.getElementById("checkoutForm");
const thankYouMessage = document.getElementById("thankYouMessage");

const finalOrderSummary = document.getElementById("finalOrderSummary");
const finalTotal = document.getElementById("finalTotal");

const customerFields = document.getElementById("customerFields");
const customerInfoMessage = document.getElementById("customerInfoMessage");
const editCustomerBtn = document.getElementById("editCustomerBtn");

const customerName = document.getElementById("customerName");
const customerAddress = document.getElementById("customerAddress");
const customerPhone = document.getElementById("customerPhone");

const newOrderBtn = document.getElementById("newOrderBtn");

let savedCustomer = JSON.parse(
    sessionStorage.getItem("bakeryCustomer") || "null"
);

// PRODUCT SELECTION POPUP

let selectedProduct = null;
let selectedQuantity = 1;

const productModal = document.getElementById("productModal");
const closeProductModal = document.getElementById("closeProductModal");
const modalProductImage = document.getElementById("modalProductImage");
const modalProductName = document.getElementById("modalProductName");
const modalProductPrice = document.getElementById("modalProductPrice");
const modalQuantity = document.getElementById("modalQuantity");

const modalMinus = document.getElementById("modalMinus");
const modalPlus = document.getElementById("modalPlus");
const confirmBuyNow = document.getElementById("confirmBuyNow");

// OPEN PRODUCT POPUP
document.addEventListener("click", function (event) {
    const button = event.target.closest(".buy-now");

    if (!button) return;

    const productCard = button.closest(".product-card");
    const image = productCard.querySelector("img");

    selectedProduct = {
        name: button.dataset.name,
        price: Number(button.dataset.price),
        image: image.src
    };

    selectedQuantity = 1;

    modalProductImage.src = selectedProduct.image;
    modalProductName.textContent = selectedProduct.name;
    modalProductPrice.textContent =
        "₱" + selectedProduct.price.toFixed(2);

    modalQuantity.textContent = selectedQuantity;

    productModal.hidden = false;
});

// CLOSE POPUP
closeProductModal.addEventListener("click", function () {
    productModal.hidden = true;
});

// DECREASE QUANTITY
modalMinus.addEventListener("click", function () {
    if (selectedQuantity > 1) {
        selectedQuantity--;
        modalQuantity.textContent = selectedQuantity;
    }
});

// INCREASE QUANTITY
modalPlus.addEventListener("click", function () {
    selectedQuantity++;
    modalQuantity.textContent = selectedQuantity;
});

// CONFIRM BUY NOW
confirmBuyNow.addEventListener("click", function () {
    if (!selectedProduct) return;

    const existingProduct = cart.find(function (item) {
        return item.name === selectedProduct.name;
    });

    if (existingProduct) {
        existingProduct.quantity += selectedQuantity;
    } else {
        cart.push({
            name: selectedProduct.name,
            price: selectedProduct.price,
            quantity: selectedQuantity
        });
    }

    productModal.hidden = true;

    cartSection.hidden = false;
    cartItems.hidden = false;
    checkoutForm.hidden = true;
    thankYouMessage.hidden = true;
    document.querySelector(".cart-total").hidden = false;

    renderCart();
    cartSection.scrollIntoView({ behavior: "smooth" });

    selectedProduct = null;
});

// DISPLAY CART
function renderCart() {
    cartItems.innerHTML = "";

    cart.forEach(function (item, index) {
        const product = document.createElement("div");
        product.className = "cart-item";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₱" + item.price.toFixed(2);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "-";
        minus.addEventListener("click", function () {
            changeQuantity(index, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.addEventListener("click", function () {
            changeQuantity(index, 1);
        });

        controls.append(minus, quantity, plus);

        const subtotal = document.createElement("p");
        subtotal.textContent =
            "Subtotal: ₱" + (item.price * item.quantity).toFixed(2);

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-item";
        remove.textContent = "Remove";
        remove.addEventListener("click", function () {
            removeProduct(index);
        });

        product.append(name, price, controls, subtotal, remove);
        cartItems.appendChild(product);
    });

    const total = cart.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    cartTotal.textContent = "₱" + total.toFixed(2);
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    renderCart();
}

// REMOVE PRODUCT
function removeProduct(index) {
    cart.splice(index, 1);
    renderCart();
}

// PROCEED TO CHECKOUT
checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Please select at least one product.");
        return;
    }

    checkoutForm.hidden = false;

    if (savedCustomer) {
        customerName.value = savedCustomer.name;
        customerAddress.value = savedCustomer.address;
        customerPhone.value = savedCustomer.phone;

        customerFields.hidden = true;
        customerInfoMessage.textContent =
            "Using your saved customer information.";

        editCustomerBtn.hidden = false;
    } else {
        customerFields.hidden = false;
        customerInfoMessage.textContent =
            "Please enter your information.";

        editCustomerBtn.hidden = true;
    }

    checkoutForm.scrollIntoView({ behavior: "smooth" });
});

// EDIT CUSTOMER INFORMATION
editCustomerBtn.addEventListener("click", function () {
    customerFields.hidden = false;
    customerInfoMessage.textContent = "Update your information.";
    editCustomerBtn.hidden = true;
});

// PLACE ORDER
checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (
        !customerName.value.trim() ||
        !customerAddress.value.trim() ||
        !customerPhone.value.trim()
    ) {
        alert("Please complete your customer information.");
        return;
    }

    savedCustomer = {
        name: customerName.value.trim(),
        address: customerAddress.value.trim(),
        phone: customerPhone.value.trim()
    };

    sessionStorage.setItem(
        "bakeryCustomer",
        JSON.stringify(savedCustomer)
    );

    const total = cart.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    finalOrderSummary.innerHTML = "";

    const details = [
        "Customer: " + savedCustomer.name,
        "Address: " + savedCustomer.address,
        "Contact: " + savedCustomer.phone
    ];

    details.forEach(function (detail) {
        const paragraph = document.createElement("p");
        paragraph.textContent = detail;
        finalOrderSummary.appendChild(paragraph);
    });

    cart.forEach(function (item) {
        const paragraph = document.createElement("p");
        paragraph.textContent =
            item.name + " × " + item.quantity +
            " — ₱" + (item.price * item.quantity).toFixed(2);

        finalOrderSummary.appendChild(paragraph);
    });

    finalTotal.textContent = "₱" + total.toFixed(2);

    cart = [];
    renderCart();

    checkoutForm.hidden = true;
    cartItems.hidden = true;
    document.querySelector(".cart-total").hidden = true;
    thankYouMessage.hidden = false;

    thankYouMessage.scrollIntoView({ behavior: "smooth" });
});

// ORDER MORE PRODUCTS
newOrderBtn.addEventListener("click", function () {
    cart = [];

    cartItems.hidden = false;
    document.querySelector(".cart-total").hidden = false;
    checkoutForm.hidden = true;
    thankYouMessage.hidden = true;

    renderCart();
    cartSection.scrollIntoView({ behavior: "smooth" });
});