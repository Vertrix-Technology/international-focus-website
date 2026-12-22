import type { HTMLAttributes } from "react";
import { Container } from "./Container";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  containerClassName?: string;
}

export function Section({
  children,
  className = "",
  containerClassName = "",
  ...props
}: SectionProps) {
  return (
    <section className={`py-16 sm:py-20 lg:py-24 ${className}`} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
