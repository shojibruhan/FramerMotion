/* eslint-disable no-unused-vars */
import { motion } from "motion/react";
import React from "react";

const shapeVariants = {
  initial: {
    opacity: 0,
    x: -50,
  },
  whileInView: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 1,
    },
  },
};
const Box = ({ text }) => {
  return (
    <motion.div
      variants={shapeVariants}
      initial="initial"
      whileInView="whileInView"
      viewport={{ once: false }}
      className="border bg-pink-300 rounded-sm w-32 h-32 text-black m-4 text-center"
    >
      {text}
    </motion.div>
  );
};
const ScrollReveal = () => {
  const greetings = [
    "Helllo",
    "World",
    "Welcome",
    "Please",
    "Come",
    "Good By",
    "Helllo",
    "World",
    "Welcome",
    "Please",
    "Come",
  ];
  return (
    <div>
      {greetings.map((greeting, index) => (
        <Box key={index} text={greeting} />
      ))}
    </div>
  );
};

export default ScrollReveal;
