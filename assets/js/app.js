const API_URL = "https://northwind.vercel.app/api/categories";
const container = document.getElementById("cardsContainer");
const form = document.getElementById("categoryForm");

async function fetchCategories() {
    const res = await fetch(API_URL);
    const data = await res.json();
    renderCards(data);
}

function renderCards(categories) {
    container.innerHTML = "";
    categories.forEach(cat => createCard(cat));
}

function createCard(cat) {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-3";

    col.innerHTML = `
        <div class="card shadow-sm h-100">
            <div class="card-body">
                <h5 class="card-title">${cat.name}</h5>
                <p class="card-text">${cat.description}</p>
                <div class="d-flex justify-content-between">
                    <a href="detail.html?id=${cat.id}" class="btn btn-info btn-sm">Detail</a>
                    <button class="btn btn-danger btn-sm" onclick="deleteCategory(${cat.id}, this)">Delete</button>
                </div>
            </div>
        </div>
    `;

    container.appendChild(col);
}

async function deleteCategory(id, btn) {
    if (!confirm("Silmek istədiyinizə əminsiniz?")) return;

    await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    btn.closest(".col-md-4").remove();
}

form.addEventListener("submit", async e => {
    e.preventDefault();

    const newCat = {
        name: document.getElementById("name").value,
        description: document.getElementById("description").value
    };

    const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newCat)
    });

    const created = await res.json();
    createCard(created);
    form.reset();
});

fetchCategories();
