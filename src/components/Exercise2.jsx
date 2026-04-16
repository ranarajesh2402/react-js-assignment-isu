import React from 'react';
import styled from 'styled-components';

// Requirement: Using styled-components, change background dynamically by passing the type prop.
const StatusCardStyled = styled.div`
  padding: 20px;
  margin: 10px 0;
  border-radius: 8px;
  color: white;
  font-weight: bold;
  
  /* Dynamic styling logic */
  background-color: ${props => props.type === 'success' ? '#2ecc71' : '#e74c3c'};
`;

const Exercise2 = () => {
  return (
    <div>
      <h2>Exercise 2: StatusCard with Styled Components</h2>
      <StatusCardStyled type="success">
        success
      </StatusCardStyled>
      <StatusCardStyled type="error">
        error
      </StatusCardStyled>
    </div>
  );
};

export default Exercise2;
