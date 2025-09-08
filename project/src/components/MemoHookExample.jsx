import React from "react";

import { useState, useMemo } from "react";

function MemoHookExample() {
  const [count, setCount] = useState(0);
  const [double, setDouble] = useState(0);

  function doubleNumber(num) {
    for (let i = 0; i < 1000000; i++) {}

    console.log("double number");

    return num * 2;
  }

  const res = useMemo(() => doubleNumber(double), [double]);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Count</button>
      <br />
      <br />
      <p>{count}</p>

      <br />
      <br />
      <input
        type="number"
        placeholder="Enter Number"
        value={double}
        onChange={(e) => setDouble(Number(e.target.value))}
      />
      <br />
      <br />
      <p>Double value :{res}</p>
    </div>
  );
}

export default MemoHookExample;
