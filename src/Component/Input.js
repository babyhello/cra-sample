const Input = ({ id,text,value, onChange }) => {
  return (
    <>
    <label htmlFor={id}>{text}</label>
    <input type="text" id={id} value={value} onChange={onChange} />
    </>
  );
}
export default Input;