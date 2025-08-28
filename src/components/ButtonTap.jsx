// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import React from "react";

const ButtonTap = () => {
  return (
    <div className="flex flex-row justify-between gap-2">
      <motion.button
        className="bg-black text-white px-3 py-1 rounded-md text-2xl"
        whileTap={{ scale: 0.8 }}
        whileHover={{
          scale: 1.4,
        }}
      >
        Click Me
      </motion.button>
      <motion.button
        className="bg-black text-white px-3 py-1 rounded-md text-2xl"
        whileTap={{ scale: 0.8 }}
        whileHover={{
          scale: 1.4,
          transition: { yoyo: Infinity },
        }}
      >
        Click Me
      </motion.button>
    </div>
  );
};

export default ButtonTap;
