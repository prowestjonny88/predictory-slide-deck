import { ReactNode } from "react";

export function Footer({ children }: { children: ReactNode }) {
  return <div className="slide-footer">{children}</div>;
}
