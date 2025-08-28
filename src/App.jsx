import React from "react";
import ScrollReveal from "./components/Advance/ScrollReveal";
// import Counter from "./components/Advance/Counter";
// import Varaince from "./components/Varaince";
// import ButtonTap from "./components/ButtonTap";
// import KeyFrame from "./components/KeyFrame";
// import Simple from "./components/Simple";
// import TextSlide from "./components/TextSlide";
// import TransitionTyoe from "./components/TransitionTyoe";

const App = () => {
  return (
    <div className="bg-amber-100 h-full p-3 mb-1">
      {/* <h1 className=" text-5xl text-cyan-300 bg-rose-400 text-center mb-10 font-semibold">
        Framer Motion
      </h1>
      <div className="grid grid-cols-2 justify-around items-center gap-2 ml-10 mb-5 ">
        <Simple />
        <KeyFrame />
        <ButtonTap />
        <TextSlide />
      </div>
      <div>
        <TransitionTyoe />
      </div> */}
      {/* <Varaince /> */}
      {/* <Counter /> */}
      <ScrollReveal />
    </div>
  );
};

export default App;
