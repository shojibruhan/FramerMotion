/* eslint-disable no-unused-vars */
import { motion } from "motion/react";
import React from "react";

const shapeVariant = {
  initial: {
    opacity: 0,
    y: "-100vh",
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      //   delay: 1,
      duration: 2,
      type: "spring",
    },
  },
};

const childVariants = {
  initial: {
    scale: 1,
  },
  animate: {
    scale: 2,

    transition: {
      duration: 2,
    },
  },
};
const Varaince = () => {
  return (
    <motion.div
      variants={shapeVariant}
      initial="initial"
      animate="animate"
      className="bg-green-700 w-32 h-32 border rounded m-4"
    >
      <motion.div
        variants={childVariants}
        className="bg-rose-700 w-12 h-12 border rounded-full m-2"
      />
    </motion.div>
  );
};

export default Varaince;
