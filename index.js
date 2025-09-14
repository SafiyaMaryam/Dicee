var randomnumber1 = Math.floor(Math.random() * 6) + 1;
var randomimg = "./images/dice" + randomnumber1 + ".png";
console.log(randomimg);
document.querySelectorAll("img")[0].setAttribute("src", randomimg);

var randomnumber2 = Math.floor(Math.random() * 6) + 1;
var randomimg2 = "./images/dice" + randomnumber2 + ".png";
console.log(randomimg2);
document.querySelectorAll("img")[1].setAttribute("src", randomimg2);

console.log(randomnumber1);
console.log(randomnumber2);
if (randomnumber1 > randomnumber2) {
  document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
} 
else if (randomnumber2 > randomnumber1) {
  document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩";
}
else{
    document.querySelector("h1").innerHTML = "It's a Draw!";
}