fetch('products.json')
.then(Response =>Response.json())
.then(data=>{
    
    const cart=JSON.parse(localStorage.getItem('cart')) || []
    
    const swiper_women=document.getElementById("swiper_women")
    const swiper_men=document.getElementById("swiper_men")
    const swiper_kids=document.getElementById("swiper_kids")
    const swiper_items_sale=document.getElementById("swiper_items_sale")

    data.forEach(product =>{
        if(product.old_price){

            const isincart =cart.some(cartitem => cartitem.id === product.id)

            const percent_dise=Math.floor((product.old_price - product.price)/ product.old_price*100)
            swiper_items_sale.innerHTML+=`
            
             <div class="swiper-slide prodect">
                    <span class="sale_present">${percent_dise}%</span>

                    <div class="img_prodect">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>

                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>

                    <p class="name_prodect"><a href="#">${product.name}</a></p>

                         <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old_price">$${product.old_price}</p>
                         </div>
                         <div class="icons">

                            <span class="add_button_cart ${isincart ? 'active' :''} " data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${isincart ? 'item in cart' :'add to cart'} 
                            </span>

                            <span class="icon_favorite_prodect">
                                <i class="fa-solid fa-heart"></i>
                            </span>
                         </div>


                </div>

            
            `
        }
    })

    data.forEach(product=>{
        if(product.category == "female"){


            const isincart =cart.some(cartitem => cartitem.id === product.id)

            const percent_dise=Math.floor((product.old_price - product.price)/ product.old_price*100)
            const old_price_p= product.old_price ? `<p class="old_price">$${product.old_price}</p>` : "";
            const sel_pro=product.old_price ? `  <span class="sale_present">${percent_dise}%</span> ` : "";
            
            swiper_women.innerHTML+=`
            
             <div class="swiper-slide prodect">
             ${sel_pro}

                    <div class="img_prodect">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>

                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>

                    <p class="name_prodect"><a href="#">${product.name}</a></p>

                         <div class="price">
                            <p><span>$${product.price}</span></p>
                           ${old_price_p}
                         </div>
                         <div class="icons">

                           <span class="add_button_cart ${isincart ? 'active' :''} " data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${isincart ? 'item in cart' :'add to cart'} 
                            </span>

                            <span class="icon_favorite_prodect" >
                                <i class="fa-solid fa-heart"></i>
                            </span>
                         </div>


                </div>

            
            `
        }
    })

    data.forEach(product=>{
        if(product.category == "male"){

            const isincart =cart.some(cartitem => cartitem.id === product.id)

            const percent_dise=Math.floor((product.old_price - product.price)/ product.old_price*100)
            const old_price_p= product.old_price ? `<p class="old_price">$${product.old_price}</p>` : "";
            const sel_pro=product.old_price ? `  <span class="sale_present">${percent_dise}%</span> ` : "";
            
            swiper_men.innerHTML+=`
            
             <div class="swiper-slide prodect">
             ${sel_pro}

                    <div class="img_prodect">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>

                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>

                    <p class="name_prodect"><a href="#">${product.name}</a></p>

                         <div class="price">
                            <p><span>$${product.price}</span></p>
                           ${old_price_p}
                         </div>
                         <div class="icons">

                            <span class="add_button_cart ${isincart ? 'active' :''} " data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${isincart ? 'item in cart' :'add to cart'} 
                            </span>

                            <span class="icon_favorite_prodect">
                                <i class="fa-solid fa-heart"></i>
                            </span>
                         </div>


                </div>

            
            `
        }
    })


    data.forEach(product=>{
        if(product.category == "kids"){

            const isincart =cart.some(cartitem => cartitem.id === product.id)

            const percent_dise=Math.floor((product.old_price - product.price)/ product.old_price*100)
            const old_price_p= product.old_price ? `<p class="old_price">$${product.old_price}</p>` : "";
            const sel_pro=product.old_price ? `  <span class="sale_present">${percent_dise}%</span> ` : "";
            
            swiper_kids.innerHTML+=`
            
             <div class="swiper-slide prodect">
             ${sel_pro}

                    <div class="img_prodect">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>

                    <div class="stars">
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                        <i class="fa-solid fa-star"></i>
                    </div>

                    <p class="name_prodect"><a href="#">${product.name}</a></p>

                         <div class="price">
                            <p><span>$${product.price}</span></p>
                           ${old_price_p}
                         </div>
                         <div class="icons">

                            <span class="add_button_cart ${isincart ? 'active' :''} " data-id="${product.id}">
                                <i class="fa-solid fa-cart-shopping"></i>${isincart ? 'item in cart' :'add to cart'} 
                            </span>

                            <span class="icon_favorite_prodect">
                                <i class="fa-solid fa-heart"></i>
                            </span>
                         </div>


                </div>

            
            `
        }
    })
})