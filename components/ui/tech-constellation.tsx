"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  TECH_CONFIG,
  CATEGORY_COLORS,
  CATEGORY_POSITIONS,
  TECH_LEVELS,
  CATEGORY_LABELS,
  type TechStack,
  type TechLevel,
  type TechCategory,
} from "@/data/tech-stack";
import { useUmami } from "@/hooks/use-umami";

interface TechWithPosition extends TechStack {
  x: number;
  y: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
}

interface CategoryCenter {
  x: number;
  y: number;
  category: TechCategory;
}

interface ClickAnimation {
  skillName: string;
  startTime: number;
}

interface ExternalSelectionRequest {
  techName: string;
  requestId: number;
}

interface TechConstellationProps {
  externalSelectionRequest?: ExternalSelectionRequest | null;
  onSelectedTechsChange?: (selectedTechNames: string[]) => void;
  instructions?: string;
}

export function TechConstellation({
                                    externalSelectionRequest = null,
                                    onSelectedTechsChange,
                                    instructions = "Hover to reveal • Click techs to highlight • Click categories to filter",
                                  }: TechConstellationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const [selectedTechs, setSelectedTechs] = useState<Set<string>>(new Set());
  const [activeCategories, setActiveCategories] = useState<Set<string>>(
    new Set()
  );
  const [clickAnimation, setClickAnimation] = useState<ClickAnimation | null>(
    null
  );
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const techPositionsRef = useRef<TechWithPosition[]>([]);
  const categoryCentersRef = useRef<CategoryCenter[]>([]);
  const starParticlesRef = useRef<Star[]>([]);
  const animationRef = useRef<number | null>(null);
  const lastProcessedRequestIdRef = useRef<number>(-1);
  const isVisibleRef = useRef(true); // ← NOVO
  const containerObserverRef = useRef<IntersectionObserver | null>(null); // ← NOVO
  const { track } = useUmami();

  const SPACE_LABEL_RGB = "255,255,255";

  const initializeStars = useCallback((width: number, height: number) => {
    const stars: Star[] = [];
    for (let i = 0; i < 60; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.3 + 0.1,
      });
    }
    starParticlesRef.current = stars;
  }, []);

  const calculateCategoryCenters = useCallback((techs: TechWithPosition[]) => {
    const categoryTechs: Record<string, TechWithPosition[]> = {};

    techs.forEach((tech) => {
      if (!categoryTechs[tech.category]) {
        categoryTechs[tech.category] = [];
      }
      categoryTechs[tech.category].push(tech);
    });

    const centers: CategoryCenter[] = [];
    Object.entries(categoryTechs).forEach(([category, techsInCategory]) => {
      const avgX =
        techsInCategory.reduce((sum, t) => sum + t.x, 0) /
        techsInCategory.length;
      const avgY =
        techsInCategory.reduce((sum, t) => sum + t.y, 0) /
        techsInCategory.length;
      centers.push({ x: avgX, y: avgY, category: category as TechCategory });
    });

    categoryCentersRef.current = centers;
  }, []);

  const initializePositions = useCallback(
    (width: number, height: number) => {
      const padding = width > 768 ? 100 : 60;
      const effectiveWidth = width - padding * 2;
      const effectiveHeight = height - padding * 2;

      const positions = TECH_CONFIG.map((tech, index) => {
        const categoryPos = CATEGORY_POSITIONS[tech.category];
        const angle = (index * 137.5 * Math.PI) / 180;
        const radius = 40 + Math.random() * 70;

        const x =
          padding + categoryPos.cx * effectiveWidth + Math.cos(angle) * radius;
        const y =
          padding +
          categoryPos.cy * effectiveHeight +
          Math.sin(angle) * radius;

        return { ...tech, x, y };
      });

      const iterations = 80;
      const minDistance = 55;

      for (let iter = 0; iter < iterations; iter++) {
        positions.forEach((tech1, i) => {
          positions.forEach((tech2, j) => {
            if (i === j) return;

            const dx = tech2.x - tech1.x;
            const dy = tech2.y - tech1.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < minDistance && distance > 0) {
              const force = (minDistance - distance) / distance;
              tech1.x -= dx * force * 0.08;
              tech1.y -= dy * force * 0.08;
            }
          });
        });
      }

      techPositionsRef.current = positions;
      calculateCategoryCenters(positions);

      if (starParticlesRef.current.length === 0) {
        initializeStars(width, height);
      }
    },
    [initializeStars, calculateCategoryCenters]
  );

  const toggleCategory = useCallback((category: string) => {
    track('tech_filter_click', { category });

    setActiveCategories((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(category)) {
        newSet.delete(category);
      } else {
        newSet.add(category);
      }

      setSelectedTechs((prevTechs) => {
        const updatedTechs = new Set(prevTechs);

        if (newSet.size > 0) {
          updatedTechs.forEach((techName) => {
            const tech = techPositionsRef.current.find(
              (t) => t.name === techName
            );
            if (tech && !newSet.has(tech.category)) {
              updatedTechs.delete(techName);
            }
          });
        }

        return updatedTechs;
      });

      return newSet;
    });
  }, [track]);

  const toggleTechSelection = useCallback(
    (techName: string) => {
      const clickedTech = techPositionsRef.current.find(
        (t) => t.name === techName
      );
      if (!clickedTech) return;

      track('tech_click', { tech: techName, category: clickedTech.category });

      if (
        activeCategories.size > 0 &&
        !activeCategories.has(clickedTech.category)
      ) {
        setActiveCategories(new Set());
      }

      setSelectedTechs((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(techName)) {
          newSet.delete(techName);
        } else {
          newSet.add(techName);
        }
        return newSet;
      });

      setClickAnimation({ skillName: techName, startTime: Date.now() });
      setTimeout(() => setClickAnimation(null), 300);
    },
    [activeCategories, track]
  );

  const isTechVisible = useCallback(
    (tech: TechWithPosition) => {
      if (activeCategories.size === 0) return true;
      return activeCategories.has(tech.category);
    },
    [activeCategories]
  );

  const draw = useCallback(
    function drawFrame() {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      const { width, height } = dimensions;
      ctx.clearRect(0, 0, width, height);

      const currentTime = Date.now();

      starParticlesRef.current.forEach((star) => {
        ctx.fillStyle = `rgba(255,255,255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      const techs = techPositionsRef.current;

      ctx.lineWidth = 1.8;
      techs.forEach((tech1, i) => {
        if (!isTechVisible(tech1)) return;

        techs.forEach((tech2, j) => {
          if (i >= j || !isTechVisible(tech2)) return;
          if (tech1.category !== tech2.category) return;

          const dx = tech2.x - tech1.x;
          const dy = tech2.y - tech1.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 180) {
            const opacity = Math.max(0, 1 - distance / 180) * 0.35;
            const highlightOpacity =
              hoveredTech === tech1.name ||
              hoveredTech === tech2.name ||
              selectedTechs.has(tech1.name) ||
              selectedTechs.has(tech2.name)
                ? opacity * 3
                : opacity;

            ctx.strokeStyle = `${CATEGORY_COLORS[tech1.category]}${Math.round(highlightOpacity * 255)
              .toString(16)
              .padStart(2, "0")}`;
            ctx.beginPath();
            ctx.moveTo(tech1.x, tech1.y);
            ctx.lineTo(tech2.x, tech2.y);
            ctx.stroke();
          }
        });
      });

      techs.forEach((tech) => {
        const visible = isTechVisible(tech);
        if (!visible) return;

        const isHovered = hoveredTech === tech.name;
        const isSelected = selectedTechs.has(tech.name);
        const isAnimating = clickAnimation?.skillName === tech.name;
        const shouldShowLabel = isHovered || isSelected;

        const color = CATEGORY_COLORS[tech.category];
        const levelConfig = TECH_LEVELS[tech.level as TechLevel];

        const x = tech.x;
        const y = tech.y;

        let animationScale = 1.0;
        if (isAnimating && clickAnimation) {
          const elapsed = currentTime - clickAnimation.startTime;
          const progress = Math.min(elapsed / 300, 1);

          if (progress < 0.5) {
            animationScale = 1.0 + Math.sin(progress * Math.PI * 2) * 0.3;
          } else {
            animationScale = 1.0;
          }
        }

        const baseSize = levelConfig.size * 1.6;
        const nodeSize =
          (isHovered || isSelected ? baseSize * 1.6 : baseSize) *
          animationScale;

        const glowSize = levelConfig.glow * 1.5 * animationScale;
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, glowSize);

        if (isHovered || isSelected || isAnimating) {
          const intensity = isAnimating ? "FF" : "EE";
          gradient.addColorStop(0, `${color}${intensity}`);
          gradient.addColorStop(0.5, `${color}66`);
        } else {
          gradient.addColorStop(0, `${color}55`);
          gradient.addColorStop(0.5, `${color}22`);
        }
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, glowSize, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, nodeSize, 0, Math.PI * 2);
        ctx.fill();

        const highlightGradient = ctx.createRadialGradient(
          x - nodeSize * 0.3,
          y - nodeSize * 0.3,
          0,
          x,
          y,
          nodeSize
        );
        highlightGradient.addColorStop(0, "rgba(255,255,255,0.4)");
        highlightGradient.addColorStop(1, "transparent");
        ctx.fillStyle = highlightGradient;
        ctx.beginPath();
        ctx.arc(x, y, nodeSize, 0, Math.PI * 2);
        ctx.fill();

        if (shouldShowLabel) {
          const labelColor = SPACE_LABEL_RGB;

          ctx.fillStyle = `rgba(${labelColor},1)`;
          ctx.font = "700 15px Space Grotesk, sans-serif";
          ctx.textAlign = "center";
          ctx.shadowColor = "rgba(0,0,0,0.9)";
          ctx.shadowBlur = 6;
          ctx.fillText(tech.name, x, y - (nodeSize + 14));

          ctx.font = "500 11px Space Grotesk, sans-serif";
          ctx.fillStyle = `rgba(${labelColor},0.7)`;
          ctx.fillText(tech.level.toUpperCase(), x, y - (nodeSize + 30));
          ctx.shadowBlur = 0;
        }
      });

      const labelColor = SPACE_LABEL_RGB;
      categoryCentersRef.current.forEach(({ x, y, category }) => {
        const visible =
          activeCategories.size === 0 || activeCategories.has(category);
        if (!visible) return;

        ctx.fillStyle = `rgba(${labelColor},0.4)`;
        ctx.font = "500 12px Space Grotesk, sans-serif";
        ctx.textAlign = "center";
        ctx.letterSpacing = "1px";

        const categoryLabel = CATEGORY_LABELS[category];
        ctx.fillText(categoryLabel.toUpperCase(), x, y);
      });

      animationRef.current = requestAnimationFrame(drawFrame);
    },
    [
      dimensions,
      hoveredTech,
      selectedTechs,
      isTechVisible,
      activeCategories,
      clickAnimation,
    ]
  );

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const { offsetWidth, offsetHeight } = containerRef.current;
        setDimensions({ width: offsetWidth, height: offsetHeight });
        initializePositions(offsetWidth, offsetHeight);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [initializePositions]);

  // ← NOVO: Intersection Observer - pausa quando fora do viewport
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;

          if (!entry.isIntersecting) {
            if (animationRef.current) {
              cancelAnimationFrame(animationRef.current);
              animationRef.current = null;
            }
          } else {
            if (!animationRef.current && dimensions.width && dimensions.height) {
              animationRef.current = requestAnimationFrame(draw);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: "50px" }
    );

    observer.observe(container);
    containerObserverRef.current = observer;

    return () => observer.disconnect();
  }, [draw, dimensions]);

  useEffect(() => {
    if (dimensions.width && dimensions.height) {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      animationRef.current = requestAnimationFrame(draw);
    }
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [draw, dimensions]);

  // ← ATUALIZADO: Verifica isVisibleRef antes de reiniciar
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
          animationRef.current = null;
        }
      } else {
        if (!animationRef.current && dimensions.width && dimensions.height && isVisibleRef.current) {
          animationRef.current = requestAnimationFrame(draw);
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [draw, dimensions]);

  useEffect(() => {
    if (!externalSelectionRequest) return;
    if (
      externalSelectionRequest.requestId ===
      lastProcessedRequestIdRef.current
    )
      return;

    lastProcessedRequestIdRef.current = externalSelectionRequest.requestId;
    toggleTechSelection(externalSelectionRequest.techName);
  }, [externalSelectionRequest, toggleTechSelection]);

  useEffect(() => {
    onSelectedTechsChange?.(Array.from(selectedTechs));
  }, [selectedTechs, onSelectedTechsChange]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      let found: string | null = null;
      let minDistance = Infinity;

      techPositionsRef.current.forEach((tech) => {
        if (!isTechVisible(tech)) return;

        const dx = x - tech.x;
        const dy = y - tech.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const levelConfig = TECH_LEVELS[tech.level as TechLevel];
        const threshold = levelConfig.size * 1.6 + 10;

        if (distance < threshold && distance < minDistance) {
          minDistance = distance;
          found = tech.name;
        }
      });

      setHoveredTech(found);
    },
    [isTechVisible]
  );

  const handleCanvasClick = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      let clickedTech: string | null = null;
      let minDistance = Infinity;

      techPositionsRef.current.forEach((tech) => {
        if (!isTechVisible(tech)) return;

        const dx = x - tech.x;
        const dy = y - tech.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        const levelConfig = TECH_LEVELS[tech.level as TechLevel];
        const threshold = levelConfig.size * 1.6 + 10;

        if (distance < threshold && distance < minDistance) {
          minDistance = distance;
          clickedTech = tech.name;
        }
      });

      if (clickedTech) {
        toggleTechSelection(clickedTech);
      }
    },
    [isTechVisible, toggleTechSelection]
  );

  const handleMouseLeave = useCallback(() => {
    setHoveredTech(null);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[500px] md:h-[600px] overflow-hidden rounded-2xl bg-black"
    >
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/75 to-transparent"
        aria-hidden="true"
      />

      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        className="w-full h-full cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleCanvasClick}
        role="img"
        aria-label="Interactive 3D technology skills visualization"
      />

      <div className="absolute bottom-4 left-4 right-4 max-[900px]:bottom-2 max-[900px]:left-2 max-[900px]:right-2">
        <div className="flex flex-wrap gap-2 justify-center px-2 py-2 max-[900px]:gap-1.5 max-[900px]:px-1 max-[900px]:py-1">
          {Object.entries(CATEGORY_COLORS).map(([category, color]) => {
            const isActive = activeCategories.has(category);
            const isAnyActive = activeCategories.size > 0;
            const shouldHighlight = !isAnyActive || isActive;

            return (
              <button
                key={category}
                onClick={() => toggleCategory(category)}
                type="button"
                aria-pressed={isActive}
                aria-label={`Filter by ${CATEGORY_LABELS[category as TechCategory]}`}
                className={`
                  inline-flex items-center gap-1.5 px-2 py-1 rounded-lg transition-all duration-300 cursor-pointer
                  active:scale-95 active:duration-100
                  max-[900px]:gap-1 max-[900px]:px-1.5 max-[900px]:py-0.5 max-[900px]:rounded-md
                  ${shouldHighlight ? "opacity-100" : "opacity-30 hover:opacity-60"}
                `}
              >
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 max-[900px]:w-2.5 max-[900px]:h-2.5 ${
                    shouldHighlight ? "scale-110 shadow-lg" : "scale-100"
                  }`}
                  style={{
                    backgroundColor: color as string,
                    boxShadow: shouldHighlight ? `0 0 8px ${color}` : "none",
                  }}
                  aria-hidden="true"
                />
                <span
                  className={`text-[10px] sm:text-[11px] md:text-xs capitalize whitespace-nowrap font-medium transition-colors duration-300 ${
                    shouldHighlight ? "text-white" : "text-white/50"
                  }`}
                >
                  {CATEGORY_LABELS[category as TechCategory] || category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="pointer-events-none absolute top-3 left-0 right-0 px-3 text-center text-[10px] sm:text-[11px] md:text-xs leading-relaxed text-slate-400 font-mono"
        aria-hidden="true"
      >
        {instructions}
      </div>
    </div>
  );
}
