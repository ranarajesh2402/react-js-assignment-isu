import { useState } from "react";

const SearchBar = () => {
  const [text, setText] = useState("");

  const handleChange = (event) => {
    // event.target.value gets the current value typed into the input field
    setText(event.target.value);
  };

  return (
    <div>
      <h2>3. Search Bar</h2>
      <input 
        type="text" 
        value={text} 
        onChange={handleChange} 
        placeholder="Type something..." 
      />
      <br />
      <label>Uppercase: {text.toUpperCase()}</label>
    </div>
  );
};

export default SearchBar;
