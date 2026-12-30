const CONTACT_LINKS = [
  {
    label: 'dmclavel@alum.up.edu.ph',
    href: 'mailto:dmclavel@alum.up.edu.ph?subject=Hello%20from%20your%20site',
  },
  { label: 'GitHub', href: 'https://github.com/dmclavel' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/daimler-clavel-592b14157/',
  },
];

export function Intro() {
  return (
    <header>
      <h1 className="text-display font-semibold">Daimler Clavel</h1>
      <p className="mt-[1.3em] max-w-[34em] text-lead">
        I&rsquo;m Daim, a senior UI developer at{' '}
        <a href="https://weareadaptive.com/">Adaptive</a>, where I build trading
        applications with TypeScript and RxJS. I care most about interfaces that
        work for everyone, in any language.
      </p>
      <p className="mt-[1.1em] max-w-[34em]">
        I&rsquo;m not looking for a new role, but I&rsquo;m always happy to talk
        front-end or join a good side project.
      </p>
      <ul className="mt-5 flex flex-wrap gap-x-7">
        {CONTACT_LINKS.map(({ label, href }) => (
          <li key={href}>
            <a href={href} className="inline-block py-2.5 font-semibold">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
