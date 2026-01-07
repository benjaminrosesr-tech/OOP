class Payment {
  constructor(payerName, amount, Method, date) {
    this.payerName = payerName;
    this.amount = amount;
    this.Method = Method;
    this.date = date;
  }
  getSummary() {
    console.log(
      `Payment class: ${this.payerName}, ${this.amount}, ${this.Method}, ${this.date} Payment was Made`
    );
  }
  isLargePayment() {
    console.log(this.amount > 100);
  }
}

let payment1 = new Payment("Amy", 50, "Credit Card", "2025-01-01");
let payment2 = new Payment("John", 150, "PayPal", "2025-01-03");
let payment3 = new Payment("Sarah", 200, "Debit Card", "2025-01-05");

console.log (`${payment1.payerName} ${payment1.amount} ${payment1.Method} ${payment1.date}`)
console.log (`${payment2.payerName} ${payment2.amount} ${payment2.Method} ${payment2.date}`)
console.log (`${payment3.payerName} ${payment3.amount} ${payment3.Method} ${payment3.date}`)