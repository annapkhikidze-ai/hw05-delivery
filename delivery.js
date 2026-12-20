// delivery.js - პროგრამა ითვლის შეკვეთის მიტანის საფასურს და ბეჭდავს საბოლოო შედეგს.
// Rules: მიტანა უფასოა კლუბის წევრებისთვის (isMember = true) ან 50 ლარზე მეტი/ტოლი შეკვეთისთვის. სხვა შემთხვევაში საფასურია 3 ლარი + 0.5 ლარი ყოველ კილომეტრზე.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = true;

// calculation
const baseFee = 3;
const perKmRate = 0.5;
const calculatedFee = baseFee + (distanceKm * perKmRate);

// decision
let deliveryFee;
let statusMessage;

if (isMember || orderTotal >= 50) {
  deliveryFee = 0;
  statusMessage = "მიტანა უფასოა!";
} else {
  deliveryFee = calculatedFee;
  statusMessage = `მიტანის საფასურია ${deliveryFee} ლარი.`;
}

// result
const finalTotal = orderTotal + deliveryFee;
console.log(`შეკვეთის ღირებულება: ${orderTotal} ლარი | მანძილი: ${distanceKm} კმ | ${statusMessage} სულ გადასახდელია: ${finalTotal} ლარი.`);
