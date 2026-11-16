import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AnalyticsProvider, useAnalytics } from './AnalyticsProvider.tsx';

function Probe() {
  const analytics = useAnalytics();
  return <output>{analytics.enabled ? 'on' : 'off'}</output>;
}

describe('AnalyticsProvider', () => {
  it('is a no-op without a key', () => {
    render(
      <AnalyticsProvider key="none" surface="app">
        <Probe />
      </AnalyticsProvider>,
    );
    expect(screen.getByRole('status')).toHaveTextContent('off');
  });

  it('useAnalytics works without any provider', () => {
    render(<Probe />);
    expect(screen.getByRole('status')).toHaveTextContent('off');
  });
});
