function generateTable() {
  let num = document.getElementById("number").value;
  let resultDiv = document.getElementById("result");

  if (num === "") {
    alert("Please enter a number");
    return;
  }

  num = parseInt(num);
  let output = `<h3>Multiplication Table of ${num}</h3><ul>`;

  for (let i = 1; i <= 10; i++) {
    output += `<li>${num} × ${i} = ${num * i}</li>`;
  }

  output += "</ul>";
  resultDiv.innerHTML = output;
}

function clearTable() {
  document.getElementById("number").value = "";
  document.getElementById("result").innerHTML = "";
}
