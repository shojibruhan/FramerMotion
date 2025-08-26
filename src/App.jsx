import React from "react";
import Simple from "./components/Simple";

const App = () => {
  return (
    <div>
      <h1 className=" text-5xl text-cyan-300 bg-rose-400 text-center mb-10 font-semibold">
        Framer Motion
      </h1>
      <div className="flex justify-center items-center">
        <Simple />
      </div>
    </div>
  );
};

export default App;
