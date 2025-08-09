import React, { useState, useEffect } from 'react';
import './Calculator.css';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [startNew, setStartNew] = useState(true);
  const [offset, setOffset] = useState(0); // px offset for left/right movement
  const [showScientific, setShowScientific] = useState(false);

  const handleNumber = (number) => {
    if (startNew) {
      setDisplay(number);
      setStartNew(false);
    } else {
      setDisplay(display === '0' ? number : display + number);
    }
  };

  const handleOperator = (operator) => {
    setStartNew(true);
    setEquation(display + ' ' + operator + ' ');
  };

  const handleEqual = () => {
    try {
      const result = eval(equation + display);
      setDisplay(result.toString());
      setEquation('');
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
    setStartNew(true);
  };

  // Square the current display value
  const handleSquare = () => {
    try {
      const value = parseFloat(display);
      const result = value * value;
      setDisplay(result.toString());
      setEquation(`${display}²`);
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };

  // Delete the last character from the display
  const handleDelete = () => {
    if (display.length === 1 || (display.length === 2 && display.startsWith('-'))) {
      setDisplay('0');
      setStartNew(true);
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  // Move calculator left/right
  const moveLeft = () => setOffset(offset - 40);
  const moveRight = () => setOffset(offset + 40);

  // Scientific functions
  const handleSin = () => {
    try {
      const value = parseFloat(display);
      const result = Math.sin(value);
      setDisplay(result.toString());
      setEquation(`sin(${display})`);
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };
  const handleCos = () => {
    try {
      const value = parseFloat(display);
      const result = Math.cos(value);
      setDisplay(result.toString());
      setEquation(`cos(${display})`);
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };
  const handleTan = () => {
    try {
      const value = parseFloat(display);
      const result = Math.tan(value);
      setDisplay(result.toString());
      setEquation(`tan(${display})`);
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };
  const handleLog = () => {
    try {
      const value = parseFloat(display);
      const result = Math.log10(value);
      setDisplay(result.toString());
      setEquation(`log(${display})`);
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };
  const handleLn = () => {
    try {
      const value = parseFloat(display);
      const result = Math.log(value);
      setDisplay(result.toString());
      setEquation(`ln(${display})`);
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };
  const handleExp = () => {
    try {
      const value = parseFloat(display);
      const result = Math.exp(value);
      setDisplay(result.toString());
      setEquation(`e^(${display})`);
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };
  const handleSqrt = () => {
    try {
      const value = parseFloat(display);
      const result = Math.sqrt(value);
      setDisplay(result.toString());
      setEquation(`√(${display})`);
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };
  const handlePi = () => {
    setDisplay(Math.PI.toString());
    setEquation('π');
    setStartNew(true);
  };
  const handleE = () => {
    setDisplay(Math.E.toString());
    setEquation('e');
    setStartNew(true);
  };
  const handlePow = () => {
    setStartNew(true);
    setEquation(display + ' ** ');
  };
  const handleFact = () => {
    try {
      const n = parseInt(display, 10);
      if (n < 0 || isNaN(n)) throw new Error();
      let result = 1;
      for (let i = 2; i <= n; i++) result *= i;
      setDisplay(result.toString());
      setEquation(`${display}!`);
      setStartNew(true);
    } catch (error) {
      setDisplay('Error');
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.repeat) return;
      const key = e.key;
      if (key >= '0' && key <= '9') {
        handleNumber(key);
      } else if (key === '+' || key === '-' || key === '*' || key === '/') {
        handleOperator(key);
      } else if (key === 'Enter' || key === '=') {
        handleEqual();
      } else if (key === 'Backspace') {
        handleDelete();
      } else if (key === 'Delete' || key.toLowerCase() === 'c') {
        handleClear();
      } else if (key === '.') {
        handleNumber('.');
      } else if (key === '^') {
        handleOperator('**');
      } else if (key === 'x' || key === 'X') {
        handleSquare();
      } else if (key === 'ArrowLeft') {
        moveLeft();
      } else if (key === 'ArrowRight') {
        moveRight();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line
  }, [display, equation, startNew, offset]);

  return (
    <div
      className="calculator"
      style={{ transform: `translateX(${offset}px)` }}
    >
      {/* Pokemon in the background */}
      <div className="pokemon-bg pokemon-pikachu">
        <div className="body"></div>
        <div className="ear-left"></div>
        <div className="ear-right"></div>
        <div className="eye left"></div>
        <div className="eye right"></div>
        <div className="cheek left"></div>
        <div className="cheek right"></div>
      </div>
      <div className="pokemon-bg pokemon-bulbasaur">
        <div className="body"></div>
        <div className="bulb"></div>
        <div className="eye left"></div>
        <div className="eye right"></div>
      </div>
      <div className="pokemon-bg pokemon-jigglypuff">
        <div className="body"></div>
        <div className="ear-left"></div>
        <div className="ear-right"></div>
        <div className="eye left"></div>
        <div className="eye right"></div>
      </div>
      {/* More Pokemon in the background */}
      <div className="pokemon-bg pokemon-charmander">
        <div className="body"></div>
        <div className="tail"></div>
        <div className="eye left"></div>
        <div className="eye right"></div>
      </div>
      <div className="pokemon-bg pokemon-squirtle">
        <div className="body"></div>
        <div className="shell"></div>
        <div className="eye left"></div>
        <div className="eye right"></div>
      </div>
      <div className="pokemon-bg pokemon-eevee">
        <div className="body"></div>
        <div className="ear-left"></div>
        <div className="ear-right"></div>
        <div className="eye left"></div>
        <div className="eye right"></div>
        <div className="tail"></div>
      </div>
      {/* 30+ more generic pokemon silhouettes */}
      <div className="pokemon-bg pokemon-1"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-2"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-3"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-4"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-5"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-6"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-7"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-8"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-9"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-10"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-11"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-12"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-13"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-14"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-15"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-16"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-17"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-18"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-19"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-20"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-21"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-22"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-23"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-24"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-25"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-26"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-27"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-28"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-29"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-30"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      {/* Add more silhouettes for a much denser background */}
      <div className="pokemon-bg pokemon-31"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-32"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-33"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-34"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-35"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-36"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-37"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-38"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-39"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-40"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-41"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-42"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-43"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-44"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-45"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-46"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-47"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-48"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-49"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      <div className="pokemon-bg pokemon-50"><div className="body"></div><div className="ear-left"></div><div className="ear-right"></div><div className="tail"></div><div className="eye"></div></div>
      {/* Pikachu face decorations */}
      <div className="cheek left"></div>
      <div className="cheek right"></div>
      {/* Remove duplicate Pikachu eyes */}
      <div className="nose"></div>
      <div className="mouth"></div>
      {/* Calculator display and buttons */}
      <div className="equation">{equation}</div>
      <div className="display">{display}</div>
      <div className="move-buttons">
        <button onClick={moveLeft}>&larr;</button>
        <button onClick={moveRight}>&rarr;</button>
      </div>
      {/* Scientific/Standard toggle */}
      <div className="sci-toggle">
        <button onClick={() => setShowScientific(!showScientific)}>
          {showScientific ? 'Standard' : 'Scientific'}
        </button>
      </div>
      {/* Scientific buttons */}
      {showScientific && (
        <div className="sci-buttons">
          <button onClick={handleSin}>sin</button>
          <button onClick={handleCos}>cos</button>
          <button onClick={handleTan}>tan</button>
          <button onClick={handleLog}>log</button>
          <button onClick={handleLn}>ln</button>
          <button onClick={handleExp}>eˣ</button>
          <button onClick={handleSqrt}>√</button>
          <button onClick={handlePi}>π</button>
          <button onClick={handleE}>e</button>
          <button onClick={handlePow}>xʸ</button>
          <button onClick={handleFact}>n!</button>
        </div>
      )}
      <div className="buttons">
        {/* Row 1 */}
        <button onClick={handleClear}>C</button>
        <button onClick={handleDelete}>DEL</button>
        <button onClick={handleSquare}>x²</button>
        <button onClick={() => handleOperator('/')}>/</button>
        {/* Row 2 */}
        <button onClick={() => handleNumber('7')}>7</button>
        <button onClick={() => handleNumber('8')}>8</button>
        <button onClick={() => handleNumber('9')}>9</button>
        <button onClick={() => handleOperator('*')}>×</button>
        {/* Row 3 */}
        <button onClick={() => handleNumber('4')}>4</button>
        <button onClick={() => handleNumber('5')}>5</button>
        <button onClick={() => handleNumber('6')}>6</button>
        <button onClick={() => handleOperator('-')}>-</button>
        {/* Row 4 */}
        <button onClick={() => handleNumber('1')}>1</button>
        <button onClick={() => handleNumber('2')}>2</button>
        <button onClick={() => handleNumber('3')}>3</button>
        <button onClick={() => handleOperator('+')}>+</button>
        {/* Row 5 */}
        <button onClick={() => handleNumber('0')}><span>0</span></button>
        <button onClick={() => handleNumber('.')}>.</button>
        <button onClick={handleEqual}>=</button>
      </div>
    </div>
  );
}

export default Calculator;
