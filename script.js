
document.addEventListener('DOMContentLoaded', () => {
    const content = document.querySelector('#content-wrapper');

    const dialog = (function (){
        const htmlReference = document.querySelector('dialog');
        const form =  htmlReference.querySelector('form');
        let player1Name, player2Name;

        form.addEventListener('submit', (evt) => {
            evt.preventDefault();

            const input1 = form.querySelector('#player1');
            player1Name = input1.value;
            input1.value = '';

            const input2 = form.querySelector('#player2');
            player2Name = input2.value;
            input2.value = '';

            hide();
            content.style.display = 'flex';
            game.play();
        });

        const show = () => htmlReference.showModal();
        const hide = () => htmlReference.close();
        const getP1Name = () => player1Name;
        const getP2Name = () => player2Name;

        return {show, hide, getP1Name, getP2Name};
    })();

    const game = (function (){
        const board = document.querySelector('#gameboard');
        const scoreBoard = document.querySelector('#scoreboard');
        const message = document.querySelector('#message');
        let player1Score, player2Score;
        let currentPlayer;
        let moved;
        let gameEnded;
        const winningCombos = [
            [0,1,2], // row 1
            [3,4,5], // row 2
            [6,7,8], // row 3
            [0,3,6], // col 1
            [1,4,7], // col 2
            [2,5,8], // col 3
            [0,4,8], // diag TL-BR
            [2,4,6]  // diag TR-BL
        ];

        const updateScores = () => {
            scoreBoard.querySelector('#player1-score .score').innerText = player1Score;
            scoreBoard.querySelector('#player2-score .score').innerText = player2Score;
        };

        const initialize = () => {
            player1Score = 0;
            player2Score = 0;
            currentPlayer = 1;
            moved = false;
            gameEnded = false;
            message.innerText = "It's player 1's turn"
            const cells = board.querySelectorAll('.game-cell');

            //display player names
            scoreBoard.querySelector('#player1-score .name').innerText = dialog.getP1Name();
            scoreBoard.querySelector('#player2-score .name').innerText = dialog.getP2Name();

            // handle game
            cells.forEach((cell) => {
                cell.addEventListener('click', () => {
                    if(!cell.innerHTML && !moved){
                        cell.appendChild(generateImg(currentPlayer));
                        moved = true;

                        //check for winner
                        if (checkWinner(currentPlayer === 1 ? 'X' : 'O')) {
                            message.innerText = `Player ${currentPlayer} wins!`;
                            gameEnded = true;
                            if(currentPlayer === 1){
                                 ++player1Score;
                                }
                            else{
                                ++player2Score;
                            }
                            updateScores();
                            return;
                        }

                        // check for draw
                        if (isDraw()) {
                            message.innerText = "It's a draw!";
                            gameEnded = true;
                            return;
                        }

                        // switch turn if no win/draw
                        switchTurn();
                    }
                });
            });

            document.querySelector('#rematch').addEventListener('click', () => {
                if (gameEnded) {
                    clearBoard();
                    gameEnded = false;
                    message.innerText = "It's player 1's turn";
                    currentPlayer = 1;
                    moved = false;
                }
            });

            document.querySelector('#restart').addEventListener('click', () => {
                if (gameEnded) {
                    clearBoard();
                    gameEnded = false;
                    message.innerText = "It's player 1's turn";
                    currentPlayer = 1;
                    moved = false;
                    player1Score = 0;
                    player2Score = 0;
                    updateScores();
                }
            });
        };

        const generateImg = (player) =>{
            const img = document.createElement('img');
            switch (player){
                case 1: {
                    img.src = 'img/x.svg';
                    img.alt = 'X';
                    break;
                }

                case 2: {
                    img.src = 'img/circle.svg';
                    img.alt = 'O';
                    break;
                }

                default: console.log('Failed to mark cell!');
            }

            return img;
        }

        const checkWinner = (playerSymbol) => {
            const cells = board.querySelectorAll('.game-cell');
            return winningCombos.some(combo => 
                combo.every(index => cells[index].firstChild?.alt === playerSymbol )
            );
        };

        const isDraw = () => {
            const cells = board.querySelectorAll('.game-cell');
            return [...cells].every(cell => cell.firstChild) && !gameEnded;
        };

        const clearBoard = () => {
            const cells = document.querySelectorAll('.game-cell');
            cells.forEach((cell) => {
                cell.innerHTML = '';
            });
        };

        const switchTurn = () => {
             if (currentPlayer === 1) {
                currentPlayer = 2;
                message.innerText = "It's player 2's turn";
            } else {
                currentPlayer = 1;
                message.innerText = "It's player 1's turn";
             }
             moved = false;
        };

        const play = () => {
            initialize();

        };

        return {play};
    })();

    
    
    content.style.display = 'none';
    dialog.show();
    
});