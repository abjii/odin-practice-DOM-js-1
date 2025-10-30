const body = document.querySelector("body");

const p = document.createElement("p");
p.textContent = "Hey I’m reddd!";

const h3 = document.createElement("h3");
h3.textContent = "I’m a blue h3!";

const p2 = document.createElement("p");
p2.textContent = "ME TOO!";

const div = document.createElement("div");
div.style["background-color"] = "pink";
div.style.border = "1px solid black";
const h1 = document.createElement("h1");
h1.textContent = "I'm in a div";

body.appendChild(p);
body.appendChild(h3);
div.appendChild(h1);
div.appendChild(p2);
body.appendChild(div);

// the JavaScript file
const btn = document.querySelector("#btn");

function alertf(ev) {
  alert(ev.target.id);
  console.log("event phase :" + ev.eventPhase);
  ev.target.style.backgroundColor = "pink";
}
btn.addEventListener("dblclick", () => {
  alert("Hello Worlddd");
});
btn.addEventListener("click", alertf);

const buttons = document.querySelectorAll("button");

// we use the .forEach method to iterate through each button
buttons.forEach((button) => {
  // and for each one we add a 'click' listener
  button.addEventListener("click", alertf);
});

document.getElementById("container").addEventListener("click", function () {
  console.log("DIV clicked");
});

document.getElementById("btni").addEventListener("click", function () {
  console.log("BUTTON clicked");
});

let menu = document.querySelector("#menu");

menu.addEventListener("click", (event) => {
  let target = event.target;
  console.log("menu ul was clicked");
  switch (target.id) {
    case "home":
      console.log("Home menu item was clicked");
      break;
    case "dashboard":
      console.log("Dashboard menu item was clicked");
      break;
    case "report":
      console.log("Report menu item was clicked");
      break;
  }
});
