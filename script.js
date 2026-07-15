'use strict';

//Starting Elements
const score0El = document.querySelector('#score--0');
const score1El = document.querySelector('#score--1');
const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const currentScoreP0 = document.getElementById('current--0');
const currentScoreP1 = document.getElementById('current--1');
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');

let currentScore, totalScore, activePlayer, playing;
//Resetting the Game
const init = function () {
  currentScore = 0;
  totalScore = [0, 0];
  activePlayer = 0;
  playing = true;

  diceEl.classList.add('hidden');
  score0El.textContent = 0;
  score1El.textContent = 0;
  diceEl.classList.add('hidden');
  currentScoreP0.textContent = 0;
  currentScoreP1.textContent = 0;
  diceEl.classList.add('hidden');
  player0.classList.remove('player--winner');
  player1.classList.remove('player--winner');
  player0.classList.add('player--active');
  player1.classList.remove('player--active');
};
init();

//Switching Player Function
const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  currentScore = 0;
  player0.classList.toggle('player--active');
  player1.classList.toggle('player--active');
};

//Rolling the dice on click of roll button

btnRoll.addEventListener('click', function () {
  if (playing) {
    //1.Generate Random no
    const random = Math.trunc(Math.random() * 6 + 1);

    //2.Display the dice
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${random}.png`;

    //3.Check the condithon
    if (!(random === 1)) {
      currentScore = currentScore + random;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      //switching next player
      switchPlayer();
    }
  }
});

//Hold Button

btnHold.addEventListener('click', function () {
  if (playing) {
    //Add current to total score
    totalScore[activePlayer] = totalScore[activePlayer] + currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      totalScore[activePlayer];

    // Check if Player wins
    if (totalScore[activePlayer] >= 100) {
      //Finish The Game
      playing = false;
      diceEl.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
    } else {
      //Switch to next Player
      switchPlayer();
    }
  }
});

btnNew.addEventListener('click', init);
