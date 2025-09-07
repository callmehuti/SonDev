import React, { useState } from "react";
import ChildrenComponent from "./ChildrenComponent";
import ChildrenComponent2 from "./ChildrenComponent2";

const ParentComponent = () => {
  // state, props
  const [count, setCount] = useState(0); // num, string, array, null, undefined...
  // state, which is a function that takes a initial value (argument) and returns an array of values (2 elements, state, function that updates the value of state)

  const [name, setName] = useState("");
  console.log(name);

  const onChange = (e) => {
    console.log(e);
    setName('abc')
  }

  return (
    <div>
      {count}
      <button onClick={onChange}>Change</button>
      {/* remove value = {name}, it becomes 1 way biding, if not, it is 2 ways biding */}
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="name" />
      <ChildrenComponent count={count} updateCount={setCount} />
      <ChildrenComponent2 count={count} updateCount={setCount} />
    </div>
  );
};

export default ParentComponent;
