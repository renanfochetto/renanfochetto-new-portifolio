"use client";

import { Github, Linkedin } from "@/lib/icons";
import { SOCIAL_LINKS } from "@/data/constants";
import { useUmami } from "@/hooks/use-umami";

const iconMap = {
  github: Github,
  linkedin: Linkedin,
};

interface SocialLinksProps {
  variant?: "default" | "icon-only";
  className?: string;
}

export function SocialLinks({
                              variant = "default",
                              className = "",
                            }: SocialLinksProps) {
  const { track } = useUmami();

  const handleClick = (platform: string) => {
    track("social_click", { platform });
  };

  if (variant === "icon-only") {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        {SOCIAL_LINKS.map((link) => {
          const Icon = iconMap[link.icon as keyof typeof iconMap];

          return (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleClick(link.name)}
              className="group/icon inline-block rounded-full border border-transparent p-2.5 transition-[border-color,background-color] duration-300 hover:border-primary hover:bg-primary active:scale-95 active:duration-100"
              aria-label={link.name}
            >
              <Icon
                className="h-5 w-5 text-muted-foreground transition-colors duration-300 group-hover/icon:text-foreground dark:group-hover/icon:text-black"
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {SOCIAL_LINKS.map((link) => {
        const Icon = iconMap[link.icon as keyof typeof iconMap];

        return (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleClick(link.name)}
            className="group relative inline-flex items-center gap-2.5 text-muted-foreground transition-colors duration-300 hover:text-foreground active:scale-95 active:duration-100"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span className="relative text-base">
              {link.name}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-[width] duration-300 group-hover:w-full" />
            </span>
          </a>
        );
      })}
    </div>
  );
}
