let products = [];
let users = [];

function addProduct() {
    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;

    if (!name || !price) return;

    products.push({ name, price });
    displayProducts();
}

function deleteProduct(index) {
    products.splice(index, 1);
    displayProducts();
}

function displayProducts() {
    const table = document.getElementById("productTable");
    table.innerHTML = `
        <tr>
            <th>#</th>
            <th>Name</th>
            <th>Price</th>
            <th>Action</th>
        </tr>`;

    products.forEach((p, index) => {
        const row = table.insertRow();
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${p.name}</td>
            <td>${p.price}</td>
            <td><button onclick="deleteProduct(${index})">Delete</button></td>
        `;
    });
}

function addUser() {
    const name = document.getElementById("userName").value;
    const email = document.getElementById("userEmail").value;

    if (!name || !email) return;

    users.push({ name, email });
    displayUsers();
}

function deleteUser(index) {
    users.splice(index, 1);
    displayUsers();
}

function displayUsers() {
    const table = document.getElementById("userTable");
    table.innerHTML = `
        <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
        </tr>`;

    users.forEach((u, index) => {
        const row = table.insertRow();
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td><button onclick="deleteUser(${index})">Delete</button></td>
        `;
    });
}
