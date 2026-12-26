
// Gallery Image Modal Functionality

const galleryImages = document.querySelectorAll(".gallery-clickable");

const modalImage = document.getElementById("modalImage");

galleryImages.forEach(function (image) {

    image.addEventListener("click", function () {

        const clickedImage = image.querySelector("img");

        modalImage.src = clickedImage.src;
        modalImage.alt = clickedImage.alt;

    });

});


const revealSections = document.querySelectorAll(".reveal-section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealSections.forEach(function (section) {
    observer.observe(section);
});


function updateFooterDateTime() {
    const dateTimeElement = document.getElementById("footerDateTime");

    if (dateTimeElement) {
        const now = new Date();

        dateTimeElement.textContent = now.toLocaleString("en-PK", {
            timeZone: "Asia/Karachi",
            dateStyle: "medium",
            timeStyle: "medium"
        });
    }
}

updateFooterDateTime();

setInterval(updateFooterDateTime, 1000);


// Load Product Data Once

const productsPromise = fetch("product.json")
    .then(function (response) {

        if (!response.ok) {
            throw new Error("Failed to load product data.");
        }

        return response.json();

    })
    .catch(function (error) {
        console.log("Error loading products:", error);
        return [];
    });


// Product Details Modal Functionality

document.addEventListener("click", function (event) {

    const button = event.target.closest(".view-details-btn");

    if (!button) return;

    const productId = Number(button.dataset.productId);

    const modalElement = document.getElementById("productDetailsModal");

    const modalImage = document.getElementById("modalProductImage");
    const modalName = document.getElementById("modalProductName");
    const modalDescription = document.getElementById("modalProductDescription");
    const modalPrice = document.getElementById("modalProductPrice");

    if (!modalElement || !modalImage || !modalName || !modalDescription || !modalPrice) {
        return;
    }


    productsPromise.then(function (products) {

        const product = products.find(function (item) {
            return item.id === productId;
        });

        if (!product) return;

        modalImage.src = product.image;
        modalImage.alt = product.name;

        modalName.textContent = product.name;
        modalDescription.textContent = product.description;

        modalPrice.textContent =
            "PKR " + product.price.toLocaleString("en-PK");

        const modal = new bootstrap.Modal(modalElement);

        modal.show();

    });

});



// Menu Products - Display Products from JSON

productsPromise.then(function (products) {

    const categories = [
        "Cakes",
        "Pastries",
        "Cookies",
        "Pies",
        "Desserts",
        "Beverages"
    ];

    categories.forEach(function (category) {

        const container = document.getElementById(
            category.toLowerCase() + "-products"
        );

        if (!container) return;

        const categoryProducts = products.filter(function (product) {
            return product.category === category && product.showInMenu !== false;
        });

        categoryProducts.forEach(function (product) {

            const productCard = `
                    <div class="col-12 col-sm-6 col-lg-4">
                        <div class="product-card">

                            <div class="product-image">

                                <img src="${product.image}" alt="${product.name}">

                            </div>

                            <div class="p-3">

                                <h5>${product.name}</h5>

                                <p>${product.shortDescription || ""}</p>

                                <h6>Rs. ${product.price.toLocaleString("en-PK")}</h6>

                                <button class="view-details-btn" type="button"
                                    data-product-id="${product.id}">
                                    View Details
                                    <i class="bi bi-arrow-right"></i>
                                </button>

                            </div>

                        </div>
                    </div>
                `;

            container.innerHTML += productCard;

        });

    });


})
    .catch(function (error) {
        console.log("Error loading products:", error);
    });


// Load Shop Products from JSON

const shopProductsPromise = fetch("shop-products.json")
    .then(function (response) {

        if (!response.ok) {
            throw new Error("Failed to load shop products.");
        }

        return response.json();

    })
    .catch(function (error) {

        console.log("Error loading shop products:", error);

        return [];

    });

// Display Merchandise Products from JSON

shopProductsPromise.then(function (products) {

    const container = document.getElementById("merchandise-products");

    if (!container) return;

    const merchandiseProducts = products.filter(function (product) {
        return product.category === "Merchandise";
    });

    merchandiseProducts.forEach(function (product) {

        const productCard = `
            <div class="col-12 col-sm-6 col-lg-4">

                <div class="product-card">

                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>

                    <div class="p-3">

                        <h5>${product.name}</h5>

                        <p>${product.shortDescription}</p>

                        <h6>PKR ${product.price.toLocaleString("en-PK")}</h6>

                        <button class="shop-view-details-btn" type="button"
                            data-shop-product-id="${product.id}">
                            View Details
                            <i class="bi bi-arrow-right"></i>
                        </button>

                    </div>

                </div>

            </div>
        `;

        container.innerHTML += productCard;

    });

});

// Display Gift Box Products from JSON

shopProductsPromise.then(function (products) {

    const container = document.getElementById("gift-boxes-products");

    if (!container) return;

    const giftBoxProducts = products.filter(function (product) {
        return product.category === "Gift Boxes";
    });

    giftBoxProducts.forEach(function (product) {

        const productCard = `
            <div class="col-12 col-sm-6 col-lg-4">

                <div class="product-card">

                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>

                    <div class="p-3">

                        <h5>${product.name}</h5>

                        <p>${product.shortDescription}</p>

                        <h6>PKR ${product.price.toLocaleString("en-PK")}</h6>

                        <button class="shop-view-details-btn" type="button"
                            data-shop-product-id="${product.id}">

                            View Details
                            <i class="bi bi-arrow-right"></i>

                        </button>

                    </div>

                </div>

            </div>
        `;

        container.innerHTML += productCard;

    });

});

// Shop Product Details Modal Functionality

document.addEventListener("click", function (event) {

    const button = event.target.closest(".shop-view-details-btn");

    if (!button) return;

    const productId = Number(button.dataset.shopProductId);

    const modalElement = document.getElementById("shopItemModal");
    const modalImage = document.getElementById("shopModalImage");
    const modalName = document.getElementById("shopModalName");
    const modalDescription = document.getElementById("shopModalDescription");
    const modalPrice = document.getElementById("shopModalPrice");

    if (!modalElement || !modalImage || !modalName || !modalDescription || !modalPrice) return;

    shopProductsPromise.then(function (products) {

        const product = products.find(function (item) {
            return item.id === productId;
        });

        if (!product) return;

        modalImage.src = product.image;
        modalImage.alt = product.name;
        modalName.textContent = product.name;
        modalDescription.textContent = product.description;
        modalPrice.textContent = "PKR " + product.price.toLocaleString("en-PK");

        const modal = new bootstrap.Modal(modalElement);

        modal.show();

    });

});

// Contact Form Functionality

const contactForm = document.getElementById("contactForm");
const contactSuccessMessage = document.getElementById("contactSuccessMessage");

if (contactForm && contactSuccessMessage) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        contactSuccessMessage.classList.remove("d-none");

        contactForm.reset();

    });

}

// Bakery Location Map

const bakeryMap = document.getElementById("bakeryMap");

if (bakeryMap) {

    const map = L.map("bakeryMap").setView([24.9235, 67.0925], 15);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    const marker = L.marker([24.9235, 67.0925]).addTo(map);

    marker.bindPopup("<b>Bakerz Bite</b><br>Gulshan-e-Iqbal, Block 10-A, Karachi").openPopup();

}