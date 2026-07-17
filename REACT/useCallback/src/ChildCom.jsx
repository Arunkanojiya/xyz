import React from 'react'

const ChildCom = ({handleIncrement}) => {
  console.log("inside button");
  
  return (
    <>
      <button onClick={handleIncrement}>Increment</button>
    </>
  )
}

export default React.memo(ChildCom)