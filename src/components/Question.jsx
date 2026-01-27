import React, { useState } from "react";

function Question() {
  const [tableNumber, setTableNumber] = useState(2);
  const [multiplier, setMultiplier] = useState(5);
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState("");

  const checkAnswer = (ans) => {
    if (tableNumber * multiplier === ans) {
      console.log("correct answer");
      setResult("Correct Answer");

      setMultiplier(Math.floor(Math.random() * 10) + 1);
      setAnswer("");
    } else {
      console.log("wrong answer");
      setResult("Wrong Answer");
    }
  };

  const handleAnswer = (val) => {
    const num = Number(val);
    setAnswer(num);
    checkAnswer(num);
  };
  // console.log("working");
  return (
    <div className="flex flex-col gap-5 border-5 w-auto h-[80%] p-[10%] ">
      <div className=" self-center">
        <select
          className="border-2 border-red-600 w-30 text-center appearance-none "
          onChange={(e) => setTableNumber(Number(e.target.value))}
        >
          <option value="25">25</option>
          <option value="12">12</option>
          <option value="19">19</option>
        </select>
      </div>
      <div className=" flex border-2 border-purple-600 w-2xl h-20 items-center justify-center text-4xl">
        <h1>
          {tableNumber} x {multiplier}
        </h1>
      </div>
      <div className="self-center">
        <input
          type="number"
          className="border-2 border-purple-500 text-center [appearance:textfield][&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none  "
          value={answer}
          onChange={(e) => handleAnswer(e.target.value)}
        />
      </div>

      <div className="self-center text-6xl text-red-600">{result}</div>
    </div>
  );
}

export default Question;
