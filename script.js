let price = 1.87;
let cid = [
  ['PENNY', 1.01],
  ['NICKEL', 2.05],
  ['DIME', 3.1],
  ['QUARTER', 4.25],
  ['ONE', 90],
  ['FIVE', 55],
  ['TEN', 20],
  ['TWENTY', 60],
  ['ONE HUNDRED', 100]
];
const cashInput = document.getElementById("cash");
const changeDue = document.getElementById("change-due");
const purchaseBtn = document.getElementById("purchase-btn");

const currencyUnit = [
  ["PENNY", 0.01],
  ["NICKEL", 0.05],
  ["DIME", 0.1],
  ["QUARTER", 0.25],
  ["ONE", 1],
  ["FIVE", 5],
  ["TEN", 10],
  ["TWENTY", 20],
  ["ONE HUNDRED", 100],
];

cashInput.addEventListener("keypress", (e)=>{
  if(e.key === "Enter"){
    purchaseBtn.click()
  }
});

purchaseBtn.addEventListener("click", () => {
  const cash = parseFloat(cashInput.value);
  if (!cash) {
    alert("Please enter a valid cash amount.");
    return;
  }

  if (cash < price) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }

  if (cash === price) {
    changeDue.textContent = "No change due - customer paid with exact cash";
    return;
  }

  const result = getChange(price, cash, cid);
  changeDue.textContent = result;
});

function getChange(price, cash, cid) {
  let changeNeeded = +(cash - price).toFixed(2);
  let totalCid = +cid.reduce((sum, [, amount]) => sum + amount, 0).toFixed(2);

  if (changeNeeded > totalCid) return "Status: INSUFFICIENT_FUNDS";

  if (changeNeeded === totalCid)
    return (
      "Status: CLOSED " +
      cid
        .filter(([_, amount]) => amount > 0)
        .map(([name, amount]) => `${name}: $${amount}`)
        .join(" ")
    );

  const changeArr = [];
  let reversedCid = [...cid].reverse();

  for (let i = 0; i < reversedCid.length; i++) {
    let coinName = reversedCid[i][0];
    let coinTotal = reversedCid[i][1];
    let coinValue = currencyUnit.find(([n]) => n === coinName)[1];
    let amountToReturn = 0;

    while (changeNeeded >= coinValue && coinTotal > 0) {
      changeNeeded = +(changeNeeded - coinValue).toFixed(2);
      coinTotal = +(coinTotal - coinValue).toFixed(2);
      amountToReturn += coinValue;
    }

    if (amountToReturn > 0) changeArr.push([coinName, amountToReturn]);
  }

  if (changeNeeded > 0) return "Status: INSUFFICIENT_FUNDS";

  return (
    "Status: OPEN " +
    changeArr.map(([name, amount]) => `${name}: $${amount}`).join(" ")
  );
}