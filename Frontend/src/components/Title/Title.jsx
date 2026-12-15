import "./Title.css";
const Title = ({ text1, text2 }) => {
  return (
    <div className="title">
      <div className="title-child">
        <p className="text1" onClick={() => setShowFilters(!showFilters)}>
          {text1}{" "}
        </p>{" "}
        <p className="text2">{text2}</p>
      </div>
    </div>
  );
};

export default Title;
