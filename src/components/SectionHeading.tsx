import Reveal from '@/components/Reveal';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  const centered = align === 'center';
  return (
    <Reveal className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="heading-xl mt-4 text-4xl sm:text-5xl">{title}</h2>
      {description && (
        <p className="mt-5 text-lg leading-relaxed text-neutral-600">{description}</p>
      )}
    </Reveal>
  );
}
