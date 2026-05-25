import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

const buttonConfig = {
  primary: {
    image: "/assets/button/button-primary-core.png",
    imageWidth: 1156,
    imageHeight: 224,
  },
  secondary: {
    image: "/assets/button/button-secondary.png",
    imageWidth: 1156,
    imageHeight: 224,
  },
} as const;

export default function StrategyCallButton({
  href = "#contact",
  children = "Reach Out to us",
  className = "",
  variant = "primary",
}: {
  href?: string;
  children?: ReactNode;
  className?: string;
  variant?: ButtonVariant;
}) {
  const config = buttonConfig[variant];
  const isExternal = href.startsWith("http");

  return (
    <Link
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`strategy-call-button strategy-call-button-${variant} ${className}`}
    >
      <Image
        src={config.image}
        width={config.imageWidth}
        height={config.imageHeight}
        alt=""
        priority={variant === "primary"}
        className="strategy-call-button-image"
        aria-hidden="true"
      />
      <span className="strategy-call-button-text">{children}</span>
    </Link>
  );
}
