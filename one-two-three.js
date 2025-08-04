//reload local storage using JSON.getItem => convert from JSON string to an object using JSON.parse()

let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  loses: 0,
  ties: 0,
}; //default score values - shorthand

updateScoreElement();

//onclick 'rock'
document
.querySelector('.js-rock')
.addEventListener('click', () => {
  playGame('rock')
})
//onclick 'paper'
document
.querySelector('.js-paper')
.addEventListener('click', () => {
  playGame('paper')
})
//onclick 'scissors'
document
.querySelector('.js-scissors')
.addEventListener('click', () => {
  playGame('scissors')
})
//onclick 'Reset Score'
document
.querySelector('.js-reset-score')
.addEventListener('click', () => {
  resetScore()
})
//onclick 'Auto Play'
document
.querySelector('.js-auto-play')
.addEventListener('click', () => {
  autoPlay()
})
//onkeydown: 2 options
      /*
      document.body.addEventListener ('keydown', (event)=> {
        event.key === 'r'? playGame('rock')
        : event.key === 'p'? playGame('paper') 
        : event.key === 's'? playGame('scissors')
        : null
      })
        */
onkeydown = (event) => {
   event.key === 'r'? playGame('rock')
  : event.key === 'p'? playGame('paper') 
  : event.key === 's'? playGame('scissors')
  : event.key === 'a'? autoPlay()
  : event.code === 'Backspace' ? resetScore ()
  : null
}
let computerMove = "";
function pcMove () {
  const randomNumber = Math.random();
 
  computerMove =
    randomNumber >= 0 && randomNumber < 1 / 3
      ? "rock"
      : randomNumber >= 1 / 3 && randomNumber < 2 / 3
      ? "paper"
      : randomNumber >= 2 / 3 && randomNumber < 1
      ? "scissors"
      : null
  }

function autoPlay(){
  const element1 = document.querySelector('.auto-play-button');
  let btnName = (element1.innerHTML).trim();//remove white space from string
  console.log(typeof id);
  if (btnName === 'Stop Auto Play') {
    clearInterval(id);
    //note: id = undefined; => for restart setInterval
    id = undefined;
    element1.innerHTML = "Auto Play"
    console.log('stop');
    //note:  && typeof(id)==='undefined' => for clearInterval
    }else if (btnName === 'Auto Play' && typeof(id)==='undefined') {
    element1.innerHTML = "Stop Auto Play"
    console.log('start');
    id = setInterval( ()=> {
      pcMove();
      const playerMove = computerMove;
      console.log(playerMove);
      playGame(playerMove);
      },1000);
  } 
}

function playGame(playerMove) {
  pcMove();
  
  let result = "";
  if (playerMove === "rock") {
    result =
      computerMove === "rock"
        ? "Tie."
        : computerMove === "paper"
        ? "You lose."
        : "You win.";
  } else if (playerMove === "paper") {
    result =
      computerMove === "rock"
        ? "You win."
        : computerMove === "paper"
        ? "Tie."
        : "You lose.";
  } else if (playerMove === "scissors") {
    result =
      computerMove === "rock"
        ? "You lose."
        : computerMove === "paper"
        ? "You win."
        : "Tie.";
  }
  console.log(result);

  // update a socre
  result === "You win."
    ? (score.wins += 1)
    : result === "You lose."
    ? (score.loses += 1)
    : result === "Tie."
    ? (score.ties += 1)
    : null

  // saving in local storage - only supports strings => convert to string using JSON.stringify()
  localStorage.setItem("score", JSON.stringify(score));

  updateScoreElement();
  // p with class js-result
  document.querySelector(".js-result").innerHTML = `${result}`;
  // p with class js-move
  document.querySelector(".js-move").innerHTML = `You
<img src="images/${playerMove}-emoji.png" class="move-icon" />
<img src="images/${computerMove}-emoji.png" class="move-icon" />
Computer`;

  return result; //stops the execution and returns a value
}

function updateScoreElement() {
  document.querySelector(
    ".js-score"
  ).innerHTML = `Wins: ${score.wins}, Loses: ${score.loses}, Ties: ${score.ties}`;
}

function resetScore () {
  score.wins = 0;
  score.loses = 0;
  score.ties = 0;
  localStorage.removeItem('score');//delete old data
  updateScoreElement ();
}