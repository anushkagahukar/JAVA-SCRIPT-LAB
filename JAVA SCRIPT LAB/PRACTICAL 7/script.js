let currentLight = 0;
let lights = ["redLight", "yellowLight", "greenLight"];
let interval;

document.getElementById("startBtn").addEventListener("click", startTraffic);
document.getElementById("stopBtn").addEventListener("click", stopTraffic);

function startTraffic() {
  stopTraffic(); 
  changeLight();
  interval = setInterval(changeLight, 2000);
}

function stopTraffic() {
  clearInterval(interval);
  lights.forEach(id => document.getElementById(id).classList.remove("active"));
}

function changeLight() {
  lights.forEach(id => document.getElementById(id).classList.remove("active"));
  let current = lights[currentLight];
  document.getElementById(current).classList.add("active");
  currentLight = (currentLight + 1) % lights.length;
}
