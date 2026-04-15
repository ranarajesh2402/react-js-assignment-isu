import { useEffect, useRef } from "react";

const FocusForm = () => {
  const inputRef = useRef(null);

  useEffect(() => {
    // Automatically focus the input field when the component mounts
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <div>
      <h2>6. Focus Form</h2>
      <form>
        <label>
          Autofocus Input:
          <input type="text" ref={inputRef} placeholder="I am focused automatically" />
        </label>
        <br /><br />
        <label>
          Standard Input:
          <input type="text" placeholder="I am not focused" />
        </label>
      </form>
    </div>
  );
};

export default FocusForm;
