import React from 'react';
import styled from 'styled-components';

// Requirement: Navigation link that turns red on hover and hides on mobile (< 600px).
const StyledNavLink = styled.a`
  text-decoration: none;
  font-size: 20px;
  color: blue;
  font-weight: bold;
  cursor: pointer;

  /* Standard CSS nesting for hover */
  &:hover {
    color: red;
  }

  /* Media query to hide on screens < 600px */
  @media (max-width: 600px) {
    display: none;
  }
`;

const Exercise4 = () => {
  return (
    <div>
      <h2>Exercise 4: Styled NavLink (Hover & Media Query)</h2>
      <p>Requirement: Link turns red on hover and hides if the screen width is less than 600px.</p>
      <div style={{ padding: '20px', background: '#eee', textAlign: 'center' }}>
        <StyledNavLink href="#">Hover Me (Visible on Desktop)</StyledNavLink>
        <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
          (Try resizing your browser window below 600px to see it disappear)
        </div>
      </div>
    </div>
  );
};

export default Exercise4;
