const { getBusFare, getAutoFare } = require("./fares");

console.log(getBusFare(3), getBusFare(3.1), getBusFare(16.3), getBusFare(80));
console.log(getAutoFare(0.5), getAutoFare(1), getAutoFare(17.2));
