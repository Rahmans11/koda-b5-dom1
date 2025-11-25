const red = document.querySelector("#red");
const yellow = document.querySelector("#yellow");
const green = document.querySelector("#green");

function redOn() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res();
    }, 3000);
  });
}

function yellowOn() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res();
    }, 3000);
  });
}

function greenOn() {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res();
    }, 3000);
  });
}

async function trafficLight() {
  try {
    red.setAttribute("style", "background-color: red")
    let res = await redOn();
    // red.setAttribute("style", "background-color: red")
    red.setAttribute("style", "background-color: black")
    yellow.setAttribute("style", "background-color: yellow")
    res = await yellowOn();
    yellow.setAttribute("style", "background-color: black")
    green.setAttribute("style", "background-color: green")
    res = await greenOn();
    green.setAttribute("style", "background-color: black")
    red.setAttribute("style", "background-color: red")
    // res = await redOn();
    
    
  } catch (error) {
    console.log(error);
  }
}
trafficLight();