let d = [];

fetch("https://dummyjson.com/products")
.then(r => r.json())
.then(r => {
    d = r.products;
    show(d);
});

function show(a) {
    let b = document.getElementById("body");
    b.innerHTML = "";

    for (let p of a) {
        b.innerHTML += `
        <tr>
            <td>${p.id}</td>
            <td>${p.title}</td>
            <td>${p.category}</td>
            <td>${p.price}</td>
            <td>${p.rating}</td>
            <td>${p.stock}</td>
            <td>${p.brand || "N/A"}</td>
            <td>${p.stock > 0 ? "In Stock" : "Out of Stock"}</td>
        </tr>`;
    }
}

function low() {
    show(d.sort((a,b)=>a.price-b.price));
}

function high() {
    show(d.sort((a,b)=>b.price-a.price));
}