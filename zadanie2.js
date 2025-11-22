//Zadanka

//Discount Calculate

const price = 100;
const disc = 0.2;

function calculateDiscountedPrice(price, disc) {
    return price - (price * disc);
}

const ChangedPrice = calculateDiscountedPrice(price, disc);

console.log(ChangedPrice); 