const btn = document.querySelectorAll(".box");
const body = document.querySelector("body");
console.log(btn);

btn.forEach(function (box) {
  box.addEventListener("click", function (e) {
    if (e.target.id === "box1") {
      body.style.backgroundColor = "#ff4757";
    } else if (e.target.id === "box2") {
      body.style.backgroundColor = "#1e90ff";
    } else if (e.target.id === "box3") {
      body.style.backgroundColor = "#2ed573";
    } else if (e.target.id === "box4") {
      body.style.backgroundColor = "#ffa502";
    } else if (e.target.id === "box5") {
      body.style.backgroundColor = "#8e44ad";
    }
  });
});

