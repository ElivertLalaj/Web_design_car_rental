
const params = new URLSearchParams(window.location.search);
const brand = params.get("brand");

const title = document.querySelector(".banner h1");
const container = document.getElementById("vehicles-container");


const cars = {

    mercedes: [
        { name: "A-Class", fuel: "Petrol", doors: 4, price: "$70", img: "images/a-class.webp", desc: "Compact luxury city car." },
        { name: "C-Class", fuel: "Petrol", doors: 4, price: "$90", img: "images/c-class.jpg", desc: "Balanced luxury sedan." },
        { name: "CLS", fuel: "Diesel", doors: 4, price: "$120", img: "images/cls.jpg", desc: "Elegant coupe sedan." },
        { name: "G-Wagon", fuel: "Diesel", doors: 4, price: "$250", img: "images/g-wagon.jpg", desc: "Luxury off-road SUV." }
    ],

    bmw: [
        { name: "1 Series", fuel: "Petrol", doors: 4, price: "$55", img: "images/1-seria.jpg", desc: "Compact hatchback." },
        { name: "3 Series", fuel: "Petrol", doors: 4, price: "$65", img: "images/3-serie.jpg", desc: "Sport sedan." },
        { name: "5 Series", fuel: "Diesel", doors: 4, price: "$110", img: "images/5-serie.jpg", desc: "Executive sedan." },
        { name: "X5", fuel: "Diesel", doors: 4, price: "$150", img: "images/x5.jpg", desc: "Luxury SUV." }
    ],

    audi: [
        { name: "A3", fuel: "Petrol", doors: 4, price: "$60", img: "images/a3.jpg", desc: "Compact premium car." },
        { name: "A4", fuel: "Petrol", doors: 4, price: "$75", img: "images/a4.jpg", desc: "Elegant sedan." },
        { name: "A6", fuel: "Diesel", doors: 4, price: "$120", img: "images/a6.jpg", desc: "Luxury executive car." },
        { name: "Q7", fuel: "Diesel", doors: 4, price: "$160", img: "images/q7.jpg", desc: "Large SUV." }
    ],

    lamborghini: [
        { name: "Huracan", fuel: "Petrol", doors: 2, price: "$500", img: "images/Huracan.jpg", desc: "Supercar speed." },
        { name: "Aventador", fuel: "Petrol", doors: 2, price: "$700", img: "images/Aventador.jpg", desc: "V12 monster." },
        { name: "Urus", fuel: "Petrol", doors: 4, price: "$600", img: "images/Urus.jpg", desc: "Super SUV." },
        { name: "Gallardo", fuel: "Petrol", doors: 2, price: "$450", img: "images/Gallardo.jpg", desc: "Classic Lambo." }
    ],

    volvo: [
        { name: "S60", fuel: "Petrol", doors: 4, price: "$70", img: "images/S60.jpg", desc: "Safe sedan." },
        { name: "S90", fuel: "Diesel", doors: 4, price: "$110", img: "images/S90.jpg", desc: "Luxury comfort." },
        { name: "XC60", fuel: "Hybrid", doors: 4, price: "$130", img: "images/XC60.jpg", desc: "Modern SUV." },
        { name: "XC90", fuel: "Hybrid", doors: 4, price: "$160", img: "images/XC90.jpg", desc: "Premium SUV." }
    ]
};

if (brand && cars[brand] && container) {

    title.textContent = brand.charAt(0).toUpperCase() + brand.slice(1) + " Class";

    container.innerHTML = "";

    cars[brand].forEach(car => {

        container.innerHTML += `
        <div class="vehicle-row">

            <div class="vehicle-card">
                <img src="${car.img}">
            </div>

            <div class="vehicle-info">

                <h2>${car.name}</h2>

                <div class="specs">
                    <span>⛽ Fuel: ${car.fuel}</span>
                    <span>🚪 Doors: ${car.doors}</span>
                </div>

                <div class="price">${car.price} / day</div>

                <p class="desc">${car.desc}</p>

                <button class="book-btn"
                    onclick="openBooking('${brand}', '${car.name}', '${car.price}', '${car.img}')">
                    Book Now
                </button>

            </div>

        </div>
        `;
    });
}


if (document.getElementById("bookingModal")) {

    let basePrice = 0;

    const modal = document.getElementById("bookingModal");
    const start = document.getElementById("startDate");
    const end = document.getElementById("endDate");
    const priceField = document.getElementById("carPrice");


    window.openBooking = function(carClass, carName, price, img) {

        modal.style.display = "flex";

        window.selectedCarImg = img;

        document.getElementById("carClass").value = carClass;
        document.getElementById("carName").value = carName;

        basePrice = parseInt(price.replace(/\D/g, ""));
        priceField.value = " $" + basePrice + " / day";

        start.value = "";
        end.value = "";
    };


    function updatePrice() {

        if (!start.value || !end.value) return;

        let startDate = new Date(start.value);
        let endDate = new Date(end.value);

        if (endDate <= startDate) return;

        let days = (endDate - startDate) / (1000 * 60 * 60 * 24);

        let total = days * basePrice;

        priceField.value = " $" + total + " total (" + days + " days)";
    }

    start.addEventListener("change", updatePrice);
    end.addEventListener("change", updatePrice);


    window.closeBooking = function() {
        modal.style.display = "none";
    };

    window.saveBooking = function() {

        const carClass = document.getElementById("carClass").value;
        const carName = document.getElementById("carName").value;
        const carPrice = document.getElementById("carPrice").value;
        const startDate = document.getElementById("startDate").value;
        const endDate = document.getElementById("endDate").value;
        const carImg = window.selectedCarImg;

        if (!carClass || !carName || !carPrice || !startDate || !endDate) {
            alert("Fill all fields!");
            return;
        }

        let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

        const isBooked = bookings.some(b =>
            b.name === carName &&
            !(endDate <= b.startDate || startDate >= b.endDate)
        );

        if (isBooked) {
            alert("❌ This car is already booked for these dates!");
            return;
        }

        const booking = {
            id: Date.now(),
            class: carClass,
            name: carName,
            price: carPrice,
            startDate,
            endDate,
            img: carImg
        };

        bookings.push(booking);
        localStorage.setItem("bookings", JSON.stringify(bookings));

        alert("✅ Booking saved!");
        modal.style.display = "none";
    };
        modal.style.display = "none";

}