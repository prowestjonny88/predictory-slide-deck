import { ReactNode } from "react";

export function SourceNote({ children }: { children: ReactNode }) {
  return <div className="source-note">Source: {children}</div>;
}
