import React from 'react';

function Input({ placeholder, value, onChange }) {
  return (
    <input 
      type="text" 
      placeholder={placeholder} 
      value={value} 
      onChange={onChange}
      style={{ padding: '5px' }}
    />
  );
}

export default Input;
