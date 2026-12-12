//Day: logical Operators

let customerAge = 25;
let customerMoney = 500000;
let productPrice = 450000;
let productAvailable = true;

let canPurchase = 
    customerAge >= 18 &&
    customerMoney >= productPrice &&
    productAvailable;

console.log("Customer can purchase:", canPurchase);

//Payment option

let hasCash = false;
let hasBankCard = true;

let canPay = hasCash || hasBankCard;
let canAfford = customerMoney >= productPrice;

console.log("Product unavailable:", !productAvailable);
console.log("Can customer afford:", canAfford);