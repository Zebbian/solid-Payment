const TAX_RATE = 7.39;
 
function solidPayment(salary) {
  if (typeof salary !== "number" || isNaN(salary)) {
    throw new Error("salary must be a valid number.");
  }
  if (salary < 0) {
    throw new Error("salary must be a positive number.");
  }
 
  const takehomePayment = parseFloat((salary * (1 - TAX_RATE / 100)).toFixed(2));
 
  return {
    salary,
    income_tax:salary * (TAX_RATE / 100),
    tax: TAX_RATE,
    takehomePayment,
  };
}

 module.exports = { solidPayment};