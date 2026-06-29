let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartDiv = document.getElementById("cart");

let total = 0;

document.getElementById("items").innerText = cart.length;

cart.forEach((item,index)=>{

    total += item.price;

    let card = document.createElement("div");
    card.className="card";

    card.innerHTML=`

    <img src="${item.thumbnail}">

    <div class="right">

        <h2>${item.title}</h2>

        <h3>₹ ${Math.ceil(item.price*95)}</h3>

        <p>${item.description}</p>

        <button onclick="removeItem(${index})">
        Remove
        </button>

    </div>

    `;

    cartDiv.append(card);

});

document.getElementById("total").innerText=Math.ceil(total*95);

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    location.reload();

}