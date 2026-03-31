"use client";

import React from "react";
import {
  useScrollReveal,
  type UseScrollRevealOptions,
} from "@/hooks/use-scroll-reveal";
import {
  ANIMATION_DURATIONS,
  ANIMATION_EASINGS,
} from "@/config/animation-config";

export type RevealAnimation =
  | "fadeIn"
  | "fadeUp"
  | "fadeDown"
  | "fadeLeft"
  | "fadeRight"
  | "scaleIn"
  | "slideUp";

interface RevealProps extends UseScrollRevealOptions {
  animation?: RevealAnimation;
  duration?: number;
  easing?: keyof typeof ANIMATION_EASINGS;
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

const ANIMATION_STATES: Record<
  RevealAnimation,
  { initial: string; visible: string }
> = {
  fadeIn: {
    initial: "opacity-0",
    visible: "opacity-100",
  },
  fadeUp: {
    initial: "opacity-0 translate-y-8",
    visible: "opacity-100 translate-y-0",
  },
  fadeDown: {
    initial: "opacity-0 -translate-y-8",
    visible: "opacity-100 translate-y-0",
  },
  fadeLeft: {
    initial: "opacity-0 translate-x-8",
    visible: "opacity-100 translate-x-0",
  },
  fadeRight: {
    initial: "opacity-0 -translate-x-8",
    visible: "opacity-100 translate-x-0",
  },
  scaleIn: {
    initial: "opacity-0 scale-95",
    visible: "opacity-100 scale-100",
  },
  slideUp: {
    initial: "translate-y-12",
    visible: "translate-y-0",
  },
};

export function Reveal({
                         animation = "fadeUp",
                         duration = ANIMATION_DURATIONS.reveal,
                         easing = "default",
                         threshold,
                         once = true,
                         delay,
                         rootMargin,
                         children,
                         className = "",
                         as: Component = "div",
                       }: RevealProps) {
  const { ref, isVisible } = useScrollReveal({
    threshold,
    once,
    delay,
    rootMargin,
  });

  const states = ANIMATION_STATES[animation];

  return (
    <Component
      ref={ref as React.Ref<any>}
      className={`transition-[opacity,transform] ${states.initial} ${
        isVisible ? states.visible : ""
      } ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: ANIMATION_EASINGS[easing],
      }}
    >
      {children}
    </Component>
  );
}

interface RevealStaggerProps {
  children: React.ReactNode;
  staggerDelay?: number;
  animation?: RevealAnimation;
  threshold?: number;
  className?: string;
}

export function RevealStagger({
                                children,
                                staggerDelay = 100,
                                animation = "fadeUp",
                                threshold,
                                className,
                              }: RevealStaggerProps) {
  const childrenArray = React.Children.toArray(children);

  return (
    <>
      {childrenArray.map((child, index) => (
        <Reveal
          key={index}
          animation={animation}
          threshold={threshold}
          delay={index * staggerDelay}
          className={className}
        >
          {child}
        </Reveal>
      ))}
    </>
  );
}
