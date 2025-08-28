/* eslint-disable no-unused-vars */
import { motion } from "motion/react";
import React from "react";
const TransitionTyoe = () => {
  return (
    <div className="grid grid-cols-3 mt-20 mx-20 gap-10">
      <motion.div
        initial={{ opacity: 0, x: "-100vh" }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 3 }}
      >
        <h1>Learning Framer Motion</h1>
        <p>We Love Animation. Enjoing a Lot. Framer Motion is great.</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: "-100vh" }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 3, type: "spring" }}
      >
        <h1>Learning Framer Motion</h1>
        <p>We Love Animation. Enjoing a Lot. Framer Motion is great.</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: "-100vh" }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 3, type: "spring", bounce: 0.7 }}
      >
        <h1>Learning Framer Motion</h1>
        <p>We Love Animation. Enjoing a Lot. Framer Motion is great.</p>
      </motion.div>
    </div>
  );
};

export default TransitionTyoe;
