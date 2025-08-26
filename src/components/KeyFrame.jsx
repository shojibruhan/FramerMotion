/* eslint-disable no-unused-vars */
import { motion } from "motion/react";
import React from "react";

const KeyFrame = () => {
  return (
    <motion.div
      className="border bg-blue-500 mb-4 h-32 w-32"
      animate={{
        borderRadius: ["20%", "20%", "50%", "50%", "20%"],
        rotate: [0, 90, 180, 270],
      }}
      transition={{ duration: 1.7 }}
    />
  );
};

export default KeyFrame;
