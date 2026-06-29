 let product=JSON.parse(localStorage.getItem("product"));
 console.log(product);
 if (!product){
        document.querySelector(".image").innerHTML=`
         <img src='https://cdn.amasty.com/media/amasty/blog/cache/4/0/915/433/404-examples_1_.png'>
            <h3>ERROR404</h3>`
         
 }else{
      let url=`https://dummyjson.com/products/${product.id}`;
     fetch(url)
     .then((res)=>{
        return res.json();
     })
     .then((data)=>{

        let outer=document.createElement("div");
       outer.id="outer";
       let card=  document.querySelector(".image").innerHTML=
         `
        <div class="card">
         <div class="left">
         <img src=${data.images} alt="ERROR404">
    
         </div>
         <div class="right">               
         <h3>${data.title}</h3>
         <h3 class="p">Dis count:${data.discountPercentage}%</h3>
         <h3 class="p">Rating:${data.rating}⭐</h3>
         <h3 class="p-1">Stock left:${data.stock}</h3>
         <p class="p">${data.description}</p>
         <h4 class="price">Price:${Math.ceil(data.price*95)}/-</h4>
         <div class="btn">
         <button id="addCart">Buy Now</button>
         </div>
         
         </div>
        </div>
         
         `;
        outer.append("card");
        
      let addBtn = document.getElementById("addCart");

addBtn.onclick = () => {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let exist = cart.find(item => item.id === data.id);

    if (exist) {
        alert("Product already added to cart.");
        return;
    }

    cart.push(data);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added Successfully");
};
         


   
         })
         
         .catch((err)=>{
            console.log(err);
         })
        }

