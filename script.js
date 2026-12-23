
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

// Display Featured Bakery Products on Shop Page

productsPromise.then(function (products) {

    const shopContainer = document.getElementById("shop-bakery-products");

    if (!shopContainer) return;

    const shopProductIds = [1, 3, 14, 7];

    shopProductIds.forEach(function (productId) {

        const product = products.find(function (item) {
            return item.id === productId;
        });

        if (!product) return;

        const productCard = `
            <div class="col-12 col-sm-6 col-lg-3">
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

        shopContainer.innerHTML += productCard;

    });

});

// Shop Merchandise and Gift Box Details

const shopItems = {

    mug: {
        name: "Bakerz Bite Coffee Mug",
        image: "Image/Merchandise-Mug.jpeg",
        description: "A charming cream-colored ceramic mug featuring the Bakerz Bite branding. Perfect for enjoying your favourite coffee or tea.",
        price: 850
    },

    tote: {
        name: "Bakerz Bite Tote Bag",
        image: "Image/Merchandise-Tote-Bag.jpeg",
        description: "A stylish and reusable canvas tote bag featuring the Bakerz Bite branding. A lovely everyday accessory for bakery lovers.",
        price: 1200
    },

    apron: {
        name: "Bakerz Bite Apron",
        image: "Image/Merchandise-Apron.jpeg",
        description: "A stylish cream-colored baker's apron inspired by the joy of baking, featuring elegant Bakerz Bite branding.",
        price: 1500
    },

    "sweet-moments": {
        name: "Sweet Moments Box",
        image: "Image/Gift-Box-Sweet-Moments.jpeg",
        description: "A delightful assortment of chocolate brownies, chocolate chip cookies, mini croissants and assorted pastries.",
        price: 1800
    },

    celebration: {
        name: "Celebration Box",
        image: "Image/Gift-Box-Celebration.jpeg",
        description: "A delicious chocolate fudge cake paired with brownies, mini pastries and beautifully decorated cookies.",
        price: 2800
    },

    premium: {
        name: "Premium Gift Box",
        image: "Image/Gift-Box-Premium.jpeg",
        description: "An elegant collection of signature bakery favourites, including a chocolate fudge cake, brownies, pastries, gourmet cookies and mini croissants.",
        price: 3500
    }

};


// Open Shop Item Details Popup

document.addEventListener("click", function (event) {

    const button = event.target.closest("[data-shop-item]");

    if (!button) return;

    const itemId = button.dataset.shopItem;
    const item = shopItems[itemId];

    if (!item) return;

    const modalImage = document.getElementById("shopModalImage");
    const modalName = document.getElementById("shopModalName");
    const modalDescription = document.getElementById("shopModalDescription");
    const modalPrice = document.getElementById("shopModalPrice");
    const modalElement = document.getElementById("shopItemModal");

    if (!modalImage || !modalName || !modalDescription || !modalPrice || !modalElement) {
        return;
    }

    modalImage.src = item.image;
    modalImage.alt = item.name;
    modalName.textContent = item.name;
    modalDescription.textContent = item.description;
    modalPrice.textContent = "PKR " + item.price.toLocaleString("en-PK");

    const modal = new bootstrap.Modal(modalElement);
    modal.show();

});

