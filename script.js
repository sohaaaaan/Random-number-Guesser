const myNum = document.getElementById("myNum");
const mySubmit = document.getElementById("mySubmit");
const myDisplay = document.getElementById("myDisplay");

const minNum = 1;
const maxNum = 100;
const random = Math.floor(Math.random() * 100 - minNum + 1) + minNum;
console.log(random);

function showMessage(message) {
  myDisplay.textContent = message;
  setTimeout(() => {
    myDisplay.textContent = "";
  }, 3000);
}

let count = 0;
mySubmit.onclick = function () {
  if (myNum.value.trim === "") {
    showMessage(`You cannot leave it Empty!`);
  } else if (myNum.value < 1 || myNum.value > 100) {
    showMessage(`Invalid Number! Try again.`);
  } else {
    count++;
    console.log(random);
    if (Number(myNum.value) > random - 10 && Number(myNum.value) < random) {
      showMessage(`You are almost there! Try going higher.`);
    } else if (
      Number(myNum.value) < random + 10 && (myNum.value) > random) {
      showMessage(`You are almost there! Try going lower.`);
    } else if (Number(myNum.value) > random) {
      showMessage(`Your guess is too HIGH! Try again.`);
    } else if (Number(myNum.value) < random) {
      showMessage(`Your guess is too LOW! Try again.`);
    } else {
      myDisplay.textContent = `BINGO! It took you ${count} tries to guess the number!`;
    }
  }
};
