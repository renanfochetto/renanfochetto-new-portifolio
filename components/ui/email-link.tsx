"use client";

import {ReactNode} from "react";
import {useUmami} from "@/hooks/use-umami";

type EmailLinkProps = {
  email: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function EmailLink({email, children, className = "", onClick}: EmailLinkProps) {
  const {track} = useUmami();

  const handleClick = () => {
    track('email_click');
    onClick?.();
  };

  return (
    <a
      href={`mailto:${email}`}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}
