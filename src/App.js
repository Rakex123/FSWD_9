import { useState } from "react";
import "./App.css";

function App() {
  // Single array for all 9 boxes
  const [board, setBoard] = useState(Array(9).fill(""));
  
  // Track turn
  const [isX, setIsX] = useState(true);
  
  // Winner state
  const [winner, setWinner] = useState("");

  // Handle click
  function handleClick(index) {
    // Stop if already filled or winner exists
    if (board[index] !== "" || winner !== "") return;

    const newBoard = [...board];
    newBoard[index] = isX ? "X" : "O";
    setBoard(newBoard);
    setIsX(!isX);

    // Check winner after update
    setTimeout(() => checkWinner(newBoard), 100);
  }

  // Winner logic
  function checkWinner(b) {
    const winPatterns = [
      [0,1,2], [3,4,5], [6,7,8], // rows
      [0,3,6], [1,4,7], [2,5,8], // cols
      [0,4,8], [2,4,6]           // diagonals
    ];

    for (let pattern of winPatterns) {
      const [a, b1, c] = pattern;
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        setWinner(b[a]);
        return;
      }
    }
  }

  // Reset game
  function resetGame() {
    setBoard(Array(9).fill(""));
    setIsX(true);
    setWinner("");
  }

  return (
    <div className="container">
      <h1>Tic Tac Toe</h1>

      <h2>
        {winner ? "Winner: " + winner : "Turn: " + (isX ? "X" : "O")}
      </h2>

      <div className="board">
        {board.map((value, index) => (
          <button key={index} onClick={() => handleClick(index)}>
            {value}
          </button>
        ))}
      </div>

      {/* Reset Button */}
      <button onClick={resetGame} style={{ marginTop: "20px", padding: "10px 20px" }}>
        Restart Game
      </button>
    </div>
  );
}

export default App;