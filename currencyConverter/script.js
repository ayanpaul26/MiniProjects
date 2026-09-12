const amount = document.querySelector("#amount");
const fromCurrency = document.querySelector("#fromCurrency");
const toCurrency = document.querySelector("#toCurrency");
const convertBtn = document.querySelector("#convertBtn");
const result = document.querySelector("#result");

convertBtn.addEventListener("click", async () => {
  const amountValue = Number(amount.value);
  const from = fromCurrency.value;
  const to = toCurrency.value;
  
  if (amountValue <= 0) {
    result.innerText = "Please enter a valid amount";
    return;
  }

  if (from === to) {
    result.innerText = `${amountValue} ${from} = ${amountValue} ${to}`;
    return;
  }

  try {
    const url = `https://open.er-api.com/v6/latest/${from}`;
    const response = await fetch(url);
    const data = await response.json();
    const convertedAmount = data.rates[to] * amountValue;

    result.innerText = `${amountValue} ${from} = ${convertedAmount} ${to}`;
  } catch (error) {
    console.log(error);
    result.innerText = "Something went wrong. Try again.";
  }
});