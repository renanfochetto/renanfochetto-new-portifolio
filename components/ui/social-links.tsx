import { Github, Linkedin } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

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
  if (variant === "icon-only") {
    // Footer: apenas ícones com hover effect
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
              className="group/icon inline-block p-2.5 rounded-full border border-transparent hover:bg-primary hover:border-primary transition-all duration-300 active:scale-95 active:duration-100"
              aria-label={`${link.name} Profile`}
            >
              <Icon className="w-5 h-5 text-muted-foreground group-hover/icon:text-foreground dark:group-hover/icon:text-black transition-colors duration-300" />
            </a>
          );
        })}
      </div>
    );
  }

  // Default: ícone + label + underline effect (Hero/Contact)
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
            className="group inline-flex items-center gap-2.5 text-muted-foreground hover:text-foreground transition-all duration-300 relative active:scale-95 active:duration-100"
          >
            <Icon className="w-5 h-5" />
            <span className="text-base relative">
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
            </span>
          </a>
        );
      })}
    </div>
  );
}
