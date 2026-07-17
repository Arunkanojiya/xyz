import React from 'react';

const Child = ({ value }) => {
  console.log("Child component rendered");
  return <h3>{value}</h3>;
};

export default React.memo(Child);
