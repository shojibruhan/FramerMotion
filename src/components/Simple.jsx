// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import React from "react";
const Simple = () => {
  return (
    <motion.div
      className="bg-red-500 w-32 h-32 border rounded-full"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
    />
  );
};

export default Simple;
