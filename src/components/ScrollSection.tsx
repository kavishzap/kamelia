import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  id?: string;
};

/** Full-width section band with the site gutter. */
export function ScrollSection({ children, className = "", id }: Props) {
  return (
    <section id={id} className={`gutter py-16 sm:py-20 lg:py-28 ${className}`.trim()}>
      <div className="mx-auto max-w-[1400px]">{children}</div>
    </section>
  );
}
