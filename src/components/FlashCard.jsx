const FlashCard = ({ id, question, answer, idElement, handleClick }) => {
  // const [answerQuestion, setAnswerQuestion] = useState(true);

  // const handleClick = (e) => {
  //   e.preventDefault();
  //   // console.log(id);
  //   // if (!id) setAnswerQuestion(true);
  //   setIdElement(id);
  //   // if (id !== idElement) setAnswerQuestion(true);
  //   console.log(idElement);
  //   // console.dir(e.target);
  //   setAnswerQuestion(!answerQuestion);
  // };

  return (
    <div
      className={`${idElement ? "selected" : ""} `}
      onClick={() => handleClick(id)}>
      {idElement ? answer : question}
    </div>
  );
};
export default FlashCard;
