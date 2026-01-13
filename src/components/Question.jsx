import React, { useState } from "react";

function Question() {
  const [tableNumber, setTableNumber] = useState(15);
  const [multiplier, setMultiplier] = useState(5);


  function changeMultiplier(){





  }

  console.log("working");
  return (
    <div>
      <div className=" flex border-2 border-purple-600 w-2xl h-20 items-center justify-center text-4xl">
        <h1>{tableNumber} x {multiplier}</h1>
      </div>
    </div>
  );
}

export default Question;
