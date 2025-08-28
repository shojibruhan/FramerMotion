import React from "react";
import ButtonTap from "./components/ButtonTap";
import KeyFrame from "./components/KeyFrame";
import Simple from "./components/Simple";
import TextSlide from "./components/TextSlide";

const App = () => {
  return (
    <div>
      <h1 className=" text-5xl text-cyan-300 bg-rose-400 text-center mb-10 font-semibold">
        Framer Motion
      </h1>
      <div className="grid grid-cols-2 justify-around items-center gap-2 ml-10">
        <Simple />
        <KeyFrame />
        <ButtonTap />
        <TextSlide />
      </div>
    </div>
  );
};

export default App;
