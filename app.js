// ===== 1. SETTINGS =====
const BASE_URL = " https://v6.exchangerate-api.com/v6/5e5f5537a69731df9017ac98/latest";

// currency code -> country code (used only for the flag image)
const countryList = {
  USD: "US",
  INR: "IN",
  EUR: "EU",
  GBP: "GB",
  JPY: "JP",
  AUD: "AU",
  CAD: "CA",
  CHF: "CH",
  CNY: "CN",
  AED: "AE",
  SGD: "SG",
  NZD: "NZ",
  ZAR: "ZA",
  RUB: "RU",
  BRL: "BR",
  KRW: "KR",
  MXN: "MX",
  SAR: "SA",
};

// ===== 2. ELEMENTS =====
const form = document.querySelector("#converter-form");
const amountInput = document.querySelector("#amount");
const fromSelect = document.querySelector("#from");
const toSelect = document.querySelector("#to");
const fromFlag = document.querySelector("#from-flag");
const toFlag = document.querySelector("#to-flag");
const resultMsg = document.querySelector("#result");
const swapBtn = document.querySelector("#swap");

// ===== 3. FILL THE DROPDOWNS =====
for (const code in countryList) {
  fromSelect.add(new Option(code, code, false, code === "USD"));
  toSelect.add(new Option(code, code, false, code === "INR"));
}

// ===== 4. UPDATE FLAG WHEN CURRENCY CHANGES =====
function updateFlag(select, img) {
  const countryCode = countryList[select.value];
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

fromSelect.addEventListener("change", () => updateFlag(fromSelect, fromFlag));
toSelect.addEventListener("change", () => updateFlag(toSelect, toFlag));

// ===== 5. SWAP BUTTON =====
swapBtn.addEventListener("click", () => {
  const temp = fromSelect.value;
  fromSelect.value = toSelect.value;
  toSelect.value = temp;
  updateFlag(fromSelect, fromFlag);
  updateFlag(toSelect, toFlag);
  getExchangeRate();
});

// ===== 6. GET THE EXCHANGE RATE =====
async function getExchangeRate() {
  let amount = parseFloat(amountInput.value);
  if (isNaN(amount) || amount <= 0) {
    amount = 1;
    amountInput.value = "1";
  }

  const from = fromSelect.value; // e.g. "USD"
  const to = toSelect.value;     // e.g. "INR"

  resultMsg.innerText = "Getting exchange rate...";

  try {
    // BASE_URL ends with /latest, so we add /${from}
    const url = `${BASE_URL}/${from}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const data = await response.json();

    if (data.result !== "success") {
      throw new Error(data["error-type"] || "API error");
    }

    const rate = data.conversion_rates[to];
    const total = (amount * rate).toFixed(2);
    resultMsg.innerText = `${amount} ${from} = ${total} ${to}`;
  } catch (error) {
    console.error("Exchange rate error:", error);
    resultMsg.innerText = "Something went wrong. Check your API key and try again.";
  }
}

// ===== 7. EVENTS =====
form.addEventListener("submit", (e) => {
  e.preventDefault();
  getExchangeRate();
});

window.addEventListener("load", getExchangeRate);