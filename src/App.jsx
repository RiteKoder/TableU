import { useState } from "react";

import Question from "./components/Question.jsx";
import Timerbar from "./components/Timerbar.jsx";

function App() {
  return (
    <>
      <div className="flex flex-col gap-8 w-screen h-screen bg-amber-200 justify-center items-center  ">
        <Question />
      </div>
    </>
  );
}

export default App;
