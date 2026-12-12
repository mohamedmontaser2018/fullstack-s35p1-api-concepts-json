// Array Of Objects: each row of the table becomes one object
var products = [
  { id: 1, name: "a", quantity: 5 },
  { id: 2, name: "b", quantity: 15 },
  { id: 3, name: "c", quantity: 25 },
  { id: 4, name: "d", quantity: 35 }
];

document.getElementById("code").textContent = "var products = " + JSON.stringify(products, null, 2) + ";";

var rows = "", total = 0;
for (var i = 0; i < products.length; i++) {
  rows += "<tr><td>" + products[i].id + "</td><td>" + products[i].name + "</td><td>" + products[i].quantity + "</td></tr>";
  total += products[i].quantity;
}
document.getElementById("rows").innerHTML = rows;
document.getElementById("total").textContent = total;

// JSON is just text. stringify: object → text, parse: text → object
var text = JSON.stringify(products[0]);
var back = JSON.parse(text);
document.getElementById("json").textContent =
  'JSON.stringify(products[0]) → ' + text + '   (typeof: ' + typeof text + ')\n' +
  'JSON.parse(text).name       → "' + back.name + '"   (typeof: ' + typeof back + ')';
