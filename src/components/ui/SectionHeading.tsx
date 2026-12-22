type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
};

const SectionHeading: React.FC<SectionHeadingProps> = ({ eyebrow, title, description, centered = false }) => (
  <div className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl`}>
    <p className="eyebrow mb-4">{eyebrow}</p>
    <h2 className="text-balance font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">{title}</h2>
    {description && <p className="mt-5 max-w-xl text-base leading-7 text-slate-400">{description}</p>}
  </div>
);

export default SectionHeading;
