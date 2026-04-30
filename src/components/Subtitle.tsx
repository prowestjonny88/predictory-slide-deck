import { ReactNode } from "react";

export function Subtitle({ children }: { children: ReactNode }) {
  return <p className="subtitle">{children}</p>;
}
