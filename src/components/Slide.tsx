import { ReactNode } from "react";
import { Footer } from "./Footer";
import { SourceNote } from "./SourceNote";

type SlideVariant = "default" | "cover" | "technical" | "impact";

type SlideProps = {
  children: ReactNode;
  variant?: SlideVariant;
  footer?: string;
  source?: string;
};

export function Slide({
  children,
  variant = "default",
  footer = "Predictory",
  source,
}: SlideProps) {
  return (
    <section className={`slide slide-${variant}`}>
      <div className="slide-inner">{children}</div>
      {source ? <SourceNote>{source}</SourceNote> : null}
      <Footer>{footer}</Footer>
    </section>
  );
}
