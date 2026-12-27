const pricing = require("../seed/pricing.json");

function getBusFare(km) {
  // step 2
  if (km <= 0) return 0;
  const slabs = pricing.bus_fare_slabs.slabs;
  const matchedSlab = slabs.find((slab) => km <= slab.up_to_km);
  if (matchedSlab) {
    return matchedSlab.fare_inr;
  }
  return null;
}

function getAutoFare(km) {
  let pay;
  if (km <= 1) return pricing.auto.first_km_fare_inr;
  else {
    pay =
      (km - 1) * pricing.auto.per_km_after_inr + pricing.auto.first_km_fare_inr;
  }
  return Math.round(pay);
}

module.exports = { getBusFare, getAutoFare };
