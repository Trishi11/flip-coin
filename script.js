const coinh = document.getElementById("coin-head");
const coint = document.getElementById("coin-tail");
const res = document.getElementById("result");

// define a reusable function
function flipCoin() {
  if (Math.random() > 0.5) {
    coinh.classList.replace("visible", "hidden");
    coint.classList.replace("hidden", "visible");
    res.textContent = "Tails";
  } else {
    coint.classList.replace("visible", "hidden");
    coinh.classList.replace("hidden", "visible");
    res.textContent = "Heads";
  }
}

// attach function to button
document.getElementById("mybtn").addEventListener("click", flipCoin);

document.getElementById("flip").addEventListener("click",flipCoin);
