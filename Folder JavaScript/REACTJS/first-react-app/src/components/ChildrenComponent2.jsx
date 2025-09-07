import React from "react";

const ChildrenComponent2 = (props) => {
  // props is an object
  const {count, updateCount} = props;

  const decreaseNum = () => {
    updateCount(count - 1);
  }
  return (
    <div>
      <button onClick={decreaseNum}>Decrease</button>
    </div>
  );
};

export default ChildrenComponent2;
