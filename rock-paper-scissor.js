
        const score = {
            wins: 0,
            losses: 0,
            ties: 0
        };

        
        const emojis = {
            rock: '🪨',
            paper: '📄',
            scissors: '✂️'
        };

        function playGame(playerMove) {
            const computerMove = pickComputerMove();
            let result = '';

            if (playerMove === 'scissors') {
                if (computerMove === 'rock') { result = 'You Lose.'; }
                else if (computerMove === 'paper') { result = 'You Win!'; }
                else if (computerMove === 'scissors') { result = "It's a Tie."; }
            } 
            else if (playerMove === 'paper') {
                if (computerMove === 'rock') { result = 'You Win!'; }
                else if (computerMove === 'paper') { result = "It's a Tie."; }
                else if (computerMove === 'scissors') { result = 'You Lose.'; }
            } 
            else if (playerMove === 'rock') {
                if (computerMove === 'rock') { result = "It's a Tie."; }
                else if (computerMove === 'paper') { result = 'You Lose.'; }
                else if (computerMove === 'scissors') { result = 'You Win!'; }
            }

            // Update internal score
            if (result === 'You Win!') { score.wins++; }
            else if (result === 'You Lose.') { score.losses++; }
            else { score.ties++; }
            document.getElementById('moves-text').innerHTML = 
                `You picked ${emojis[playerMove]} vs Computer picked ${emojis[computerMove]}`;
            
            document.getElementById('outcome-text').innerHTML = result;

            const outcomeElement = document.getElementById('outcome-text');
            if (result === 'You Win!') outcomeElement.style.color = '#2ed573';
            else if (result === 'You Lose.') outcomeElement.style.color = '#ff4757';
            else outcomeElement.style.color = '#ffa502';

            updateScoreboard();
        }

        function pickComputerMove() {
            const randomNumber = Math.random();
            if (randomNumber >= 0 && randomNumber < 1/3) return 'rock';
            if (randomNumber >= 1/3 && randomNumber < 2/3) return 'paper';
            return 'scissors';
        }

        function updateScoreboard() {
            document.getElementById('wins').innerText = score.wins;
            document.getElementById('losses').innerText = score.losses;
            document.getElementById('ties').innerText = score.ties;
        }

        function resetScore() {
            score.wins = 0;
            score.losses = 0;
            score.ties = 0;
            updateScoreboard();
            document.getElementById('moves-text').innerHTML = 'Score reset! Pick your move.';
            document.getElementById('outcome-text').innerHTML = '';
        }
