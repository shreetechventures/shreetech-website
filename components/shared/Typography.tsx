import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface TypographyProps {
  children: ReactNode;
  className?: string;
}

export function Display({
  children,
  className,
}: TypographyProps) {
  return (
    <h1
      className={cn(
        "font-[family-name:var(--font-manrope)] text-5xl font-extrabold leading-tight tracking-tight text-[var(--foreground)] md:text-6xl lg:text-7xl",
        className
      )}
    >
      {children}
    </h1>
  );
}

export function H1({
  children,
  className,
}: TypographyProps) {
  return (
    <h1
      className={cn(
        "font-[family-name:var(--font-manrope)] text-4xl font-bold leading-tight tracking-tight text-[var(--foreground)] md:text-5xl",
        className
      )}
    >
      {children}
    </h1>
  );
}

export function H2({
  children,
  className,
}: TypographyProps) {
  return (
    <h2
      className={cn(
        "font-[family-name:var(--font-manrope)] text-3xl font-bold leading-tight text-[var(--foreground)] md:text-4xl",
        className
      )}
    >
      {children}
    </h2>
  );
}

export function H3({
  children,
  className,
}: TypographyProps) {
  return (
    <h3
      className={cn(
        "font-[family-name:var(--font-manrope)] text-2xl font-semibold text-[var(--foreground)]",
        className
      )}
    >
      {children}
    </h3>
  );
}

export function Lead({
  children,
  className,
}: TypographyProps) {
  return (
    <p
      className={cn(
        "max-w-2xl text-lg leading-8 text-[var(--muted-foreground)] md:text-xl",
        className
      )}
    >
      {children}
    </p>
  );
}

export function Body({
  children,
  className,
}: TypographyProps) {
  return (
    <p
      className={cn(
        "text-base leading-7 text-[var(--muted-foreground)]",
        className
      )}
    >
      {children}
    </p>
  );
}

export function Small({
  children,
  className,
}: TypographyProps) {
  return (
    <p
      className={cn(
        "text-sm leading-6 text-[var(--muted-foreground)]",
        className
      )}
    >
      {children}
    </p>
  );
}