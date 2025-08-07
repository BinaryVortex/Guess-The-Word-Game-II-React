import React, { useState, useEffect } from "react";
import "./GuessWord.sass";
import bgImage from "./bg.jpg"; // <-- Place your image in src/bg.jpg

const wordList = [
  { word: "apple", hint: "A common fruit" },
  { word: "grape", hint: "A small round fruit" },
  { word: "lemon", hint: "A sour yellow fruit" },
  { word: "peach", hint: "A sweet, juicy fruit" },
  { word: "plumb", hint: "A dark purple fruit" },
  { word: "mango", hint: "A tropical fruit" },
  { word: "cherry", hint: "A small red fruit" },
  { word: "orange", hint: "A citrus fruit" },
  { word: "melon", hint: "A sweet, juicy fruit" },
  { word: "berry", hint: "A small, juicy fruit" },
  { word: "kiwi", hint: "A green, fuzzy fruit" },
  { word: "dates", hint: "A sweet, chewy fruit" },
  { word: "pears", hint: "A sweet fruit with a bell shape" },
  { word: "plum", hint: "A juicy purple fruit" },
  { word: "apricot", hint: "A small, orange fruit" },
  { word: "quince", hint: "A hard, yellow fruit" },
  { word: "figs", hint: "A sweet, purple fruit" },
  { word: "coconut", hint: "A brown, hairy fruit" },
  { word: "cabbage", hint: "A leafy green vegetable" },
  { word: "onion", hint: "A pungent vegetable" },
  { word: "carrot", hint: "An orange root vegetable" },
  { word: "lettuce", hint: "A leafy green vegetable" },
];

const getRandomWord = () => wordList[Math.floor(Math.random() * wordList.length)];

export default function GuessWord() {
  const [wordObj, setWordObj] = useState(getRandomWord());
  const [maxGuesses, setMaxGuesses] = useState(wordObj.word.length >= 5 ? 8 : 6);
  const [incorrectLetters, setIncorrectLetters] = useState([]);
  const [correctLetters, setCorrectLetters] = useState([]);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setMaxGuesses(wordObj.word.length >= 5 ? 8 : 6);
    setIncorrectLetters([]);
    setCorrectLetters([]);
    setShowHint(false);
  }, [wordObj]);

  const handleInput = (letter) => {
    if (
      letter.match(/^[a-z]$/) &&
      !incorrectLetters.includes(letter) &&
      !correctLetters.includes(letter)
    ) {
      if (wordObj.word.includes(letter)) {
        setCorrectLetters([...correctLetters, letter]);
      } else {
        setIncorrectLetters([...incorrectLetters, letter]);
        setMaxGuesses((g) => g - 1);
      }
    }
  };

  useEffect(() => {
    const allRevealed = wordObj.word.split("").every((l) => correctLetters.includes(l));
    if (allRevealed) {
      setTimeout(() => {
        alert(`Congrats! You guessed the word: ${wordObj.word.toUpperCase()}`);
        setWordObj(getRandomWord());
      }, 100);
    } else if (maxGuesses < 1) {
      setTimeout(() => {
        alert("Game Over! You've run out of guesses.");
        setWordObj(getRandomWord());
      }, 100);
    }
  }, [correctLetters, maxGuesses, wordObj.word]);

  const renderLetterBoxes = () => (
    <div className="inputs word">
      {wordObj.word.split("").map((letter, i) => (
        <div className="letter-box" key={i}>
          {correctLetters.includes(letter) || maxGuesses < 1 ? letter : ""}
        </div>
      ))}
    </div>
  );

  const renderKeyboard = () => {
    const letters = "abcdefghijklmnopqrstuvwxyz".split("");
    return (
      <div className="keyboard">
        {letters.map((letter) => (
          <button
            key={letter}
            disabled={
              incorrectLetters.includes(letter) ||
              correctLetters.includes(letter) ||
              maxGuesses < 1
            }
            onClick={() => handleInput(letter)}
          >
            {letter}
          </button>
        ))}
      </div>
    );
  };

  return (
    <div
      className="guessword-root"
      style={{
        background: `url(${bgImage}) center center/cover no-repeat`,
      }}
    >
      <div className="background-overlay"></div>
      <div className="container">
        <h1>Guess Word Game</h1>
        {renderLetterBoxes()}
        <div className="stats">
          <p>
            Guesses: <span className="guess">{maxGuesses}</span>
          </p>
          <p>
            Mistakes: <span className="wrong">{incorrectLetters.length}</span>
          </p>
        </div>
        <div>
          <button className="btn reset" onClick={() => setWordObj(getRandomWord())}>
            Reset Game
          </button>
          <button className="btn showhint" onClick={() => setShowHint(true)}>
            Show Hint
          </button>
        </div>
        <p className={`hint${showHint ? " visible" : ""}`}>
          {showHint ? wordObj.hint : "Hint will appear here"}
        </p>
        {renderKeyboard()}
      </div>
    </div>
  );
}