'use client';

import React from 'react';
import { useScrollReveal, type UseScrollRevealOptions } from '@/hooks/use-scroll-reveal';
import { ANIMATION_DURATIONS, ANIMATION_EASINGS } from '@/lib/animation-config';

export type RevealAnimation =
  | 'fadeIn'
  | 'fadeUp'
  | 'fadeDown'
  | 'fadeLeft'
  | 'fadeRight'
  | 'scaleIn'
  | 'slideUp';

interface RevealProps extends UseScrollRevealOptions {
  /**
   * Tipo de animação
   * @default 'fadeUp'
   */
  animation?: RevealAnimation;

  /**
   * Duração da animação em ms
   * @default 700
   */
  duration?: number;

  /**
   * Easing da animação
   * @default 'default'
   */
  easing?: keyof typeof ANIMATION_EASINGS;

  /**
   * Conteúdo a ser revelado
   */
  children: React.ReactNode;

  /**
   * Classes adicionais
   */
  className?: string;

  /**
   * Tag HTML a ser usada
   * @default 'div'
   */
  as?: React.ElementType;
}

/**
 * Mapeia animações para classes CSS
 */
const ANIMATION_STATES: Record<RevealAnimation, { initial: string; visible: string }> = {
  fadeIn: {
    initial: 'opacity-0',
    visible: 'opacity-100',
  },
  fadeUp: {
    initial: 'opacity-0 translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  fadeDown: {
    initial: 'opacity-0 -translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  fadeLeft: {
    initial: 'opacity-0 translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  fadeRight: {
    initial: 'opacity-0 -translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  scaleIn: {
    initial: 'opacity-0 scale-95',
    visible: 'opacity-100 scale-100',
  },
  slideUp: {
    initial: 'translate-y-12',
    visible: 'translate-y-0',
  },
};

/**
 * Componente para revelar conteúdo conforme scroll
 *
 * @example
 * ```tsx
 * <Reveal animation="fadeUp" delay={200}>
 *   <h2>Title</h2>
 * </Reveal>
 *
 * <Reveal animation="scaleIn" threshold={0.3}>
 *   <Card />
 * </Reveal>
 * ```
 */
export function Reveal({
                         animation = 'fadeUp',
                         duration = ANIMATION_DURATIONS.reveal,
                         easing = 'default',
                         threshold,
                         once = true,
                         delay,
                         rootMargin,
                         children,
                         className = '',
                         as: Component = 'div',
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
      className={`transition-all ${states.initial} ${
        isVisible ? states.visible : ''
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

/**
 * Componente para criar efeito stagger (items aparecem em sequência)
 *
 * @example
 * ```tsx
 * <RevealStagger staggerDelay={100}>
 *   <Card />
 *   <Card />
 *   <Card />
 * </RevealStagger>
 * ```
 */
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
                                animation = 'fadeUp',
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
