const JOBS = [
  {
    name: 'Adaptive',
    href: 'https://weareadaptive.com/',
    when: 'Senior UI developer, since November 2023',
    description:
      'Trading applications built on reactive programming, with TypeScript, RxJS, Vite and Cypress.',
  },
  {
    name: 'Samsung Vista',
    href: 'https://www.youtube.com/watch?v=63CW27yukck',
    when: 'Front-end engineer at Samsung R&D Institute, 2021 to 2023',
    description:
      'Components for a platform that helps network teams spot anomalies and trace what caused them.',
  },
  {
    name: 'InteReact',
    href: 'https://intereact-online.netlify.app/',
    when: 'Undergraduate thesis, 2019 to 2020',
    description:
      'An online classroom for language learners in English and Italian, with live lessons, translated chat and localized dates and numbers.',
  },
];

export function Work() {
  return (
    <section
      aria-labelledby="work"
      className="mx-auto max-w-page px-gutter pb-section-end"
    >
      <h2 id="work" className="text-heading font-semibold">
        Work
      </h2>
      <div className="mt-5.5 grid gap-x-jobs gap-y-7 thirds:grid-cols-3">
        {JOBS.map(({ name, href, when, description }) => (
          <article key={name} className="border-t-3 pt-3.5">
            <h3 className="text-title font-semibold">
              <a href={href}>{name}</a>
            </h3>
            <p className="mb-2.25 text-small">{when}</p>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
