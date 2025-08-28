import React from "react";
import ButtonTap from "./components/ButtonTap";
import KeyFrame from "./components/KeyFrame";
import Simple from "./components/Simple";

const App = () => {
  return (
    <div>
      <h1 className=" text-5xl text-cyan-300 bg-rose-400 text-center mb-10 font-semibold">
        Framer Motion
      </h1>
      <div className="flex flex-col justify-center items-center gap-10">
        <Simple />
        <KeyFrame />
        <ButtonTap />
      </div>
    </div>
  );
};

export default App;
