interface BrandLogoProps {
  className?: string;
  showSymbol?: boolean;
  size?: "sm" | "md" | "lg" | "xl";
  asLink?: boolean;
}

export function BrandLogo({
                            className = "",
                            showSymbol = true,
                            size = "sm",
                            asLink = false,
                          }: BrandLogoProps) {
  const sizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  const symbolSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
    xl: "text-xl",
  };

  const content = (
    <>
      {showSymbol && (
        <span
          className={`${symbolSizes[size]} font-mono text-primary font-semibold tracking-tighter transition-transform ${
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

  if (asLink) {
    return (
      <a
        href="#hero"
        className={`flex items-center gap-2 group cursor-pointer transition-transform active:scale-[0.97] ${className}`}
        aria-label="Renan Fochetto - Go to top"
      >
        {content}
      </a>
    );
  }

  return <div className={`flex items-center gap-2 ${className}`}>{content}</div>;
}
