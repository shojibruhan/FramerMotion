// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";
import React from "react";

const TextSlide = () => {
  const message = "I'm Shojib Hossain Ruhan. A Full Stack Developer.";
  const wordArray = message.split(" ");
  return (
    <div className="text-2xl text-center m-4">
      {wordArray.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 1,
            delay: index / 10,
          }}
        >
          {word}{" "}
        </motion.span>
      ))}
    </div>
  );
};

export default TextSlide;
