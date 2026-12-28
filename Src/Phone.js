function normalizePhone(input) {
  let phone = String(input).replace(/[\s-]/g, "");

  if (phone.startsWith("+91")) {
    phone = phone.slice(3);
  } else if (phone.startsWith("91") && phone.length === 12) {
    phone = phone.slice(2);
  } else if (phone.startsWith("0") && phone.length === 11) {
    phone = phone.slice(1);
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    throw new Error("Invalid Indian mobile number");
  }

  return phone;
}

module.exports = { normalizePhone };
