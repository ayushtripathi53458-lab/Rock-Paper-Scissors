        document.addEventListener('DOMContentLoaded', () => {
            // Game Configuration & Assets
            const CHOICES = {
                rock: { name: 'Rock', emoji: '🪨', beats: 'scissors' },
                paper: { name: 'Paper', emoji: '📄', beats: 'rock' },
                scissors: { name: 'Scissors', emoji: '✂️', beats: 'paper' }
            };
 
            // Game State
            let scores = {
                player: 0,
                computer: 0,
                draws: 0
            };
 
            // DOM Elements
            const playerScoreEl = document.getElementById('player-score');
            const computerScoreEl = document.getElementById('computer-score');
            const drawScoreEl = document.getElementById('draw-score');
            
            const playerDisplayEl = document.getElementById('player-choice-display');
            const computerDisplayEl = document.getElementById('computer-choice-display');
            
            const resultBannerEl = document.getElementById('result-banner');
            const resultTitleEl = document.getElementById('result-title');
            const resultDetailEl = document.getElementById('result-detail');
            
            const choiceButtons = document.querySelectorAll('.choice-btn');
            const resetButton = document.getElementById('reset-btn');
 
            /**
             * Generates a random choice for the computer
             * @returns {string} 'rock' | 'paper' | 'scissors'
             */
            function getComputerChoice() {
                const keys = Object.keys(CHOICES);
                const randomIndex = Math.floor(Math.random() * keys.length);
                return keys[randomIndex];
            }
 
            /**
             * Determines the outcome of a round
             * @param {string} playerChoice 
             * @param {string} computerChoice 
             * @returns {'win' | 'lose' | 'draw'}
             */
            function determineWinner(playerChoice, computerChoice) {
                if (playerChoice === computerChoice) {
                    return 'draw';
                }
                if (CHOICES[playerChoice].beats === computerChoice) {
                    return 'win';
                }
                return 'lose';
            }
 
            /**
             * Triggers a CSS keyframe animation cleanly by forcing a reflow
             * @param {HTMLElement} element 
             * @param {string} animationClass 
             */
            function triggerAnimation(element, animationClass) {
                element.classList.remove(animationClass);
                void element.offsetWidth; // Trigger DOM reflow
                element.classList.add(animationClass);
            }
 
            /**
             * Updates the UI after a round is played
             * @param {string} playerChoice 
             * @param {string} computerChoice 
             * @param {'win' | 'lose' | 'draw'} outcome 
             */
            function updateUI(playerChoice, computerChoice, outcome) {
                const playerObj = CHOICES[playerChoice];
                const computerObj = CHOICES[computerChoice];
 
                // Update choice displays
                playerDisplayEl.textContent = playerObj.emoji;
                computerDisplayEl.textContent = computerObj.emoji;
 
                // Reset arena visual states
                playerDisplayEl.classList.remove('winner-glow', 'loser-dim');
                computerDisplayEl.classList.remove('winner-glow', 'loser-dim');
                resultBannerEl.classList.remove('win', 'lose', 'draw');
 
                // Animate choice pop-in
                triggerAnimation(playerDisplayEl, 'animate-pop');
                triggerAnimation(computerDisplayEl, 'animate-pop');
 
                // Update scores, banner, and highlights based on outcome
                if (outcome === 'win') {
                    scores.player++;
                    playerScoreEl.textContent = scores.player;
                    triggerAnimation(playerScoreEl, 'animate-score');
 
                    resultBannerEl.classList.add('win');
                    resultTitleEl.textContent = 'You Win! 🎉';
                    resultDetailEl.textContent = `${playerObj.name} beats ${computerObj.name}`;
 
                    playerDisplayEl.classList.add('winner-glow');
                    computerDisplayEl.classList.add('loser-dim');
                } else if (outcome === 'lose') {
                    scores.computer++;
                    computerScoreEl.textContent = scores.computer;
                    triggerAnimation(computerScoreEl, 'animate-score');
 
                    resultBannerEl.classList.add('lose');
                    resultTitleEl.textContent = 'You Lose! 🤖';
                    resultDetailEl.textContent = `${computerObj.name} beats ${playerObj.name}`;
 
                    computerDisplayEl.classList.add('winner-glow');
                    playerDisplayEl.classList.add('loser-dim');
                } else {
                    scores.draws++;
                    drawScoreEl.textContent = scores.draws;
                    triggerAnimation(drawScoreEl, 'animate-score');
 
                    resultBannerEl.classList.add('draw');
                    resultTitleEl.textContent = "It's a Draw! 🤝";
                    resultDetailEl.textContent = `Both chose ${playerObj.name}`;
                }
            }
 
            /**
             * Handles a player's move selection
             * @param {string} playerChoice 
             */
            function playRound(playerChoice) {
                try {
                    if (!CHOICES[playerChoice]) return;
                    const computerChoice = getComputerChoice();
                    const outcome = determineWinner(playerChoice, computerChoice);
                    updateUI(playerChoice, computerChoice, outcome);
                } catch (error) {
                    console.error('Error playing round:', error);
                }
            }
 
            /**
             * Resets the game scores and UI back to initial state
             */
            function resetGame() {
                scores = { player: 0, computer: 0, draws: 0 };
 
                playerScoreEl.textContent = '0';
                computerScoreEl.textContent = '0';
                drawScoreEl.textContent = '0';
 
                playerDisplayEl.textContent = '❔';
                computerDisplayEl.textContent = '❔';
                playerDisplayEl.classList.remove('winner-glow', 'loser-dim', 'animate-pop');
                computerDisplayEl.classList.remove('winner-glow', 'loser-dim', 'animate-pop');
 
                resultBannerEl.classList.remove('win', 'lose', 'draw');
                resultTitleEl.textContent = 'Score Reset!';
                resultDetailEl.textContent = 'Choose Rock, Paper, or Scissors to start';
            }
 
            // Attach Event Listeners to Choice Buttons
            choiceButtons.forEach(button => {
                button.addEventListener('click', () => {
                    const choice = button.getAttribute('data-choice');
                    playRound(choice);
                });
            });
 
            // Attach Event Listener to Reset Button
            resetButton.addEventListener('click', resetGame);
        });
