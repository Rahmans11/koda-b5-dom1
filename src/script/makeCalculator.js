const mainContainer = document.createElement("div");
mainContainer.className = "main-container";

const topSection = document.createElement("section");
topSection.className = "top";

const leftDiv = document.createElement("div");
leftDiv.className = "left";
leftDiv.innerHTML = '<img src="/src/time-remaining.png" alt="clock-icon">';

const rightDiv = document.createElement("div");
rightDiv.className = "right";
rightDiv.textContent = "0";

topSection.appendChild(leftDiv);
topSection.appendChild(rightDiv);
mainContainer.appendChild(topSection);

const complexFormula = document.createElement("section");
complexFormula.className = "complex-formula";

const com1 = document.createElement("section");
com1.className = "com1";
["Rad", "Inv", "π", "e", "Ans"].forEach((text) => {
  const cell = document.createElement("div");
  cell.className = "cell";
  cell.textContent = text;
  if (text === "Rad") cell.id = "rad";
  com1.appendChild(cell);
});

const com2 = document.createElement("section");
com2.className = "com2";
["Deg", "sin", "cos", "tan", "EXP"].forEach((text) => {
  const cell = document.createElement("div");
  cell.className = "cell";
  cell.textContent = text;
  if (text === "Deg") cell.id = "deg";
  com2.appendChild(cell);
});

const com3 = document.createElement("section");
com3.className = "com3";
["x!", "In", "log", "√", "x^y"].forEach((text) => {
  const cell = document.createElement("div");
  cell.className = "cell";
  cell.textContent = text;
  com3.appendChild(cell);
});

complexFormula.appendChild(com1);
complexFormula.appendChild(com2);
complexFormula.appendChild(com3);
mainContainer.appendChild(complexFormula);

const regularFormula = document.createElement("section");
regularFormula.className = "regular-formula";

const columnsData = [
  {
    class: "reg1",
    items: ["(", "7", "4", "1", "0"],
    ids: [null, "tujuh", "empat", "satu", "nol"],
  },
  {
    class: "reg2",
    items: [")", "8", "5", "2", "."],
    ids: [null, "delapan", "lima", "dua", "titik"],
  },
  {
    class: "reg3",
    items: ["%", "9", "6", "3", "="],
    ids: [null, "sembilan", "enam", "tiga", "sama-dengan"],
  },
  {
    class: "reg4",
    items: ["CE", "÷", "×", "-", "+"],
    ids: [null, null, null, null, null],
  },
];

columnsData.forEach((colData) => {
  const column = document.createElement("section");
  column.className = colData.class;

  colData.items.forEach((item, index) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.textContent = item;
    if (colData.ids[index]) {
      cell.id = colData.ids[index];
    }
    column.appendChild(cell);
  });

  regularFormula.appendChild(column);
});

mainContainer.appendChild(regularFormula);
document.body.appendChild(mainContainer);
