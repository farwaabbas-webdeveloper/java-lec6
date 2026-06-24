console.log(document);
document.writeln("I am Farwa Abbas");
const paraRef = document.querySelector("#para");
console.log(paraRef);
paraRef.innerHTML = "We are working on 100 plus products";
const aboutRef = document.querySelector("#about");
console.log(aboutRef);
aboutRef.innerHTML =
  "I'M a 4th smester student of BSCS.I'm passionate to learn coding and make  my future as a developer and polish my skills with the time.I want make myself this much capable that, I can acheieve my all the dreams on my own and IN SHA ALLAH one day i'll do all those things and make my parents proud. ";
function changeBg() {
  alert("Bg Chnaged");
}
function calculatepercentage() {
  const obtRef = document.querySelector("#obtMarks");
  const totalRef = document.querySelector("#totalMarks");
  const obtMarks = Number(obtRef.value);
  const totalMarks = Number(totalRef.value);
  const percentage = (obtMarks / totalMarks) * 100;
  const resultDiv = document.querySelector("#result");
  resultDiv.innerHTML = `Your calculated percentage is${percentage}%`;
}
function calculateBMI() {
  const weightRef = document.querySelector("#weight");
  const heightRef = document.querySelector("#height");

  const weight = Number(weightRef.value);
  const height = Number(heightRef.value);

  const bmi = weight / (height * height);

  const resultDiv = document.querySelector("#bmiResult");

  resultDiv.innerHTML = `Your BMI is ${bmi.toFixed(2)}`;
  if (bmi < 18.5) {
    resultDiv.innerHTML = `Your Calculated BMI is ${bmi.toFixed(2)} (Underweight)`;
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    resultDiv.innerHTML = `Your Calculated BMI is ${bmi.toFixed(2)} (Normal)`;
  } else if (bmi >= 25.0 && bmi <= 29.9) {
    resultDiv.innerHTML = `Your Calculated BMI is ${bmi.toFixed(2)} (Overweight)`;
  } else if (bmi >= 30.0 && bmi <= 34.9) {
    resultDiv.innerHTML = `Your Calculated BMI is ${bmi.toFixed(2)} (Obese)`;
  } else if (bmi >= 35.0) {
    resultDiv.innerHTML = `Your Calculated BMI is ${bmi.toFixed(2)} (Extremely Obese)`;
  }
}
