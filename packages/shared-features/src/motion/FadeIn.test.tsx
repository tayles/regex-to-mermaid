import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FadeIn, MotionRoot } from './FadeIn.tsx';

describe('FadeIn', () => {
  it('renders children inside the motion root', () => {
    render(
      <MotionRoot>
        <FadeIn as="section">
          <h2>Hello</h2>
        </FadeIn>
      </MotionRoot>,
    );
    expect(screen.getByRole('heading', { name: 'Hello' })).toBeInTheDocument();
  });
});
