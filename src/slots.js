function getClosingHour(day) {
  if (day === "Friday" || day === "Saturday") {
    return 24;
  }

  return 23;
}

function isValidSlot(day, startHour) {
  return Number.isInteger(startHour) &&
    startHour >= 6 &&
    startHour < getClosingHour(day);
}

module.exports = { getClosingHour, isValidSlot };
