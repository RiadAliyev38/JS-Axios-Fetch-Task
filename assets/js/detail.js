const API_URL = "https://northwind.vercel.app/api/categories";


const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const detailCard = document.getElementById("detailCard");

async function loadDetail() {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        const data = await res.json();

        detailCard.innerHTML = `
            <h3 class="text-center">${data.name}</h3>
            <p><strong>Description:</strong> ${data.description}</p>
            <p><strong>ID:</strong> ${data.id}</p>
        `;
    } catch (error) {
        detailCard.innerHTML = `
            <h4 class="text-danger">Xəta baş verdi. Məlumat yoxdur.</h4>
        `;
    }
}

loadDetail();
