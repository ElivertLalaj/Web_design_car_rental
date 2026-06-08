const carData = {
    mercedes: [
        { name: "A-Class", price: "$70" },
        { name: "C-Class", price: "$90" },
        { name: "CLS", price: "$120" },
        { name: "G-Wagon", price: "$250" }
    ],

    bmw: [
        { name: "1 Series", price: "$55" },
        { name: "3 Series", price: "$65" },
        { name: "5 Series", price: "$110" },
        { name: "X5", price: "$150" }
    ],

    audi: [
        { name: "A3", price: "$60" },
        { name: "A4", price: "$75" },
        { name: "A6", price: "$120" },
        { name: "Q7", price: "$160" }
    ],

    lamborghini: [
        { name: "Huracan", price: "$500" },
        { name: "Aventador", price: "$700" },
        { name: "Urus", price: "$600" }
    ],

    volvo: [
        { name: "S60", price: "$70" },
        { name: "XC60", price: "$130" },
        { name: "XC90", price: "$160" }
    ]
};

const carMapping = {
    mercedes: ["mercedes", "g wagon", "c class", "benz"],
    bmw: ["bmw", "x5", "3 series"],
    audi: ["audi", "a4", "q7"],
    lamborghini: ["lamborghini", "urus", "huracan"],
    volvo: ["volvo", "xc90", "xc60"]
};


const chatBox = document.getElementById("chatBox");
const input = document.getElementById("userInput");
const chatbot = document.querySelector(".chat-container");


function toggleChat() {
    chatbot.classList.toggle("active");
}

function sendMessage() {

    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user");
    input.value = "";

    setTimeout(() => {
        const reply = getResponse(text.toLowerCase());
        addMessage(reply, "bot");
    }, 400);
}

function addMessage(text, type) {

    const msg = document.createElement("div");
    msg.classList.add("message", type);
    msg.innerText = text;

    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

input.addEventListener("keydown", e => {
    if (e.key === "Enter") sendMessage();
});

function getResponse(msg) {

    msg = msg.toLowerCase();

    if (["hi", "hello", "hey"].some(w => msg.includes(w))) {
        return "Hello 👋 Welcome to DriveNow! Ask me about cars, prices or booking.";
    }

    if (
        msg.includes("all cars") ||
        msg.includes("all vehicles") ||
        msg.includes("show cars") ||
        msg.includes("show vehicles") ||
        msg.includes("see all") ||
        msg.includes("everything")
    ) {

        let result = "";

        for (let brand in carData) {

            let list = carData[brand]
                .map(c => `${c.name} (${c.price})`)
                .join(", ");

            result += `\n\n${brand.toUpperCase()}: ${list}`;
        }

        return "Here are all available cars 🚗:" + result;
    }

    for (let brand in carMapping) {
        for (let keyword of carMapping[brand]) {

            if (msg.includes(keyword)) {

                setTimeout(() => {
                    window.location.href = `vehicle.html?brand=${brand}`;
                }, 900);

                return `Showing ${brand.toUpperCase()} cars 🚗`;
            }
        }
    }

    if (msg.includes("cheap") || msg.includes("budget") || msg.includes("low price")) {

        let allCars = Object.values(carData).flat();

        let cheapest = allCars.reduce((min, car) => {
            let p = parseInt(car.price.replace(/\D/g, ""));
            let mp = parseInt(min.price.replace(/\D/g, ""));
            return p < mp ? car : min;
        });

        return `Cheapest car: ${cheapest.name} (${cheapest.price}/day) 💸`;
    }

    if (msg.includes("luxury") || msg.includes("expensive") || msg.includes("best")) {

        let allCars = Object.values(carData).flat();

        let expensive = allCars.reduce((max, car) => {
            let p = parseInt(car.price.replace(/\D/g, ""));
            let mp = parseInt(max.price.replace(/\D/g, ""));
            return p > mp ? car : max;
        });

        return `Luxury car: ${expensive.name} (${expensive.price}/day) 🚀`;
    }

    for (let brand in carData) {

        if (msg.includes(brand)) {

            let list = carData[brand]
                .map(c => `${c.name} (${c.price})`)
                .join(", ");

            return `${brand.toUpperCase()} cars: ${list}`;
        }
    }

    if (msg.includes("price")) {

        let allCars = Object.values(carData).flat();
        let prices = allCars.map(c => parseInt(c.price.replace(/\D/g, "")));

        return `Prices range from $${Math.min(...prices)} to $${Math.max(...prices)} per day 💰`;
    }

    if (msg.includes("book") || msg.includes("reserve")) {
        return "To book a car: choose a car → click 'Book Now' → select dates → confirm ✔";
    }

    if (msg.includes("features")) {
        return "Features: car browsing, booking system, availability check, and dashboard.";
    }

    if (msg.includes("project") || msg.includes("website") || msg.includes("system")) {
        return "This is a car rental system with booking, car browsing, and multiple brands 🚗";
    }

    if (msg.includes("help")) {
        return "Try asking: cheap car, luxury car, BMW, Audi, all cars, or booking 🚗";
    }

    return "I’m not sure 🤔 Try asking about cars, prices, brands or booking.";
}