const table = document.getElementById("tableBody");

function loadBookings() {

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    table.innerHTML = "";

    bookings.forEach(b => {

        table.innerHTML += `
        <tr>
            <td><img src="${b.img}"></td>
            <td>${b.class}</td>
            <td>${b.name}</td>
            <td>${b.price}</td>
            <td>${b.startDate} → ${b.endDate}</td>
            <td>
                <button class="edit-btn" onclick="editBooking(${b.id})">Edit</button>
                <button class="delete-btn" onclick="deleteBooking(${b.id})">Delete</button>
            </td>
        </tr>
        `;
    });
}

function deleteBooking(id) {
    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings = bookings.filter(b => b.id !== id);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    loadBookings();
}

function editBooking(id) {
    alert("Edit feature can open modal (next step)");
}

loadBookings();