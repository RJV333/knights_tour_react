import { useState } from 'react';
import { Knight } from './Knight';

function isValidKnightMove(
  from: { row: number; col: number },
  to: { row: number; col: number }
): boolean {
  const dr = Math.abs(to.row - from.row);
  const dc = Math.abs(to.col - from.col);
  return (dr === 2 && dc === 1) || (dr === 1 && dc === 2);
}

export function ChessBoard({ boardSize = 8 }: { boardSize?: number }) {
  const [knightPosition, setKnightPosition] = useState<{
    row: number;
    col: number;
  } | null>(null);

  function handleSquareClick(row: number, col: number) {
    if (knightPosition === null) {
      setKnightPosition({ row, col });
      return;
    }
    if (isValidKnightMove(knightPosition, { row, col })) {
      setKnightPosition({ row, col });
    }
  }

  return (
    <div className="chess-board" role="img" aria-label={`${boardSize} by ${boardSize} chess board`}>
      {Array.from({ length: boardSize }, (_, row) => (
        <div key={row} className="chess-board__row">
          {Array.from({ length: boardSize }, (_, col) => {
            const isLight = (row + col) % 2 === 0;
            const hasKnight = knightPosition?.row === row && knightPosition?.col === col;
            return (
              <div
                key={col}
                className={`chess-board__square chess-board__square--${isLight ? 'light' : 'dark'}`}
                data-row={row}
                data-col={col}
                onClick={() => handleSquareClick(row, col)}
                role="button"
              >
                {hasKnight && <Knight />}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
