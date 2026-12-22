export function SectionHead({
  eyebrow,
  title,
  text,
  align = 'start',
  as: Tag = 'h2',
  id,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: 'start' | 'center';
  as?: 'h1' | 'h2';
  id?: string;
}) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <Tag id={id} className={`display ${Tag === 'h1' ? 'text-[clamp(2.4rem,1.6rem+3vw,4rem)]' : 'text-[clamp(2.1rem,1.4rem+2.4vw,3.5rem)]'}`}>
        {title}
      </Tag>
      {text ? <p className="lead mt-5">{text}</p> : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="container-site pt-12 pb-10 md:pt-16">
      {children}
      <div className="mt-8 max-w-3xl">
        <p className="eyebrow mb-5">{eyebrow}</p>
        <h1 className="display text-[clamp(2.5rem,1.5rem+3.4vw,4.75rem)]">{title}</h1>
        <p className="lead mt-6 max-w-2xl">{lead}</p>
      </div>
    </div>
  );
}
