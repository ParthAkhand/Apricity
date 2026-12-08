"use client";
import { MotionConfig } from "framer-motion";

/** reducedMotion="user": framer-motion drops transform animations when the OS asks for less motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
