import { useState } from "react";

const SecretMessage = () => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div>
      <h2>4. Secret Message</h2>
      <label>
        <input 
          type="checkbox" 
          checked={isChecked} 
          onChange={(e) => setIsChecked(e.target.checked)} 
        />
        Reveal Secret
      </label>
      <br />
      {/* Logical && for conditional rendering */}
      {isChecked && <p>This is the secret message!</p>}
    </div>
  );
};

export default SecretMessage;
