const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
  e.preventDefault(); // return default settings by browser
  const height = parseInt(document.querySelector("#height").value); //it give the value which is entered in the input feilds and receive after the submit event
  const weight = parseInt(document.querySelector("#weight").value); //it give the value which is entered in the input feilds and receive after the submit event
  const results = document.querySelector("#results"); //it give the value which is entered in the input feilds and receive after the submit event

  if (height === "" || height < 0 || isNaN(height)) {
    results.innerHTML = "Please give a valid Height";
  } else if (weight === "" || weight < 0 || isNaN(weight)) {
    results.innerHTML = "Please give a valid weight";
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    //  results.innerHTML = `<span>${bmi}</span>`
    if (bmi < 18.5) {
      results.innerHTML = ` <span>${bmi}</span> Under weight`;
    } else if (bmi > 18.5 && bmi < 24.9) {
      results.innerHTML = ` <span>${bmi}</span> Healthy Weight`;
    } else if (bmi > 25.0 && bmi < 29.9) {
      results.innerHTML = ` <span>${bmi}</span> Overweight`;
    } else {
      results.innerHTML = ` <span>${bmi}</span> Obesity`;
    }
  }
});

