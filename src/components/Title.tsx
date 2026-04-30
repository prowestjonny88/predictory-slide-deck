type TitleProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export function Title({ eyebrow, title, subtitle }: TitleProps) {
  return (
    <header className="title-block">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h1>{title}</h1>
      {subtitle ? <p className="subtitle">{subtitle}</p> : null}
    </header>
  );
}
