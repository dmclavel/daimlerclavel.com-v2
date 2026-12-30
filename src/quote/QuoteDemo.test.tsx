import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { QuoteDemo } from './QuoteDemo.tsx';

const stubReducedMotion = (matches: boolean) => {
  vi.stubGlobal('matchMedia', () => ({ matches }));
};

const waitForTicks = (seconds: number) => {
  act(() => {
    vi.advanceTimersByTime(seconds * 1000);
  });
};

describe('QuoteDemo', () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date(2026, 11, 30, 12) });
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('shows a sell price, a buy price and the settlement date', () => {
    render(<QuoteDemo />);

    expect(screen.getByText('1.08421')).toBeInTheDocument();
    expect(screen.getByText('1.08430')).toBeInTheDocument();
    expect(screen.getByText('January 4, 2027')).toBeInTheDocument();
  });

  it('moves the price every second without announcing it', () => {
    render(<QuoteDemo />);
    vi.mocked(Math.random).mockReturnValue(1);

    waitForTicks(1);

    expect(screen.getByText('1.08432')).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('stops and announces the price when paused', () => {
    render(<QuoteDemo />);

    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));
    vi.mocked(Math.random).mockReturnValue(1);
    waitForTicks(5);

    expect(screen.getByRole('status')).toHaveTextContent(
      'Paused. Sell 1.08421, buy 1.08430.'
    );
    expect(screen.getByText('1.08421')).toBeInTheDocument();
  });

  it('starts again and clears the announcement when resumed', () => {
    render(<QuoteDemo />);
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }));

    fireEvent.click(screen.getByRole('button', { name: 'Resume' }));
    vi.mocked(Math.random).mockReturnValue(1);
    waitForTicks(1);

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
    expect(screen.getByText('1.08432')).toBeInTheDocument();
  });

  it('starts paused when the visitor prefers reduced motion', () => {
    stubReducedMotion(true);
    render(<QuoteDemo />);
    vi.mocked(Math.random).mockReturnValue(1);

    waitForTicks(5);

    expect(screen.getByRole('button', { name: 'Resume' })).toBeInTheDocument();
    expect(screen.getByText('1.08421')).toBeInTheDocument();
  });

  it.each([
    ['Italiano', 'Vendi', '1,08421', '4 gennaio 2027'],
    ['日本語', '売', '1.08421', '2027年1月4日'],
    ['العربية', 'بيع', '١٫٠٨٤٢١', '٤ يناير ٢٠٢٧'],
  ])('translates the quote to %s', (name, sell, price, date) => {
    render(<QuoteDemo />);

    fireEvent.click(screen.getByRole('radio', { name }));

    expect(screen.getByText(sell)).toBeInTheDocument();
    expect(screen.getByText(price)).toBeInTheDocument();
    expect(screen.getByText(date)).toBeInTheDocument();
  });
});
