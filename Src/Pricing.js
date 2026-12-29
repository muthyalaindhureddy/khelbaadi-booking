function calculatePrice(sport, startHour, day, isSpecialDate = false) {
  let price;

  if (sport === "box-cricket") {
    if (startHour >= 6 && startHour <= 16) {
      price = 80000;
    } else if (startHour >= 17 && startHour <= 22) {
      price = 140000;
    } else if (startHour === 23) {
      price = 100000;
    } else {
      throw new Error("Invalid booking time");
    }
  } else if (sport === "football") {
    if (startHour >= 6 && startHour <= 16) {
      price = 100000;
    } else if (startHour >= 17 && startHour <= 22) {
      price = 160000;
    } else if (startHour === 23) {
      price = 100000;
    } else {
      throw new Error("Invalid sport or booking time");
    }
  } else {
    throw new Error("Invalid sport");
  }

  if (day === "Saturday" || day === "Sunday" || isSpecialDate) {
    price += 20000;
  }

  return price;
}

module.exports = { calculatePrice };
