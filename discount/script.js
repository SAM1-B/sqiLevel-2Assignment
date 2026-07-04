



let show= document.getElementById('show');

const calculateDiscount=()=>{
let amount= document.getElementById('amount').value;
let discount= document.getElementById('discount').value;

let discountedAmount= Number(discount/100) * Number(amount);
let newAmount = Number(amount) -   discountedAmount;
// console.log(discountedAmount);
// console.log(newAmount);

show.innerHTML=`The new amount is ${newAmount}`;


}