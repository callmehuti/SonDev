import React from "react";

const ChildrenComponent = (props) => {
  // props
  const {count, updateCount} = props;
  const increaseNum = () => {
    updateCount(count + 1);
  }
  return (
    <div>
      <button onClick={increaseNum}>Increase</button>
    </div>
  );
};

export default ChildrenComponent;
