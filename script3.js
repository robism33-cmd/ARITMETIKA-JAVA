//if,else ir else if
// if-patikrina salyga(true/false)
// else-vykdomas tada kai if salyga yra false
// else if- tikrinama papildoma salyga jei ankstesniame buvo false
const age = 17;
if (age >= 18) {
  console.log("tu esi pilnametis");
} else {
  console.log("tu esi nepilnametis");
}
const temperatura = 30;
if (temperatura >= 30) {
  console.log("Valgyk ledus");
} else {
  console.log();
}
//   uzduotis 1
const numb1 = 58;
if (numb1 % 2 === 0) {
  console.log("Skaicius lyginis");
} else {
  console.log("Skaicius nelyginis");
}

// Uzduotis 2
const numb2 = 456;
if (numb2 % 7 === 0) {
  console.log("Skaicius dalus septyniems");
} else {
  console.log("Skaicius nesidalina is septyniu");
}

// Uzduotis 3
const patch = "./script.js";
if (patch.endsWith(".js")) {
  console.log("java script failas");
} else {
  console.log("kitokio formato failas");
}
// else if salyga
const pazymys = 8;
if (pazymys >= 8) {
  console.log("Sveikinu amazing");
} else if (pazimys >= 7) {
  console.log("neblogai");
} else if (pazimys >= 5) {
  console.log("patenkinamas");
} else {
  console.log(".....");
}
console.log("toliau");
const skaicius = 1;
if (skaicius === 1) {
  console.log("sakaicius yra 1");
} else if (skaicius === 2) {
  console.log("sakaicius yra 2");
} else "skaicius neatitinka jokio kriterijaus";

const vardas = "Edgaras";
console.log(vardas.includes("gar"));

console.log(vardas.startsWith("e"));

// Ketvirta uzduotis
console.log("Ketvirta uzduotis");
const number3 = 72,
  number4 = 59,
  number5 = 123;
if (number3 > number4) {
  console.log("Pirmas skaicius didesnis uz antra");
} else if (number4 > number5) {
  console.log("antras skaicius didesnis uz trecia");
} else if (number5 > number3) {
  console.log("trecias skaicius didesnis uz pirma");
}
if (number3 === number4) {
  console.log("pirmi du skaiciai lygus");
} else if (number4 === number5) {
  console.log("paskuitiniai du skaiciai lygus");
} else if (number3 === 0) {
  console.log("Pirmas sakicius lygus nuliui");
}
if (number4 < 0) {
  console.log("antras skaicius neigiamas");
} else if (number5 >= 0) {
  console.log("Trecias skaicius teigiamas");
} else console.log("Ketvirtos uzduoties pabaiga");

// Penkta uzduotis
console.log("Penkta uzduotis");
const mark = 8;
if (mark === 10) {
  console.log("Puiku");
} else if (mark >= 9) {
  console.log("Labai gerai");
} else if (mark >= 7) {
  console.log("Gerai");
} else if (mark >= 5) {
  console.log("Patenkinamai");
} else if (mark < 5) {
  console.log("Egzaminas neislaikytas");
} else {
  console.log("Penktos uzduoties pabaiga");
}

// Vienas pipiras
const weight = 3.2;
let price = null;
if (weight <= 1) {
  price = 3;
  console.log("Pirkinio kaina: " + price + " €");
} else if (weight > 1 && weight <= 3) {
  price = 5;
  console.log("Pirkinio kaina: " + price + " €");
} else if (weight > 3 && weight <= 5) {
  price = 5;
  console.log("Pirkinio kaina: " + price + " €");
} else if (weight > 5) {
  price = 10;
  console.log("Pirkinio kaina: " + price + " €");
} else console.log("Jus nepasirinkote pirkinio svaorio bandykite dar karta");

//Du pipirai
const sleepHours = 6.5;
let sleepStatus = "";
if (sleepHours < 5) {
  sleepStatus = "Labai prastas miegas";
} else if (sleepHours < 7 && sleepHours >= 5) {
  sleepStatus = "Miego siek tiek per mazai";
} else if (sleepHours > 9) {
  sleepStatus = "Puikus miego kiekis";
} else if (sleepHours > 9) {
  sleepStatus = "Gal siek tiek per daug miego";
}
console.log("Miego įvertinimas: ", sleepStatus);

// Trys pipirai
const usedKwh = 250;
let totalCost = 0;
if (usedKwh <= 100) {
  totalCost = usedKwh * 0.18;
} else if (usedKwh > 100 && usedKwh <= 300) {
  totalCost = usedKwh * 0.22;
} else if (usedKwh > 300) {
  totalCost = usedKwh * 0.27;
}
console.log("Elektros sąskaita: " + totalCost + " €");

// Ketvirta uzduotis trys pipirai
const roomTemp = 26;
let action = "";
let temperatureDifference = 0;
if (roomTemp < 18) {
  temperatureDifference = 20 - roomTemp;
  action = "Įjungti šildymą";
} else if (roomTemp >= 18 && roomTemp <= 24) {
  temperatureDifference = 24 - roomTemp;
  action = "Temperatūra normoje";
} else if (roomTemp > 24) {
  temperatureDifference = roomTemp - 22;
  action = "Įjungti vėsinimą";
}
console.log("Temperatūros pokytis: ", temperatureDifference);
console.log("Paskutines uzduotuies Pabaiga");
// switch leidzia patogiai patikrinti viena reiksme ir pagal ja pasirinkti tinkama buda
const day = "Pirmadienis";
switch (day) {
  case "pirmadienis":
    console.log("Siandien yra pirmadienis");
    break;
  case "antradienis":
    console.log("Siandien yra antradienis");
    break;
  default:
    console.log("deje tokia diena neegzistuoja");
}
const grade1 = 5;
switch (grade1) {
  case 10:
    console.log("Sveikinu gavai 10");
    break;
  case 9:
  case 8:
    console.log("Saunuolis");
    break;
  default:
    console, log("labai blogai");
}
// function countGradeForStudent
