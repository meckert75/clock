import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import ClockCard from './ClockCard.jsx';

test('renders all three hands and the timezone label', () => {
  const html = renderToStaticMarkup(
    <ClockCard time={new Date('2025-01-15T12:00:00Z')} timezone="UTC" />,
  );

  for (const hand of ['hour_hand', 'minute_hand', 'second_hand']) {
    expect(html).toContain(`id="${hand}"`);
  }
  expect(html).toContain('<p>UTC</p>');
});
