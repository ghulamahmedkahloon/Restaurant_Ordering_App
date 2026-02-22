// Bismillahirahmanirahim

// Importing the menu from data.js
import {menuArray} from './data.js'

// Selecting the elements of the html
const menu = document.getElementById('menu')
const bill = document.getElementById('bill')
const card = document.getElementById('card')  // It is the form for taking the user data

// Handling the ordering of the food
document.addEventListener('click',function(e){
    let number = 0
    if(e.target.dataset.pizza){
        number = Number(e.target.dataset.pizza)
        orderPizza(number)
    }
    else if (e.target.dataset.hamburger){
        number = Number(e.target.dataset.hamburger)
        orderHamburger(number)
    }
    else if (e.target.dataset.beer) {
        number = Number(e.target.dataset.beer)
        orderBeer(number)
    }
    else if (e.target.dataset.remove) {
        removeItemFromCart(e.target.dataset.remove)
    }
    else if (e.target.id === 'order-btn'){
        paymentCard()
    }
    
})

// Logic for creating the bill
const totalBill = {}
function orderPizza(pizzaPrice){
    if ("Pizza" in totalBill){
        totalBill.Pizza += pizzaPrice
    }else {
        totalBill.Pizza = pizzaPrice
    }
    createNewBill()
}
function orderHamburger(hamburgerPrice){
    if ("Hamburger" in totalBill){
        totalBill.Hamburger += hamburgerPrice
    }else {
        totalBill.Hamburger = hamburgerPrice
    }
    createNewBill() 
}
function orderBeer(beerPrice){
    if ("Beer" in totalBill){
        totalBill.Beer += beerPrice
    } else {
        totalBill.Beer = beerPrice
    }
    createNewBill()
}

// Creating the html for the menu
let menuHtml = ''
menuArray.forEach((item)=>{
    menuHtml += 
    `
    <div class = "item">
        <p class = "item-emoji">
            ${item.emoji}
        </p>
        <div class = "item-info">
            <h2 class = "item-name">${item.name}</h2>
            <p class = "ingredients">${item.ingredients}</p>
            <p class = "price">$${item.price}</p>
        </div>
        <button class = "add-btn" data-${item.name}="${item.price}">+</button>
    </div>
    `
})
menu.innerHTML = menuHtml

// Creating the Html for bill
function createNewBill(){
   let billHtml = `
    <h2 class= "bill-heading"> Your Order </h2>
    <ul class = "cart-items-list">
` 
    Object.keys(totalBill).forEach(function(key){
        billHtml += `
        <li class = "cart-item">
            <span class = "bill-item-name"> ${key} 
                <span class = "remove-option" data-remove = ${key}>remove</span>
            </span>
            <span class = "total-price-per-item">$${totalBill[key]}</span>
        </li>
        `
    })
    
    const sum = Object.values(totalBill).reduce(function(accumulator,currentValue){
        return accumulator + currentValue
    },0)
    
    billHtml += `
    <hr class = "bill-separator">
    <li class = "cart-item">
        <span>Total price:</span>
        <span>${sum}</span>
    </li>
    <button id = "order-btn" class = "order-btn">Complete Order</button>
    </ul>
    `
    bill.innerHTML = billHtml
}


// Create Html for the payment card
function paymentCard(){
    // Creating the HTML
    let cardHtml = `
    <h2>Enter Card Details</h2>
    <input type = "text" required class = "card-field"  placeholder = "Enter your name" aria-label = "Name" pattern = "[A-Za-z\s]+" name = "username">
    <input type = "text" required class = "card-field"  inputmode = "numeric" placeholder = "Enter Card Number" pattern = "[0-9\s]{13,19}" maxlength =  "19" aria-label = "Card Number" name = "cardnumber">
    <input type = "text" required class = "card-field"  inputmode = "numeric" maxlength = "4" minlength = "3" pattern = "[0-9]{3,4}" placeholder = "Enter CVV" aria-label = "Card CVV" name = "cvv">
    <button id = "pay-btn" type = "submit" class = "pay-btn" >Pay</button>
    ` 
    card.classList.toggle('hidden')
    card.innerHTML = cardHtml
}

// Remove Item From The Cart
function removeItemFromCart(item){
    delete totalBill[item]
    createNewBill()
}

// When the card data is submitted
card.addEventListener('submit', function(event){
    event.preventDefault()
    const name = card.username.value
    // Uncomment the following lines if you need CardNumber or cvv
    // const cardNumber = card.cardnumber.value
    // const cvv = card.cvv.value
    card.classList.toggle('hidden')
    bill.innerHTML = `<p class = "confirmation">Thanks, ${name}! Your order is on its way!</p>`
})

