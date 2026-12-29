const assert = require("node:assert/strict");
const { calculatePrice } = require("../src/pricing");
const { normalizePhone } = require("../src/phone");
const { isValidSlot } = require("../src/slots");

assert.equal(calculatePrice("box-cricket", 17, "Thursday"), 140000);
assert.equal(normalizePhone("+919876543210"), "9876543210");
assert.equal(isValidSlot("Saturday", 23), true);
assert.equal(isValidSlot("Sunday", 23), false);

console.log("Booking tests passed!");
