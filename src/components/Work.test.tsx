import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Work } from './Work.tsx';

describe('Work', () => {
  it('is a labelled section with the newest job first', () => {
    render(<Work />);

    const section = screen.getByRole('region', { name: 'Work' });
    const jobs = within(section).getAllByRole('heading', { level: 3 });

    expect(jobs.map((job) => job.textContent)).toEqual([
      'Adaptive',
      'Samsung Vista',
      'InteReact',
    ]);
  });

  it.each([
    ['Adaptive', 'https://weareadaptive.com/'],
    ['Samsung Vista', 'https://www.youtube.com/watch?v=63CW27yukck'],
    ['InteReact', 'https://intereact-online.netlify.app/'],
  ])('links to %s', (name, href) => {
    render(<Work />);

    expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
  });
});
