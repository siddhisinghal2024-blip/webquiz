let products = [];


fetch("https://dummyjson.com/products")
.then(function(res){
    return res.json();
})
.then(function(res){
    products = res.products;
    display(products);
});

function display(arr){
    let table = document.getElementById("body");
    table.innerHTML = "";

    for(let i=0; i<arr.length; i++){
        let p = arr[i];

        table.innerHTML += "<tr>" +
            "<td>" + p.id + "</td>" +
            "<td>" + p.title + "</td>" +
            "<td>" + p.category + "</td>" +
            "<td>" + p.price + "</td>" +
            "<td>" + p.rating + "</td>" +
            "<td>" + p.stock + "</td>" +
            "<td>" + (p.brand ? p.brand : "N/A") + "</td>" +
            "<td>" + (p.stock > 0 ? "In Stock" : "Out of Stock") + "</td>" +
        "</tr>";
    }
}

function low(){
    products.sort(function(a,b){
        return a.price - b.price;
    });
    display(products);
}


function high(){
    products.sort(function(a,b){
        return b.price - a.price;
    });
    display(products);
}