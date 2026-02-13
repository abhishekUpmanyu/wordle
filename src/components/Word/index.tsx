import LetterBox from "../LetterBox";

import LETTER_TYPE from "../../types/letter.types";

import './styles.css';

interface IWordProps {
  guessedWord: string;
  isComplete: boolean;
  word: string;
}

const Word = ({
  guessedWord,
  isComplete,
  word,
}: IWordProps) => {
  const renderLetters = [];
  for (let i = 0; i < word.length; ++i) {
    let type;
    if (!isComplete) type = LETTER_TYPE.NEUTRAL;
    else if (guessedWord[i] === word[i]) type = LETTER_TYPE.CORRECT;
    else if (word.includes(guessedWord[i])) type = LETTER_TYPE.PARTIALLY_CORRECT;
    else type = LETTER_TYPE.WRONG;

    renderLetters.push(<LetterBox letter={guessedWord[i]} type={type} />)
  }

  return (
    <div className="word-container">
      {renderLetters.map(letter => letter)}
    </div>
  )
}

export default Word;