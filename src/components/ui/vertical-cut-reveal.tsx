"use client"

import { motion } from "framer-motion";
import React from "react";

/**
 * @fileOverview Animates text reveal with a "cut" effect by splitting words or characters.
 */
export const VerticalCutReveal = ({ 
  children, 
  splitBy = "words", 
  staggerDuration = 0.1, 
  transition,
}: any) => {
  const text = typeof children === "string" ? children : "";
  const items = splitBy === "words" ? text.split(" ") : text.split("");

  return (
    <span className="inline-block overflow-hidden">
      {items.map((item, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{
              ...transition,
              delay: (transition?.delay || 0) + i * staggerDuration
            }}
          >
            {item}
          </motion.span>
        </span>
      ))}
    </span>
  );
};
