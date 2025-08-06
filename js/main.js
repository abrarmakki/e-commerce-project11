let category_nav_list = document.querySelector(".category_nav_list")

function open_cate_list(){
    category_nav_list.classList.toggle("active") 
}

var favorite =document.querySelector(".favorite")
function open_favorite(){
    favorite.classList.toggle("active")
}


var cart =document.querySelector(".cart")

function open_cart(){
     cart.classList.toggle("active")
}



fetch('products.json')
.then(Response =>Response.json())
.then(data =>{

const addToCartyButtons =document.querySelectorAll(".add_button_cart")

addToCartyButtons.forEach(button =>{
    
    button.addEventListener("click",(event)=>{

        const productId=event.target.getAttribute('data-id')
        const selectedproduct= data.find(product => product.id == productId)

        add_to_cart(selectedproduct)

        const allmatchingbuttons =document.querySelectorAll(`.add_button_cart[data-id="${productId}"]`)

        allmatchingbuttons.forEach(btn =>{
            btn.classList.add("active")
            btn.innerHTML =` <i class="fa-solid fa-cart-shopping"></i>Item in cart</span>`
        })
    })
})
})

function add_to_cart(product){
 
    let cart=JSON.parse(localStorage.getItem('cart')) ||[]
    cart.push({... product,quantity:1})
    localStorage.setItem('cart',JSON.stringify(cart))
    
    update_cart()
}

function update_cart(){
    
    const cartItemsContainer = document.getElementById("cart_item")
    

    const cart = JSON.parse(localStorage.getItem('cart')) || []

    const checkout_items=document.getElementById("checkout_items")


    if(checkout_items){
        checkout_items.innerHTML=""
    }

    var totalprice = 0
    var totalcount = 0

    cartItemsContainer.innerHTML = "";

    cart.forEach((item , index ) => {

        let total_price = item.price * item.quantity;

        totalprice += total_price
        totalcount += item.quantity

      
        cartItemsContainer.innerHTML += `
        
        <div class="item_cart">
                <img src="${item.img}" alt="">
    
                <div class="content">
                    <h4>${item.name}</h4>
                    <p class="Price_cart">$${total_price}</p>
                    <div class="quantity_control">
                        <button class="decrease_quantity" data-index="${index}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="increase_quantity" data-index="${index}">+</button>
    
                    </div>
                </div>
    
    
                <button class="delete_item"  data-index ="${index}"><i class="fa-solid fa-trash"></i></button>
            </div>


           
        
        `

        if(checkout_items){

            checkout_items.innerHTML +=`
            
            
             <div class="item_cart">

                            <div class="img_name">
                                <img src="${item.img}">
                            

                            <div class="content">
                            <h4>${item.name}</h4>
                            <p class="price_cart">$${total_price}</p>

                            <div class="quantity_control">
                                <button class="decrease_quantity" data-index="${index}">-</button>
                                <span class="quantity">${item.quantity}</span>
                                <button class="increase_quantity" data-index="${index}">+</button>
                            </div>
                        </div>
                        </div>

                        <button class="delete_item"  data-index ="${index}"><i class="fa-solid fa-trash"></i></button>


                    </div>
            
            
            
            
            
            `

        }
        
        



    })

    const pric_cart_total = document.querySelector('.price_total')

    const count_item_header =document.querySelector('.count_item')

    const count_item_cart =document.querySelector('.count_item_cart')


    pric_cart_total.innerHTML =`$${totalprice}`

    count_item_cart.innerHTML = totalcount
    count_item_header.innerHTML = totalcount

    if(checkout_items){

        const subtotalch=document.querySelector(".subtotal_checkout")
        const totalch=document.querySelector(".toatl_checkout")

        subtotalch.innerHTML =`$${totalprice}`
        totalch.innerHTML =`$${totalprice +5}`
        

    }


    const incressbutton = document.querySelectorAll(".increase_quantity")
    const dencressbutton = document.querySelectorAll(".decrease_quantity")



    incressbutton.forEach(button =>{


        button.addEventListener("click" , (Event)=>{
            const itemindex =Event.target.getAttribute("data-index")
            incresequantity(itemindex)
        })


    })

    
    dencressbutton.forEach(button =>{


        button.addEventListener("click" , (Event)=>{
            const itemindex =Event.target.getAttribute("data-index")
            dencresequantity(itemindex)
        })


    })





const deletebuttton = document.querySelectorAll('.delete_item')
deletebuttton.forEach(button =>{

    button.addEventListener('click',(Event) =>{

        const itemindex =Event.target.closest('button').getAttribute('data-index')

        rowfromcart(itemindex)

    })

})


}




function incresequantity(index){

    let cart = JSON.parse(localStorage.getItem('cart')) || []
    cart[index].quantity += 1

    localStorage.setItem('cart' ,JSON.stringify(cart))
    update_cart()
}


function dencresequantity(index){

    let cart = JSON.parse(localStorage.getItem('cart')) || []

    if(cart[index].quantity > 1){
    cart[index].quantity -= 1}

    localStorage.setItem('cart' ,JSON.stringify(cart))
    update_cart()
}





function rowfromcart(index){

    const cart = JSON.parse(localStorage.getItem('cart')) || []

    const removproduct =cart.splice(index ,1)[0]
    localStorage.setItem('cart', JSON.stringify(cart))
    update_cart()

    updatebuttonstate (removproduct.id)
}

function updatebuttonstate(productId){

    const allmatchingbuttons =document.querySelectorAll(`.add_button_cart[data-id="${productId}"]`)
    allmatchingbuttons.forEach(button =>{

        button.classList.remove('active');
        button.innerHTML =` <i class="fa-solid fa-cart-shopping"></i>add to cart</span>`
         
    })
}

update_cart()