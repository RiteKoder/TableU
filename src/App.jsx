import { useState } from "react";
import Tableselector from "./components/Tableselector.jsx";
import Question from "./components/Question.jsx";
import Timerbar from "./components/Timerbar.jsx";
import Answerinput from "./components/Answerinput.jsx";
function App() {
  return (
    <>
      <div className="flex flex-col gap-8 w-full h-dvh bg-amber-200 justify-center items-center  ">
        <Tableselector />
        <Question />
        <Timerbar />
        <Answerinput />
      </div>
    </>
  );
}

export default App;
