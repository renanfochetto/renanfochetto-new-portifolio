"use client";

import React from "react";
import { useEffect, useRef, useState, useCallback } from "react";
import { useTheme } from "@/components/theme-provider";

interface Skill {
  name: string;
  category: string;
  x?: number;
  y?: number;
}

const skills: Skill[] = [
  // Core Languages
  { name: "HTML", category: "core" },
  { name: "CSS", category: "core" },
  { name: "JavaScript", category: "core" },
  { name: "TypeScript", category: "core" },

  // Frameworks
  { name: "React", category: "framework" },
  { name: "Next.js", category: "framework" },
  { name: "Vue.js", category: "framework" },
  { name: "Angular", category: "framework" },

  // Mobile
  { name: "React Native", category: "mobile" },
  { name: "Expo", category: "mobile" },

  // Styling
  { name: "Tailwind", category: "styling" },
  { name: "SASS", category: "styling" },
  { name: "SCSS", category: "styling" },
  { name: "Bootstrap", category: "styling" },

  // Tools & Bundlers
  { name: "Git", category: "tools" },
  { name: "GitHub", category: "tools" },
  { name: "Vite", category: "tools" },
  { name: "WebPack", category: "tools" },
  { name: "Docker", category: "tools" },

  // Testing
  { name: "Jest", category: "testing" },
  { name: "Cypress", category: "testing" },
  { name: "PlayWright", category: "testing" },

  // Backend & APIs
  { name: "Node.js", category: "backend" },
  { name: "REST API", category: "backend" },
  { name: "GraphQL", category: "backend" },
  { name: "PostgreSQL", category: "backend" },
  { name: "Supabase", category: "backend" },

  // Automation
  { name: "N8N", category: "automation" },

  // Dev Tools
  { name: "VS Code", category: "devtools" },
  { name: "WebStorm", category: "devtools" },
  { name: "Figma", category: "devtools" },
  { name: "DevTools", category: "devtools" },
  { name: "Vercel", category: "devtools" },
];

const categoryColors: Record<string, string> = {
  core: "#60A5FA",
  framework: "#34D399",
  mobile: "#F472B6",
  styling: "#FBBF24",
  tools: "#A78BFA",
  testing: "#FB923C",
  backend: "#2DD4BF",
  devtools: "#94A3B8",
  automation: "#F43F5E",
};

const categoryPositions: Record<string, { cx: number; cy: number }> = {
  core: { cx: 0.2, cy: 0.3 },
  framework: { cx: 0.5, cy: 0.2 },
  mobile: { cx: 0.8, cy: 0.25 },
  styling: { cx: 0.15, cy: 0.65 },
  tools: { cx: 0.35, cy: 0.75 },
  testing: { cx: 0.6, cy: 0.8 },
  backend: { cx: 0.8, cy: 0.6 },
  devtools: { cx: 0.5, cy: 0.5 },
  automation: { cx: 0.85, cy: 0.85 },
};

