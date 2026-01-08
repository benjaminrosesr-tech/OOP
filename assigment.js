class Payment {
  constructor(payerName, amount, Method, date) {
    this.payerName = payerName;
    this.amount = amount;
    this.Method = Method;
    this.date = date;
  }
  getSummary() {
    return `${this.payerName}, ${this.amount}, ${this.Method}, ${this.date} Payment was Made`;
  }

  isLargePayment() {
    let isLPayment
    isLPayment = (this.amount > 100) ? "true" : "false"
    return isLPayment
  }
}

let payment1 = new Payment("Amy", 50, "Credit Card", "2025-01-01");
let payment2 = new Payment("John", 150, "PayPal", "2025-01-03");
let payment3 = new Payment("Sarah", 200, "Debit Card", "2025-01-05");

let paymentArr = [payment1, payment2, payment3]
console.log (paymentArr.length)
for (let i = 0; i < paymentArr.length; i++) {
  console.log (paymentArr[i].getSummary())
}



