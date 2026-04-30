import { ReactNode } from "react";

type LayoutBaseProps = {
  heading: ReactNode;
  body: ReactNode;
};

export function LayoutA({ heading, body }: LayoutBaseProps) {
  return (
    <>
      <div className="layout-a-heading">{heading}</div>
      <div className="layout-a-body">{body}</div>
    </>
  );
}

export function LayoutB({ heading, body }: LayoutBaseProps) {
  return (
    <>
      <div className="layout-heading">{heading}</div>
      <div className="layout-b-body">{body}</div>
    </>
  );
}

export function LayoutC({ heading, body }: LayoutBaseProps) {
  return (
    <>
      <div className="layout-heading">{heading}</div>
      <div className="layout-c-body">{body}</div>
    </>
  );
}

type LayoutDProps = {
  heading: ReactNode;
  left: ReactNode;
  right: ReactNode;
};

export function LayoutD({ heading, left, right }: LayoutDProps) {
  return (
    <>
      <div className="layout-heading">{heading}</div>
      <div className="layout-d-body">
        <div>{left}</div>
        <div>{right}</div>
      </div>
    </>
  );
}

export function LayoutE({ heading, body }: LayoutBaseProps) {
  return (
    <>
      <div className="layout-heading">{heading}</div>
      <div className="layout-e-body">{body}</div>
    </>
  );
}

export function LayoutF({ heading, body }: LayoutBaseProps) {
  return (
    <>
      <div className="layout-heading">{heading}</div>
      <div className="layout-f-body">{body}</div>
    </>
  );
}
