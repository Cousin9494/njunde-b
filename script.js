// ===============================
// SHOPPING CART
// ===============================

let cart = [];


// ADD PRODUCT TO CART

function addToCart(name, price) {

    let existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }

    updateCart();

    alert(name + " has been added to your cart!");
}


// UPDATE CART

function updateCart() {

    let cartCount = 0;

    cart.forEach(product => {
        cartCount += product.quantity;
    });

    document.getElementById("cart-count").textContent =
        cartCount;


    let cartItems =
        document.getElementById("cart-items");

    cartItems.innerHTML = "";


    let total = 0;


    cart.forEach((product, index) => {

        let productTotal =
            product.price * product.quantity;

        total += productTotal;


        cartItems.innerHTML += `

            <div class="cart-item">

                <div>

                    <strong>
                        ${product.name}
                    </strong>

                    <br>

                    <small>
                        TSh ${product.price.toLocaleString()}
                        ×
                        ${product.quantity}
                    </small>

                </div>

                <div>

                    <strong>
                        TSh ${productTotal.toLocaleString()}
                    </strong>

                    <br>

                    <button
                        onclick="removeFromCart(${index})">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    document.getElementById("cart-total").textContent =
        "TSh " + total.toLocaleString();

}


// REMOVE PRODUCT

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}


// OPEN CART

function openCart() {

    document.getElementById("cart-modal")
        .style.display = "block";

}


// CLOSE CART

function closeCart() {

    document.getElementById("cart-modal")
        .style.display = "none";

}


// ===============================
// CATEGORY FILTER
// ===============================

function filterProducts(category) {

    let products =
        document.querySelectorAll(".product-card");


    products.forEach(product => {

        let productCategory =
            product.dataset.category;


        if (
            category === "all" ||
            productCategory === category
        ) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}


// ===============================
// SEARCH
// ===============================

function searchProducts() {

    let search =
        document.getElementById("search")
        .value
        .toLowerCase();


    let products =
        document.querySelectorAll(".product-card");


    products.forEach(product => {

        let name =
            product.querySelector("h3")
            .textContent
            .toLowerCase();


        if (name.includes(search)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}


// ===============================
// SPECIAL OFFER
// ===============================

function showOffer() {

    alert(
        "🎉 SPECIAL OFFER!\n\n" +
        "Shop selected products and enjoy amazing discounts!"
    );

}


// ===============================
// CHECKOUT
// ===============================

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    let total = 0;

    cart.forEach(product => {

        total +=
            product.price *
            product.quantity;

    });


    alert(
        "Thank you for shopping with MSHOBOZI Supermarket!\n\n" +
        "Total: TSh " +
        total.toLocaleString() +
        "\n\n" +
        "Checkout system will be connected later."
    );

}