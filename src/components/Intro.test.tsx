import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Intro } from './Intro.tsx';

describe('Intro', () => {
  it('names the page after Daimler', () => {
    render(<Intro />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Daimler Clavel' })
    ).toBeInTheDocument();
  });

  it.each([
    ['dmclavel@alum.up.edu.ph', /^mailto:dmclavel@alum\.up\.edu\.ph/],
    ['GitHub', /^https:\/\/github\.com\/dmclavel$/],
    ['LinkedIn', /^https:\/\/www\.linkedin\.com\/in\//],
  ])('links to %s', (name, href) => {
    render(<Intro />);

    expect(screen.getByRole('link', { name })).toHaveAttribute(
      'href',
      expect.stringMatching(href)
    );
  });
});
