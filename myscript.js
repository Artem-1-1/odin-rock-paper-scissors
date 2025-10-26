let humanScore = 0;
let computerScore = 0;
const winningScore = 5;

const rock = document.getElementById('rockBtn');
const paper = document.getElementById('paperBtn');
const scissors = document.getElementById('scissorsBtn');

rock.addEventListener('click', function() {
    playGame('rock', getComputerChoice());
})
paper.addEventListener('click', function() {
    playGame('paper', getComputerChoice());
})
scissors.addEventListener('click', function() {
    playGame('scissors', getComputerChoice());
});

function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3); 
        if (computerChoice === 0) {
            return "rock";
        }
        else if (computerChoice === 1) {
            return "paper";
        }    
        else {
            return "scissors";
        }    
    }

function playGame(humanChoice, computerChoice) {
    let roundMessage = '';
    if (humanScore >= 5 || computerScore >= 5) {
        return;
    }
    if (humanChoice === computerChoice) {
        roundMessage = "It's Tie!  ";
    }
    else if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
       (humanChoice === 'paper' && computerChoice === 'rock') ||
       (humanChoice === 'scissors' && computerChoice === 'paper')
     ) {
        roundMessage = 'You win!  ';
        humanScore++;
       } else {
        roundMessage = 'You lose!  ';
        computerScore++;
        }    
    const p = document.getElementById('display');
    p.innerText = roundMessage + `Player: ${humanScore} - Computer: ${computerScore}`;
    if (humanScore === winningScore) {
        alert('You win this game! Congratulation!');
        return;
    }
    else if (computerScore === winningScore) {
        alert('Computer win this game. Try again.');
        return;
    }
}

playGame();