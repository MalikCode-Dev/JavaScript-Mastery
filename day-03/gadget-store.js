let productName = "Laptop";
let productPrice = 450000;
let customerMoney = 500000;
let productStock = 5;

if(productStock <= 0){
    console.log("Sorry, this product is out of stock.");
}else if(customerMoney >= productPrice){
    console.log("Product:", productName);
    console.log("Purchase successful!");
    console.log("Your change: ", productPrice - customerMoney);
}else {
    console.log("Insufficient funds!");
    console.log("You need:", productPrice - customerMoney, "more.");
}