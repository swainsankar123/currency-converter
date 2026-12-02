const base_url="https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const fromcurrency = document.querySelector(".from select");
const tocurrency = document.querySelector(".to select");
const amount = document.querySelector(".amount input");
const msg = document.querySelector(".msg");
const btn = document.querySelector("button");
// Add currency options
for (let select of dropdowns) {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode.toUpperCase();
        newOption.value = currCode;
        if (select.name === "from" && currCode === "usd") {
            newOption.selected = true;
        } else if (select.name === "to" && currCode === "inr") {
            newOption.selected = true;
        }
        select.append(newOption);
    }
    select.addEventListener("change", () => {
        updateFlag(select);
        updateExchangeRate();
    });
}
// Update flags
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];

    let img = element.parentElement.querySelector("img");

    img.src =` https://flagsapi.com/${countryCode}/flat/64.png`;
};
// Exchange rate function
const updateExchangeRate = async () => {
    let amtVal = Number(amount.value);

    if (amtVal < 1 || !Number.isFinite(amtVal)) {
        amtVal = 1;
        amount.value = "1";
    }

    let fromCurr = fromcurrency.value.toLowerCase();
    let toCurr = tocurrency.value.toLowerCase();

    try {
        const url =` ${base_url}/${fromCurr}.json`;
        let response = await fetch(url);
        let data = await response.json();

        let rate = data[fromCurr][toCurr];

        let finalAmount = amtVal * rate;
        console.log("url:", url);
        console.log("rate:", data[fromCurr][toCurr]);
        console.log("api data:", data);
        console.log("toCurr:", toCurr);
        console.log("fromCurr:", fromCurr);
        msg.innerText = `${amtVal} ${fromCurr.toUpperCase()} = ${finalAmount.toFixed(2)} ${toCurr.toUpperCase()}`;

    } catch (error) {
        console.log("Error:", error);
        msg.innerText = "Unable to get exchange rate";
    }
};

// Button click
btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

// Page load
window.addEventListener("load", () => {
    for (let select of dropdowns) {
        updateFlag(select);
    }

    updateExchangeRate();
});
