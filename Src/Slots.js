function getSlots(day, openingHour = 6, closingHour = 23) {
  if (day === "Friday" || day === "Saturday") {
    closingHour = 24;
  }

  const slots = [];

  for (let hour = openingHour; hour < closingHour; hour++) {
    slots.push(`${String(hour).padStart(2, "0")}:00`);
  }

  return slots;
}

module.exports = { getSlots };
