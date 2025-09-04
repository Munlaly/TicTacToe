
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

        const updateScores = () => {
            scoreBoard.querySelector('#player1-score span').innerText = player1Score;
            scoreBoard.querySelector('#player2-score span').innerText = player2Score;
        };

        const initialize = () => {
            player1Score = 0;
            player2Score = 0;
            currentPlayer = 1;
            moved = false;
            gameEnded = false;
            message.innerText = "It's player 1's turn"
            const cells = board.querySelectorAll('.game-cell');
            cells.forEach((cell) => {
                cell.addEventListener('click', () => {
                    if(!cell.innerHTML && !moved){
                        cell.appendChild(generateImg(currentPlayer));
                        moved = true;
                        switchTurn();
                    }
                });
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

    
    
    // content.style.display = 'none';
    // dialog.show();
    game.play();
});