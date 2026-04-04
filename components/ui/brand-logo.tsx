interface BrandLogoProps {
  className?: string;
  showSymbol?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  asLink?: boolean;
  symbolGap?: "none" | "tight" | "normal";
}

export function BrandLogo({
  className = "",
  showSymbol = true,
  size = "sm",
  asLink = false,
  symbolGap = "normal",
}: BrandLogoProps) {
  const sizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  const symbolMarginClasses = {
    none: "mr-0",
    tight: "mr-1",
    normal: "mr-2",
  };

  const content = (
    <>
      {showSymbol && (
        <span
          className={`${sizeClasses[size]} font-mono text-primary font-semibold tracking-tighter transition-transform ${symbolMarginClasses[symbolGap]} ${
            asLink ? "group-hover:scale-110" : ""
          }`}
          aria-hidden="true"
        >
          {"</>"}
        </span>
      )}
      <span className={`font-mono ${sizeClasses[size]} text-foreground`}>
        renanfochetto<span className="text-primary">.dev</span>
      </span>
    </>
  );

  const baseClasses = `flex items-center`;

  if (asLink) {
    return (
      <a
        href="#hero"
        className={`${baseClasses} group cursor-pointer transition-transform active:scale-[0.97] ${className}`}
        aria-label="Renan Fochetto - Go to top"
      >
        {content}
      </a>
    );
  }

  return (
    <div className={`${baseClasses} ${className}`}>
      {content}
    </div>
  );
}
