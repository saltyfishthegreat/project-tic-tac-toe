const cell = document.querySelectorAll('.cell');
const farm = document.querySelector('.board');
const gameStartbtn = document.querySelector('#start-game-button');

let player1 = "X";
let player2 = "O";


let game = (function game(player1,player2){
    let player1Score = 0;
    let player2Score = 0;
    let currentPlayer = player1;
    let board = [
            ['', '', ''],
            ['', '', ''],
            ['', '', '']
        ];
    
    function reset(){
        currentPlayer = player1;
        board = [
            ['', '', ''],
            ['', '', ''],
            ['', '', '']
        ];
        document.querySelectorAll('.cell').forEach(cell =>{
            cell.innerHTML = '';
        });
        farm.addEventListener('click',handleClick);
    }

    function p1score(){
        player1Score +=1;
    }

    function p2score(){
        player2Score +=1;
    }
    function getScore(){
        return [player1Score,player2Score];
    };
        
    function getCurrentPlayer(){
        return currentPlayer;
    }

    function move(row, col){
        if (board[row][col] !== '') {
            return null;
        }

        board[row][col] = currentPlayer;
        let content = null;
        if(currentPlayer === 'X'){
            content = 'carrot';
        }
        if(currentPlayer === 'O'){
            content = 'tomato';
        }
        let imgAddress = `<img src="./asset/${content}.png" alt="${content}">`;
        currentPlayer = currentPlayer === player1 ? player2 : player1;
        console.log(board);
        return imgAddress;
    };

    function checkWinner(){
        const player = currentPlayer;
        let indicator = "";
        if(player === "X"){
            indicator = "O";
        }else if(player === "O"){
            indicator = "X";
        }
        for (let i = 0; i < 3; i++) {
            if (i==0){
                if(board[i][i]=== indicator &&
                    board[i+1][i+1]=== indicator &&
                    board[i+2][i+2]=== indicator){
                    return true;
                }

                if(board[i][i+2]=== indicator &&
                    board[i+1][i+1]=== indicator &&
                    board[i+2][i]=== indicator){
                    return true;
                }

                if(!board[i].includes('') &&
                    !board[i+1].includes('') &&
                    !board[i+2].includes('')){
                    return 'Tie';
                }
            };

            if (board[i][0] === indicator && 
                board[i][1] === indicator &&
                board[i][2] === indicator) {
                return true;
            }
            if (board[0][i] === indicator && 
                board[1][i] === indicator &&
                board[2][i] === indicator) {
                return true;
            }
        }
        return false;
    }

    return {p1score,p2score,getCurrentPlayer,getScore,checkWinner,move,reset};
})('X','O');


function handleClick(e) {
    const cell = e.target.closest('.cell');
    if(!cell || !farm.contains(cell)){
        return;
    };

    e.preventDefault();
        
    const id = cell.id;
    const [row, col] = id.split('-').map(Number);
    let result = game.move(row, col);
    if(result){
        cell.innerHTML = result;
    }
    if (game.checkWinner()){
        farm.removeEventListener('click',handleClick);
        const winnerboard = document.querySelector('.winnerboard');
        winnerboard.hidden = false;
        let winner = "";
        if(game.checkWinner() ==='Tie'){
            winner = "   Tied   "
            document.querySelector('#winner').innerHTML = `${winner} `
            
        }else if(game.getCurrentPlayer() === 'X'){
            winner = document.querySelector('#player1-name').textContent;
            document.querySelector('#winner').innerHTML = `${winner} win !! `;
            game.p1score();
            document.querySelector('#player1-score').innerHTML = game.getScore()[0];
        }else if(game.getCurrentPlayer() === "O"){
            winner = document.querySelector('#player2-name').textContent;
            document.querySelector('#winner').innerHTML = `${winner} win !! `;
            game.p2score();
            document.querySelector('#player2-score').innerHTML = game.getScore()[1];
        }
        ;
    }
};


const form = document.querySelector('#player-form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name1 = data.get('player-1-name');
    const name2 = data.get('player-2-name');
    form.hidden = true;
    (function(){
        const player1Name = document.querySelector('#player1-name');
        const player2Name = document.querySelector('#player2-name');
        player1Name.innerHTML = `${name1}`;
        player2Name.innerHTML = `${name2}`;
    })();
    game.reset();
});

const winnerboard = document.querySelector('.winnerboard')

winnerboard.addEventListener('submit', (e)=>{
    winnerboard.hidden = true;
    e.preventDefault();
    game.reset();
})


const gameResetBtn = document.querySelector('#reset-button') 

gameResetBtn.addEventListener('click',(e)=>{
    e.preventDefault();
    game.reset();
    document.querySelector('#player1-score').innerHTML = 0;
    document.querySelector('#player2-score').innerHTML = 0;
    document.querySelector('#player-form').hidden = false;
})