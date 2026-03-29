// Exercise 8: Discount Calculator with Multiple Conditions

const totalPurchase = 200;
const isMember = true;
const isVipMember = false;
const isHoliday = false;
let discount;
let rate;

if (totalPurchase > 100){
  rate = 5;
  if (totalPurchase > 250 && isMember === true){
    rate = 10;
    if (totalPurchase > 500 || isVipMember === true){
      rate = 15;
    }
  }
}
if (isHoliday){
  rate += 5;
}
