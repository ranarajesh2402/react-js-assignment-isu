import React from 'react';

function Sidebar() {
  return (
    <div style={{ padding: '10px', textAlign: 'left', display: 'inline-block' }}>
      <p>Sidebar</p>
      <ul style={{ paddingLeft: '20px' }}>
        <li>Link 1</li>
        <li>Link 2</li>
      </ul>
    </div>
  );
}

export default Sidebar;
