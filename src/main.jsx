import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { useState } from 'react';

function Square({ value, onSquareClick, isWinning }) {
  return (
    <button 
      className={`square ${isWinning ? 'winner' : ''}`} 
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay, winningSquares }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    onPlay(nextSquares, i);
  }

  const winnerInfo = calculateWinner(squares);
  let status;
  if (winnerInfo) {
    status = 'Winner: ' + winnerInfo.winner;
  } else if (squares.every(square => square !== null)) {
    status = 'Draw: No winner!';
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  // Use two loops to create the board
  const boardRows = [];
  for (let row = 0; row < 3; row++) {
    const squaresInRow = [];
    for (let col = 0; col < 3; col++) {
      const index = row * 3 + col;
      const isWinning = winningSquares && winningSquares.includes(index);
      squaresInRow.push(
        <Square
          key={index}
          value={squares[index]}
          onSquareClick={() => handleClick(index)}
          isWinning={isWinning}
        />
      );
    }
    boardRows.push(
      <div key={row} className="board-row">
        {squaresInRow}
      </div>
    );
  }

  return (
    <div className='mb-10'>
      <div className="status">{status}</div>
      {boardRows}
    </div>
  );
}

function Game() {
  const [history, setHistory] = useState([{ squares: Array(9).fill(null), location: null }]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAscending, setIsAscending] = useState(true);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove].squares;

  function handlePlay(nextSquares, squareIndex) {
    const nextHistory = [
      ...history.slice(0, currentMove + 1),
      { 
        squares: nextSquares, 
        location: squareIndex !== undefined ? {
          row: Math.floor(squareIndex / 3),
          col: squareIndex % 3
        } : null
      }
    ];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function toggleSort() {
    setIsAscending(!isAscending);
  }

  function resetGame() {
    setHistory([{ squares: Array(9).fill(null), location: null }]);
    setCurrentMove(0);
    setIsAscending(true);
  }

  function undoMove() {
    if (currentMove > 0) {
      setCurrentMove(currentMove - 1);
    }
  }

  function redoMove() {
    if (currentMove < history.length - 1) {
      setCurrentMove(currentMove + 1);
    }
  }

  const moves = history.map((step, move) => {
    let description;
    if (move === currentMove) {
      // Show text instead of button for current move
      description = move > 0 
        ? `You are at move #${move}` 
        : 'You are at game start';
      
      // Add location info if available
      if (step.location) {
        description += ` (${step.location.row}, ${step.location.col})`;
      }
      
      return (
        <li key={move}>
          <div className="current-move">{description}</div>
        </li>
      );
    } else {
      description = move > 0 ? `Go to move #${move}` : 'Go to game start';
      
      // Add location info if available
      if (step.location) {
        description += ` (${step.location.row}, ${step.location.col})`;
      }
      
      return (
        <li key={move}>
          <button onClick={() => jumpTo(move)}>{description}</button>
        </li>
      );
    }
  });

  // Sort moves if needed
  const sortedMoves = isAscending ? moves : [...moves].reverse();

  // Calculate winning squares
  const winnerInfo = calculateWinner(currentSquares);
  const winningSquares = winnerInfo ? winnerInfo.line : null;

  return (
    <div className="app-container">
      <div className="app-header">
        <h1 className="app-title">Tic-Tac-Toe</h1>
        <p className="app-subtitle">Challenge your friend to a classic game!</p>
      </div>
      
      <div className="game">
        {/* Cột trái: Bàn cờ + Buttons */}
        <div className="game-left">
          <Board 
            xIsNext={xIsNext} 
            squares={currentSquares} 
            onPlay={handlePlay}
            winningSquares={winningSquares}
          />
          
          <div className="game-controls">
            <button 
              className="button button-danger reset-button button-new-game" 
              onClick={resetGame}
              title="Start a new game"
            >
              🔄 New Game
            </button>
            <button 
              className="button button-secondary" 
              onClick={undoMove}
              disabled={currentMove === 0}
              title="Undo last move"
            >
              ⬅️ Undo
            </button>
            <button 
              className="button button-success" 
              onClick={redoMove}
              disabled={currentMove === history.length - 1}
              title="Redo move"
            >
              ➡️ Redo
            </button>
            <button 
              className="button button-primary sort-button" 
              onClick={toggleSort}
              title="Toggle sort order"
            >
              {isAscending ? '🔽 Desc' : '🔼 Asc'}
            </button>
          </div>
        </div>
        
        {/* Cột phải: Move History */}
        <div className="game-info">
          <div className="history-section">
            <div className="history-title">
              Move History
              <span className="info-badge">{history.length - 1} moves</span>
            </div>
            <ol>{sortedMoves}</ol>
          </div>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: lines[i] };
    }
  }
  return null;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Game />
  </StrictMode>
);
