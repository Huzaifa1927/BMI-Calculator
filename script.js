document.getElementById("calculateBtn").addEventListener("click", function () {

  let age = document.getElementById("age").value;
  let weight = parseFloat(document.getElementById("weight").value);
  let height = parseFloat(document.getElementById("height").value);
  let unit = document.getElementById("unit").value;

  let resultText = document.getElementById("result");
  let fill = document.getElementById("fill");
  let needle = document.getElementById("needle");
  let statusCard = document.getElementById("statusCard");

  if (!age || !weight || !height) {
    resultText.innerText = "⚠️ Please fill all fields";
    return;
  }

  // convert height
  if (unit === "cm") height = height / 100;
  else if (unit === "ft") height = height * 0.3048;

  let bmi = weight / (height * height);
  bmi = bmi.toFixed(1);

  resultText.innerText = "Your BMI: " + bmi;

  // map BMI to 0-100 scale
  let percent = (bmi / 40) * 100;
  if (percent > 100) percent = 100;

  fill.style.width = percent + "%";
  needle.style.left = percent + "%";

  // logic
  let status = "";
  let color = "";

  if (bmi < 18.5) {
    status = "Underweight";
    color = "#f1c40f";
  } 
  else if (bmi < 24.9) {
    status = "Healthy";
    color = "#2ecc71";
  } 
  else if (bmi < 29.9) {
    status = "Overweight";
    color = "#f39c12";
  } 
  else {
    status = "Obese";
    color = "#e74c3c";
  }

  fill.style.background = color;
  statusCard.innerText = status;
  statusCard.style.background = color;
  statusCard.style.color = "white";
  statusCard.classList.add("active");

  setTimeout(() => {
    statusCard.classList.remove("active");
  }, 300);
});