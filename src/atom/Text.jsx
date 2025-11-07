const Text = ({ text, tailWind }) => {
  return (
    <span className={`${tailWind} whitespace-pre-line`}>
      {text}
    </span>
  );
};
export default Text;