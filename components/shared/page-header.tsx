import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-sage-light bg-white">
      <div className="container-page py-10 sm:py-14">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="max-w-4xl text-4xl sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-3xl text-lg text-muted-ink sm:text-xl">{intro}</p>}
        {children}
      </div>
    </header>
  );
}
