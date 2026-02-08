document.addEventListener('DOMContentLoaded', () => {
    const board = document.getElementById('board');
    const cells = document.querySelectorAll('.cell');
    const statusX = document.getElementById('turn-x');
    const statusO = document.getElementById('turn-o');
    const scoreXDisplay = document.getElementById('score-x');
    const scoreODisplay = document.getElementById('score-o');
    const messageDisplay = document.getElementById('message');
    const restartBtn = document.getElementById('restart-btn');
    const resetScoreBtn = document.getElementById('reset-score-btn');

    let currentPlayer = 'X';
    let gameActive = true;
    let gameState = ["", "", "", "", "", "", "", "", ""];
    let scoreX = 0;
    let scoreO = 0;

    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    function handleCellClick(clickedCellEvent) {
        const clickedCell = clickedCellEvent.target;
        const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

        if (gameState[clickedCellIndex] !== "" || !gameActive) {
            return;
        }

        handleCellPlayed(clickedCell, clickedCellIndex);
        handleResultValidation();
    }

    function handleCellPlayed(clickedCell, clickedCellIndex) {
        gameState[clickedCellIndex] = currentPlayer;
        clickedCell.classList.add(currentPlayer.toLowerCase());
        clickedCell.classList.add('taken');
        clickedCell.innerText = currentPlayer;
    }

    function handleResultValidation() {
        let roundWon = false;
        let winningLine = [];
        let winningConditionIndex = -1;

        for (let i = 0; i < winningConditions.length; i++) {
            const winCondition = winningConditions[i];
            let a = gameState[winCondition[0]];
            let b = gameState[winCondition[1]];
            let c = gameState[winCondition[2]];

            if (a === '' || b === '' || c === '') {
                continue;
            }

            if (a === b && b === c) {
                roundWon = true;
                winningLine = winCondition;
                winningConditionIndex = i;
                break;
            }
        }

        if (roundWon) {
            messageDisplay.innerText = `Player ${currentPlayer} Wins!`;
            gameActive = false;
            highlightWinningCells(winningLine);
            drawWinningLine(winningConditionIndex);
            updateScore(currentPlayer);
            return;
        }

        let roundDraw = !gameState.includes("");
        if (roundDraw) {
            messageDisplay.innerText = "Game Draw!";
            gameActive = false;
            return;
        }

        handlePlayerChange();
    }

    function handlePlayerChange() {
        currentPlayer = currentPlayer === "X" ? "O" : "X";

        if (currentPlayer === "X") {
            statusX.classList.add('active');
            statusO.classList.remove('active');
        } else {
            statusO.classList.add('active');
            statusX.classList.remove('active');
        }
    }

    function highlightWinningCells(winningLine) {
        winningLine.forEach(index => {
            cells[index].classList.add('win');
        });
    }

    function drawWinningLine(conditionIndex) {
        const line = document.getElementById('winning-line');
        // Remove all previous classes
        line.className = '';

        // Add specific class based on condition index
        // 0-2: Rows
        // 3-5: Columns
        // 6-7: Diagonals
        if (conditionIndex >= 0 && conditionIndex <= 2) {
            line.classList.add(`line-row-${conditionIndex}`);
        } else if (conditionIndex >= 3 && conditionIndex <= 5) {
            line.classList.add(`line-col-${conditionIndex - 3}`);
        } else if (conditionIndex === 6) {
            line.classList.add('line-diag-0');
        } else if (conditionIndex === 7) {
            line.classList.add('line-diag-1');
        }

        // Trigger reflow to restart animation if needed (though we reset classes anyway)
        void line.offsetWidth;

        // Add active class to start animation
        setTimeout(() => {
            line.classList.add('active');
        }, 10);
    }

    function updateScore(winner) {
        if (winner === 'X') {
            scoreX++;
            scoreXDisplay.innerText = scoreX;
        } else {
            scoreO++;
            scoreODisplay.innerText = scoreO;
        }
    }

    function handleRestartGame() {
        gameActive = true;
        currentPlayer = "X";
        gameState = ["", "", "", "", "", "", "", "", ""];
        messageDisplay.innerText = "";

        statusX.classList.add('active');
        statusO.classList.remove('active');

        cells.forEach(cell => {
            cell.innerText = "";
            cell.classList.remove('x', 'o', 'taken', 'win');
        });

        // Reset winning line
        const line = document.getElementById('winning-line');
        line.className = '';
        line.classList.remove('active');
    }

    function resetScore() {
        scoreX = 0;
        scoreO = 0;
        scoreXDisplay.innerText = scoreX;
        scoreODisplay.innerText = scoreO;
        handleRestartGame();
    }

    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    restartBtn.addEventListener('click', handleRestartGame);
    resetScoreBtn.addEventListener('click', resetScore);
});