export function SkillsConstellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const skillPositionsRef = useRef<Skill[]>([]);
  const animationRef = useRef<number>();
  const mouseRef = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  // Initialize skill positions
  const initializePositions = useCallback(
    (width: number, height: number) => {
      const padding = 60;
      const effectiveWidth = width - padding * 2;
      const effectiveHeight = height - padding * 2;

      skillPositionsRef.current = skills.map((skill, index) => {
        const categoryPos = categoryPositions[skill.category];
        const angle = (index * 137.5 * Math.PI) / 180; // Golden angle
        const radius = 30 + Math.random() * 50;

        return {
          ...skill,
          x:
            padding +
            categoryPos.cx * effectiveWidth +
            Math.cos(angle) * radius,
          y:
            padding +
            categoryPos.cy * effectiveHeight +
            Math.sin(angle) * radius,
        };
      });
    },
    []
  );

  // Draw canvas
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const { width, height } = dimensions;
    ctx.clearRect(0, 0, width, height);

    const skillPositions = skillPositionsRef.current;
    timeRef.current += 0.005;

    // Theme-aware colors
    const labelColor = isDark ? "255,255,255" : "15,23,42";
    const crossCategoryLine = isDark ? "255,255,255" : "15,23,42";

    // Draw connections between same category
    ctx.lineWidth = 1;
    skillPositions.forEach((skill1, i) => {
      skillPositions.forEach((skill2, j) => {
        if (i >= j) return;
        if (!skill1.x || !skill1.y || !skill2.x || !skill2.y) return;

        const dx = skill2.x - skill1.x;
        const dy = skill2.y - skill1.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // Connect same category or close nodes
        if (skill1.category === skill2.category && distance < 200) {
          const opacity = Math.max(0, 1 - distance / 200) * 0.4;
          ctx.strokeStyle = `${categoryColors[skill1.category]}${Math.round(opacity * 255)
            .toString(16)
            .padStart(2, "0")}`;
          ctx.beginPath();
          ctx.moveTo(skill1.x, skill1.y);
          ctx.lineTo(skill2.x, skill2.y);
          ctx.stroke();
        } else if (distance < 100) {
          // Cross-category connections
          const opacity = Math.max(0, 1 - distance / 100) * 0.15;
          ctx.strokeStyle = `rgba(${crossCategoryLine},${opacity})`;
          ctx.beginPath();
          ctx.moveTo(skill1.x, skill1.y);
          ctx.lineTo(skill2.x, skill2.y);
          ctx.stroke();
        }
      });
    });

    // Draw nodes
    skillPositions.forEach((skill) => {
      if (!skill.x || !skill.y) return;

      const isHovered = hoveredSkill === skill.name;
      const color = categoryColors[skill.category];

      // Subtle floating animation
      const floatX = Math.sin(timeRef.current + skill.x * 0.01) * 2;
      const floatY = Math.cos(timeRef.current + skill.y * 0.01) * 2;
      const x = skill.x + floatX;
      const y = skill.y + floatY;

      // Mouse interaction
      const dx = mouseRef.current.x - x;
      const dy = mouseRef.current.y - y;
      const distToMouse = Math.sqrt(dx * dx + dy * dy);
      const mouseInfluence = Math.max(0, 1 - distToMouse / 150);

      // Glow effect
      const glowSize = isHovered ? 25 : 12 + mouseInfluence * 8;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, glowSize);
      gradient.addColorStop(0, `${color}80`);
      gradient.addColorStop(0.5, `${color}30`);
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, glowSize, 0, Math.PI * 2);
      ctx.fill();

      // Node circle
      const nodeSize = isHovered ? 6 : 4 + mouseInfluence * 2;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, nodeSize, 0, Math.PI * 2);
      ctx.fill();

      // Label
      if (isHovered || mouseInfluence > 0.3) {
        const labelOpacity = isHovered ? 1 : mouseInfluence;
        ctx.fillStyle = `rgba(${labelColor},${labelOpacity})`;
        ctx.font = `${isHovered ? "600 14px" : "500 12px"} Space Grotesk, sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText(skill.name, x, y - 15);
      }
    });

    animationRef.current = requestAnimationFrame(draw);
  }, [dimensions, hoveredSkill]);

  // Handle resize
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

  // Animation loop
  useEffect(() => {
    if (dimensions.width && dimensions.height) {
      animationRef.current = requestAnimationFrame(draw);
    }
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [draw, dimensions, isDark]);

  // Mouse tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseRef.current = { x, y };

    // Check for hover
    let found = false;
    skillPositionsRef.current.forEach((skill) => {
      if (!skill.x || !skill.y) return;
      const floatX = Math.sin(timeRef.current + skill.x * 0.01) * 2;
      const floatY = Math.cos(timeRef.current + skill.y * 0.01) * 2;
      const dx = x - (skill.x + floatX);
      const dy = y - (skill.y + floatY);
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 20) {
        setHoveredSkill(skill.name);
        found = true;
      }
    });
    if (!found) setHoveredSkill(null);
  };

  return (
    <div ref={containerRef} className="relative w-full h-[500px] md:h-[600px]">
      <canvas
        ref={canvasRef}
        width={dimensions.width}
        height={dimensions.height}
        className="w-full h-full cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          setHoveredSkill(null);
          mouseRef.current = { x: -1000, y: -1000 };
        }}
      />

      {/* Legend */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-3 justify-center">
        {Object.entries(categoryColors).map(([category, color]) => (
          <div key={category} className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-xs text-muted-foreground capitalize">
              {category === "devtools" ? "Dev Tools" : category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
