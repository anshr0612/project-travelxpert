// ================= NAVBAR =================
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(link =>
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    })
);

// ================= SMOOTH SCROLL =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

// ================= NAVBAR SHADOW =================
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    navbar.style.boxShadow = window.scrollY > 50
        ? "0 5px 20px rgba(0,0,0,0.1)"
        : "none";
});

// ================= FADE ANIMATION =================
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

document.querySelectorAll("section").forEach(section => {
    section.classList.add("fade-in");
    observer.observe(section);
});

// ================= DATA =================
const destinations = [
    {
        name: "Maldives",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        desc: "Crystal clear water and luxury resorts."
    },
    {
        name: "Paris",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
        desc: "City of love and Eiffel Tower."
    },
    {
        name: "Bali",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        desc: "Tropical paradise with culture."
    },
    {
        name: "Dubai",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
        desc: "Luxury lifestyle and skyscrapers."
    }
];

const packages = [
    {
        name: "Maldives Luxury",
        price: "₹1,50,000",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        rating: 5
    },
    {
        name: "Paris Romantic",
        price: "₹1,20,000",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
        rating: 4
    },
    {
        name: "Bali Escape",
        price: "₹90,000",
        image: "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
        rating: 4
    },
    {
        name: "Dubai Adventure",
        price: "₹80,000",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
        rating: 5
    }
];

// ================= LOAD DESTINATIONS =================
function loadDestinations() {
    const grid = document.getElementById("destinations-grid");

    destinations.forEach(dest => {
        grid.innerHTML += `
            <div class="destination-card">
                <img src="${dest.image}" class="card-img">
                <div class="card-content">
                    <h3 class="card-title">${dest.name}</h3>
                    <p class="card-text">${dest.desc}</p>
                </div>
            </div>
        `;
    });
}

// ================= LOAD PACKAGES =================
function loadPackages(data = packages) {
    const grid = document.getElementById("packages-grid");
    grid.innerHTML = "";

    data.forEach(pkg => {
        let stars = "";
        for (let i = 0; i < pkg.rating; i++) {
            stars += `<i class="fas fa-star"></i>`;
        }

        grid.innerHTML += `
            <div class="package-card">
                <img src="${pkg.image}" class="card-img">
                <div class="card-content">
                    <h3 class="card-title">${pkg.name}</h3>
                    <p class="card-price">${pkg.price}</p>
                    <div class="rating">
                        <div class="stars">${stars}</div>
                    </div>
                </div>
            </div>
        `;
    });
}

// ================= SEARCH =================
function searchPackages() {
    const destination = document.getElementById("destination").value;

    if (destination === "Destination") {
        alert("Select a destination first!");
        return;
    }

    const filtered = packages.filter(pkg =>
        pkg.name.toLowerCase().includes(destination.toLowerCase())
    );

    loadPackages(filtered);
}

// ================= GALLERY =================
function loadGallery() {
    const gallery = document.querySelector(".gallery-grid");

    const images = [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
        "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
        "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
        "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9"
    ];

    images.forEach(img => {
        const imageElement = document.createElement("img");
        imageElement.src = img;
        imageElement.classList.add("gallery-item");

        // LIGHTBOX CLICK EFFECT
        imageElement.addEventListener("click", () => {
            openLightbox(img);
        });

        gallery.appendChild(imageElement);
    });
}

// ================= LIGHTBOX =================
function openLightbox(src) {
    const overlay = document.createElement("div");
    overlay.style.position = "fixed";
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "rgba(0,0,0,0.9)";
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.zIndex = 9999;

    const img = document.createElement("img");
    img.src = src;
    img.style.maxWidth = "90%";
    img.style.maxHeight = "90%";
    img.style.borderRadius = "10px";

    overlay.appendChild(img);

    overlay.addEventListener("click", () => {
        document.body.removeChild(overlay);
    });

    document.body.appendChild(overlay);
}

// ================= CONTACT FORM =================
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;

    // fake delay like real website
    setTimeout(() => {
        alert(`Thanks ${name}, we will contact you soon 🚀`);
        this.reset();
    }, 500);
});

// ================= INIT =================
window.addEventListener("DOMContentLoaded", () => {
    loadDestinations();
    loadPackages();
    loadGallery();
});