"use client"

import { motion, useInView } from "framer-motion";
import React from "react";

/**
 * @fileOverview A wrapper component for framer-motion animations triggered by a timeline ref.
 */
export const TimelineContent = ({ 
  children, 
  animationNum, 
  timelineRef, 
  customVariants, 
  as = "div",
  ...props 
}: any) => {
  const isInView = useInView(timelineRef, { once: true, amount: 0.1 });
  const Component = (motion as any)[as] || motion.div;

  return (
    <Component
      variants={customVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      custom={animationNum}
      {...props}
    >
      {children}
    </Component>
  );
};
