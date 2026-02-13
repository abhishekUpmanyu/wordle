import './styles.css';
import LETTER_TYPE from '../../types/letter.types';

interface ILetterBoxProps {
  letter: string;
  type: LETTER_TYPE;
}

const LetterBox = ({
  letter,
  type,
}: ILetterBoxProps) => {
  const TYPE_VS_CLASS = {
    [LETTER_TYPE.NEUTRAL]: 'neutral-letter',
    [LETTER_TYPE.WRONG]: 'wrong-letter',
    [LETTER_TYPE.PARTIALLY_CORRECT]: 'partially-correct-letter',
    [LETTER_TYPE.CORRECT]: 'correct-letter',
  };
  return (
    <div className={`letter ${TYPE_VS_CLASS[type]}`}>{letter}</div>
  );
}

export default LetterBox;
