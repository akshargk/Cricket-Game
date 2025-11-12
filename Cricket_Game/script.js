const MAX_OVERS = 5;
const MAX_WICKETS = 10;
const BALLS_PER_OVER = 6;

let team1Score = 0;
let team1Wickets = 0;
let team1Overs = 0;
let team1Balls = 0;

let team2Score = 0;
let team2Wickets = 0;
let team2Overs = 0;
let team2Balls = 0;

let currentBatsmanScore = 0;
let currentBatsmanBalls = 0;
let currentBowlerWickets = 0;
let currentBowlerOvers = 0;

let currentInnings = 1;
let gameOver = false;

const hitButton = document.getElementById('hit-button');
const bowlButton = document.getElementById('bowl-button');
const resetButton = document.getElementById('reset-button');

hitButton.addEventListener('click', handleHit);
bowlButton.addEventListener('click', handleBowl);
resetButton.addEventListener('click', resetGame);

function handleHit() {
    if (gameOver) return;

    const runs = Math.floor(Math.random() * 7);
    
    if (currentInnings === 1) {
        team1Score += runs;
        team1Balls++;
        currentBatsmanScore += runs;
        currentBatsmanBalls++;
        
        if (team1Balls >= BALLS_PER_OVER) {
            team1Overs++;
            team1Balls = 0;
            currentBowlerOvers++;
        }
        
        updateCommentary(`Team 1 scored ${runs} run${runs !== 1 ? 's' : ''}! Total: ${team1Score}`);
        
        if (team1Overs >= MAX_OVERS) {
            endInnings();
        }
    } else {
        team2Score += runs;
        team2Balls++;
        currentBatsmanScore += runs;
        currentBatsmanBalls++;
        
        if (team2Balls >= BALLS_PER_OVER) {
            team2Overs++;
            team2Balls = 0;
            currentBowlerOvers++;
        }
        
        updateCommentary(`Team 2 scored ${runs} run${runs !== 1 ? 's' : ''}! Total: ${team2Score}`);
        
        if (team2Score > team1Score) {
            endGame(`Team 2 wins by ${MAX_WICKETS - team2Wickets} wickets!`);
        } else if (team2Overs >= MAX_OVERS) {
            if (team2Score === team1Score) {
                endGame("It's a tie!");
            } else {
                endGame(`Team 1 wins by ${team1Score - team2Score} run${team1Score - team2Score !== 1 ? 's' : ''}!`);
            }
        }
    }
    
    updateScoreboard();
}

function handleBowl() {
    if (gameOver) return;

    const isWicket = Math.random() < 0.15;
    
    if (currentInnings === 1) {
        team1Balls++;
        
        if (isWicket) {
            team1Wickets++;
            currentBowlerWickets++;
            updateCommentary(`Wicket! Team 1: ${team1Wickets}/${MAX_WICKETS}`);
            currentBatsmanScore = 0;
            currentBatsmanBalls = 0;
            
            if (team1Wickets >= MAX_WICKETS) {
                endInnings();
            }
        } else {
            const runs = Math.floor(Math.random() * 7);
            team1Score += runs;
            currentBatsmanScore += runs;
            currentBatsmanBalls++;
            updateCommentary(`Team 1 scored ${runs} run${runs !== 1 ? 's' : ''}! Total: ${team1Score}`);
        }
        
        if (team1Balls >= BALLS_PER_OVER) {
            team1Overs++;
            team1Balls = 0;
        }
        
        if (team1Overs >= MAX_OVERS) {
            endInnings();
        }
    } else {
        team2Balls++;
        
        if (isWicket) {
            team2Wickets++;
            currentBowlerWickets++;
            updateCommentary(`Wicket! Team 2: ${team2Wickets}/${MAX_WICKETS}`);
            currentBatsmanScore = 0;
            currentBatsmanBalls = 0;
            
            if (team2Wickets >= MAX_WICKETS) {
                endGame(`Team 1 wins by ${team1Score - team2Score} run${team1Score - team2Score !== 1 ? 's' : ''}!`);
            }
        } else {
            const runs = Math.floor(Math.random() * 7);
            team2Score += runs;
            currentBatsmanScore += runs;
            currentBatsmanBalls++;
            updateCommentary(`Team 2 scored ${runs} run${runs !== 1 ? 's' : ''}! Total: ${team2Score}`);
            
            if (team2Score > team1Score) {
                endGame(`Team 2 wins by ${MAX_WICKETS - team2Wickets} wickets!`);
            }
        }
        
        if (team2Balls >= BALLS_PER_OVER) {
            team2Overs++;
            team2Balls = 0;
        }
        
        if (team2Overs >= MAX_OVERS) {
            if (team2Score === team1Score) {
                endGame("It's a tie!");
            } else if (team2Score < team1Score) {
                endGame(`Team 1 wins by ${team1Score - team2Score} run${team1Score - team2Score !== 1 ? 's' : ''}!`);
            }
        }
    }
    
    updateScoreboard();
}

function updateScoreboard() {
    document.getElementById('team1-score').textContent = team1Score;
    document.getElementById('team1-wickets').textContent = team1Wickets;
    document.getElementById('team1-overs').textContent = `${team1Overs}.${team1Balls}`;
    
    document.getElementById('team2-score').textContent = team2Score;
    document.getElementById('team2-wickets').textContent = team2Wickets;
    document.getElementById('team2-overs').textContent = `${team2Overs}.${team2Balls}`;
    
    document.getElementById('current-batsman-score').textContent = `${currentBatsmanScore} runs (${currentBatsmanBalls} balls)`;
    document.getElementById('current-bowler-stats').textContent = `${currentBowlerWickets} wickets (${Math.floor(currentBowlerOvers)} overs)`;
}

function updateCommentary(message) {
    document.getElementById('commentary-text').textContent = message;
}

function endInnings() {
    if (currentInnings === 1) {
        currentInnings = 2;
        currentBatsmanScore = 0;
        currentBatsmanBalls = 0;
        currentBowlerWickets = 0;
        currentBowlerOvers = 0;
        updateCommentary(`End of Innings 1! Team 1: ${team1Score}/${team1Wickets}. Team 2 needs ${team1Score + 1} runs to win!`);
    }
}

function endGame(message) {
    gameOver = true;
    hitButton.disabled = true;
    bowlButton.disabled = true;
    
    document.getElementById('game-over-message').textContent = message;
    document.getElementById('game-over-modal').classList.add('active');
}

function resetGame() {
    team1Score = 0;
    team1Wickets = 0;
    team1Overs = 0;
    team1Balls = 0;
    
    team2Score = 0;
    team2Wickets = 0;
    team2Overs = 0;
    team2Balls = 0;
    
    currentBatsmanScore = 0;
    currentBatsmanBalls = 0;
    currentBowlerWickets = 0;
    currentBowlerOvers = 0;
    
    currentInnings = 1;
    gameOver = false;
    
    hitButton.disabled = false;
    bowlButton.disabled = false;
    
    updateScoreboard();
    updateCommentary('Game starts now! Click Hit to bat or Bowl to bowl!');
    
    document.getElementById('game-over-modal').classList.remove('active');
}

updateScoreboard();
