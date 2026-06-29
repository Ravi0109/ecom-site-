let url=" https://dummyjson.com/products?limit=500";
fetch(url)
.then((res)=>{
  return res.json()
})
.then((data)=>{
    // console.log(data);
    let products=data.products;

  
    let cont =document.createElement("div");
    cont.id="cont";

    let outer=document.createElement("div");
    outer.id="outer";
    // document.body.append(outer);
    document.body.appendChild(cont);

    // outer.appendChild("#outer");

//    outer.style.display = "flex";
// outer.style.justifyContent = "center";
// outer.style.flexWrap = "wrap";
// outer.style.gap = "20px";



  products.map((el)=>{
    let card=document.createElement("div");
    card.innerHTML=
    `<div class="card">
    <img src=${el.thumbnail} alt="ERROR404">
    <h3>${el.title}</h3>
    <p class="p">${el.description}</p>
    <div class="btn">
    <h4 class="price">Price:${Math.ceil(el.price*95)}/-</h4>
    <button class="button">Add to Card</button>
    </div>
    </div>
    `
    cont.append(card);
    card.style.border="2px solid black";
    card.style.textAlign="center";
    card.style.margin="10px";
    card.style.padding='10px';
    card.style.width='300px';
    card.style.borderRadius='7%';

    card.onclick=()=>{
        localStorage.setItem("product",JSON.stringify(el));
        window.location.href="index2.html";
    };
    
    let addBtn = document.getElementsByClassName(".button");

        addBtn.onclick = () => {

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            let exist = cart.find((item) => item.id === data.id);

            if (exist) {
                alert("Product already added to cart.");
                return;
            }

            cart.push(data);

            localStorage.setItem("cart", JSON.stringify(cart));

            alert("Product Added Successfully");

        };
    
    
  })

})
.catch((err)=>{
    console.log(err);
})