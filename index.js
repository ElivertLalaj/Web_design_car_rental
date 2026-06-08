
function searchCar() {

    const location = document.getElementById("locationInput").value.toLowerCase();
    const startDate = document.getElementById("startDate").value;
    const endDate = document.getElementById("endDate").value;
    const selectedCar = document.getElementById("carSelect").value;

    const mapping = {
        mercedes: ["mercedes", "g wagon", "c class"],
        bmw: ["bmw", "x5", "3 series"],
        audi: ["audi", "a4", "q7"],
        lamborghini: ["lamborghini", "urus", "huracan"],
        volvo: ["volvo", "xc90", "xc60"]
    };

    if (selectedCar) {
        window.location.href = `vehicle.html?brand=${selectedCar}`;
        return;
    }

    for (let brand in mapping) {
        for (let keyword of mapping[brand]) {
            if (location.includes(keyword)) {
                window.location.href = `vehicle.html?brand=${brand}`;
                return;
            }
        }
    }

    if (!location && !selectedCar) {
        alert("Please select or search a car!");
        return;
    }

    alert("Car not found!");
}