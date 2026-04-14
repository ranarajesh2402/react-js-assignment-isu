import React from 'react';

function Button({ children, onClick }) {
  return (
    <button onClick={onClick} style={{ margin: '5px', padding: '5px 10px' }}>
      {children}
    </button>
  );
}

export default Button;
