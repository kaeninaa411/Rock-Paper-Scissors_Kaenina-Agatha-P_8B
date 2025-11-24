document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const choiceButtons = document.querySelectorAll('.choice-btn');
    const statusDisplay = document.getElementById('status');
    const resetScoreButton = document.getElementById('reset-btn');
    const scoreP1Display = document.getElementById('score-p1');
    const scoreP2Display = document.getElementById('score-p2');

    // --- Game State ---
    let player1Choice = null;
    let player2Choice = null;
    let scoreP1 = 0;
    let scoreP2 = 0;
    let roundActive = true;
    const WINNING_SCORE = 5;

    // --- Core Game Logic ---

    /**
     * Determines the winner of the round.
     * @param {string} p1 - Player 1's choice ('rock', 'paper', 'scissors')
     * @param {string} p2 - Player 2's choice ('rock', 'paper', 'scissors')
     * @returns {string} 'p1' for Player 1 win, 'p2' for Player 2 win, 'draw' otherwise.
     */
    const determineWinner = (p1, p2) => {
        if (p1 === p2) return 'draw';
        
        // P1 winning conditions
        if (
            (p1 === 'rock' && p2 === 'scissors') ||
            (p1 === 'paper' && p2 === 'rock') ||
            (p1 === 'scissors' && p2 === 'paper')
        ) {
            return 'p1';
        }

        // Otherwise, P2 wins
        return 'p2';
    };

    /**
     * Updates the status message on the screen.
     * @param {string} message - The message to display.
     * @param {string} type - 'wait', 'win', 'draw' for styling purposes.
     */
    const updateStatus = (message, type = 'wait') => {
        statusDisplay.innerHTML = message;
        statusDisplay.className = 'game-status'; // Reset class
        statusDisplay.classList.add(type);
    };

    /**
     * Handles the selection of a choice by either player.
     * @param {object} event - The button click event.
     */
    const handlePlayerChoice = (event) => {
        if (!roundActive) return;

        const button = event.target.closest('.choice-btn');
        const player = button.getAttribute('data-player');
        const choice = button.getAttribute('data-choice');

        // Remove previous selection highlight for this player
        document.querySelectorAll(`.choice-btn[data-player="${player}"]`).forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Add highlight to the current choice
        button.classList.add('selected');

        if (player === '1') {
            player1Choice = choice;
            updateStatus(`Player 1: Selected ${choice}. Waiting for Player 2...`);
            // Disable P1 controls while waiting for P2
            document.querySelectorAll('.choice-btn[data-player="1"]').forEach(btn => btn.classList.add('disabled'));
            document.querySelectorAll('.choice-btn[data-player="2"]').forEach(btn => btn.classList.remove('disabled'));
            
        } else if (player === '2') {
            player2Choice = choice;
            updateStatus(`Player 2: Selected ${choice}. SHOOTING!`);
            // Disable P2 controls
            document.querySelectorAll('.choice-btn[data-player="2"]').forEach(btn => btn.classList.add('disabled'));
        }

        // Check if both players have made a move
        if (player1Choice && player2Choice) {
            roundActive = false;
            setTimeout(processRoundResult, 1500); // Delay for dramatic effect
        }
    };

    /**
     * Processes the round outcome, updates score, and prepares for next round.
     */
    const processRoundResult = () => {
        const result = determineWinner(player1Choice, player2Choice);
        let statusMessage = `P1 chose **${player1Choice.toUpperCase()}** | P2 chose **${player2Choice.toUpperCase()}**.<br>`;
        let statusType = 'draw';

        if (result === 'p1') {
            scoreP1++;
            scoreP1Display.textContent = scoreP1;
            statusMessage += 'Player 1 WINS the round!';
            statusType = 'win';
        } else if (result === 'p2') {
            scoreP2++;
            scoreP2Display.textContent = scoreP2;
            statusMessage += 'Player 2 WINS the round!';
            statusType = 'win';
        } else {
            statusMessage += 'It\'s a DRAW!';
            statusType = 'draw';
        }

        updateStatus(statusMessage, statusType);

        // Check for match winner
        if (scoreP1 === WINNING_SCORE || scoreP2 === WINNING_SCORE) {
            const finalWinner = scoreP1 === WINNING_SCORE ? 'Player 1' : 'Player 2';
            updateStatus(`MATCH OVER! **${finalWinner}** is the Champion!`, 'win');
            disableAllButtons();
        } else {
            // Prepare for next round
            setTimeout(resetRound, 3000);
        }
    };

    /**
     * Resets choices and UI for the start of a new round.
     */
    const resetRound = () => {
        player1Choice = null;
        player2Choice = null;
        roundActive = true;
        
        // Remove selection and disable classes
        document.querySelectorAll('.choice-btn').forEach(btn => {
            btn.classList.remove('selected', 'disabled');
        });

        // Initially disable P2 buttons to ensure P1 goes first
        document.querySelectorAll('.choice-btn[data-player="2"]').forEach(btn => btn.classList.add('disabled'));

        updateStatus("Player 1: Make your move!");
    };

    /**
     * Resets the entire match score to zero.
     */
    const resetMatchScore = () => {
        scoreP1 = 0;
        scoreP2 = 0;
        scoreP1Display.textContent = 0;
        scoreP2Display.textContent = 0;
        resetRound();
        updateStatus("Score Reset. Player 1: Make your move!");
    };

    /**
     * Disables all choice buttons (used after match win).
     */
    const disableAllButtons = () => {
        document.querySelectorAll('.choice-btn').forEach(btn => btn.classList.add('disabled'));
    };

    // --- Event Listeners and Initial Setup ---

    // Add listeners to all choice buttons
    choiceButtons.forEach(button => {
        button.addEventListener('click', handlePlayerChoice);
    });

    // Add listener to the reset button
    resetScoreButton.addEventListener('click', resetMatchScore);

    // Initial game setup
    resetRound(); 
});