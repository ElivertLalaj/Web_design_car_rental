document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("cars-container");

    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const brand = params.get("brand");

    const banner = document.querySelector(".cars-banner h1");

    if (brand && cars[brand]) {
        banner.innerText = brand.toUpperCase() + " FLEET";
    }

    const dataToShow = (brand && cars[brand])
        ? { [brand]: cars[brand] }
        : cars;

    Object.keys(dataToShow).forEach(carClass => {

        const section = document.createElement("div");
        section.classList.add("brand-section");

        const titleCard = document.createElement("div");
        titleCard.classList.add("class-card-title");
        titleCard.innerHTML = `<h2>${carClass.toUpperCase()}</h2>`;

        const grid = document.createElement("div");
        grid.classList.add("car-grid");

        dataToShow[carClass].forEach(car => {

            const card = document.createElement("div");
            card.classList.add("car-card");

            card.innerHTML = `
                <img src="${car.img}" alt="${car.name}">

                <div class="car-overlay">
                    <h3>${car.name}</h3>
                    <div class="price">${car.price} / day</div>
                    <button onclick="openBooking('${carClass}', '${car.name}', '${car.price}', '${car.img}')">
                        Book Now
                    </button>
                </div>
            `;

            grid.appendChild(card);
        });

        section.appendChild(titleCard);
        section.appendChild(grid);
        container.appendChild(section);
    });
});