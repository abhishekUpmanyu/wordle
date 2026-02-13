import { useEffect, useState } from 'react';

import './styles.css';
import Word from '../Word';

const ANSWER_WORD = 'HELLO';

const GuessBoard = () => {
  const [guesses, setGuesses] = useState<string[]>(Array(6).fill(''));
  const [guessIndex, setGuessIndex] = useState<number>(0);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      console.log(e.key);
      if (isGameOver) return;
      if (e.key === 'Enter' && guesses[guessIndex].length === 5) {
        if (guessIndex === 5 || guesses[guessIndex] === ANSWER_WORD) {
          setIsGameOver(true);
        }
        setGuessIndex(prev => prev + 1);
        return;
      }
      if (e.key === 'Backspace' && guesses[guessIndex].length > 0) {
        setGuesses((prev) => {
          const newGuesses = [...prev];
          newGuesses[guessIndex] = newGuesses[guessIndex].substring(0, newGuesses[guessIndex].length - 1);
          return newGuesses;
        })
        return;
      }
      const getIsAlphabet = (val: string) => /^[a-zA-Z]$/.test(val);
      if (guesses[guessIndex].length !== 5 && getIsAlphabet(e.key)) {
        setGuesses((prev) => {
          const newGuesses = [...prev];
          newGuesses[guessIndex] += e.key.toUpperCase();
          return newGuesses;
        });
        return;
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [guessIndex, guesses, isGameOver]);

  return (
    <div className='guess-board-container'>
      {guesses.map((guess, index) => (
        <Word
          guessedWord={guess}
          isComplete={index < guessIndex}
          word={ANSWER_WORD}
        />
      ))}
    </div>
  );
};

export default GuessBoard;
