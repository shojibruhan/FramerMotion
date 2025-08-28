/* eslint-disable no-unused-vars */
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import React, { useEffect } from "react";

const Counter = () => {
  const count = useMotionValue(0);
  const roundedValue = useTransform(count, Math.round);

  useEffect(() => {
    const animation = animate(count, 100, { duration: 2 });
    console.log("useEffect");

    return animation.stop;
  }, [count]);
  return <motion.div>{roundedValue}</motion.div>;
};

export default Counter;
