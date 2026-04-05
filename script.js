console.log("JS Loaded"); 

let cartCount = 0;


fetch("https://r39tke7l32.execute-api.ap-south-1.amazonaws.com/prod/products")
.then(response => response.json())
.then(data => {

    console.log("Products API:", data);

    let products = JSON.parse(data.body);

    let output = "";

    products.forEach(product => {

        let images = {
            watch: "https://cloud-ecommerce-sitey.s3.ap-south-1.amazonaws.com/Watch.jpg",
            shoes: "https://cloud-ecommerce-sitey.s3.ap-south-1.amazonaws.com/shoes.png",
            phone: "https://cloud-ecommerce-sitey.s3.ap-south-1.amazonaws.com/mobile.png",
            laptop: "https://cloud-ecommerce-sitey.s3.ap-south-1.amazonaws.com/laptop.jpg"
        };

        let name = product.name.toLowerCase();
        let img = images[name] || "https://via.placeholder.com/150";

        output += `
        <div class="product">
            <img src="${img}" class="product-img">
            <h3>${product.name}</h3>
            <p>Price &#8377;${product.price}</p>
            <button onclick="order('${product.productId}')">Order</button>
        </div>
        `;
    });

    document.getElementById("products").innerHTML = output;

})
.catch(err => {
    console.error("Product Fetch Error:", err);
});


// ORDER FUNCTION 
function order(id){

    console.log("Clicked productId:", id);

    fetch("https://r39tke7l32.execute-api.ap-south-1.amazonaws.com/prod/order", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            productId: id,
            quantity: 1
        })
    })
    .then(response => response.json())
    .then(data => {

        console.log("Order Response:", data);

        cartCount++;
        document.getElementById("cart-count").innerText = cartCount;

        document.getElementById("popup").style.display = "flex";
    })
    .catch(error => {
        console.error("Order Error:", error);
    });

}


// 🔹 CLOSE POPUP
function closePopup(){
    document.getElementById("popup").style.display = "none";
}