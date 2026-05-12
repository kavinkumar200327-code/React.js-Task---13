import React, { useState } from 'react'

export default function XOgame() {

    const [board, setBoard] = useState(Array(9).fill(""));
    const [isXTurn, setIsXTurn] = useState(true);

    const winningPatterns = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ]

    const checkWinner = () => {
        for (let pattern of winningPatterns) {
            const [a, b, c] = pattern;

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return board[a];
        }
    }
        return null;
    };

    const winner = checkWinner();

    const handleClick = (index) => {

        if (board[index] || winner) return;

        const newBoard = [...board];
        newBoard[index] = isXTurn ? "X" : "O";

        setBoard(newBoard);
        setIsXTurn(!isXTurn);
    };

    const resetGame = () => {
        setBoard(Array(9).fill(""));
        setIsXTurn(true);
    }

    return (
        <div className="container">
            <h1>XO Game</h1>

            <h2>
                {
                    winner
                    ? `winner: ${winner}`
                    : `Turn: ${isXTurn ? "X" : "O"}`}
            </h2>
            <div className="board">
                {board.map((value, index) => (
                    <button key={index}
                    className={`cell ${value === "X" ? "x-cell" : value === "O" ? "o-cell" : ""}`}
                    onClick={()=> handleClick(index)}>{value}</button>
                ))}
            </div>
            <button className='reset-btn' onClick={resetGame}>Reset Game</button>
        </div>
    )
}
