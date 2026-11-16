import { describe, expect, it } from 'vitest';

import { pickContainerRuntime } from './container-runtime.ts';

describe('pickContainerRuntime', () => {
  it('prefers docker, then podman', () => {
    expect(pickContainerRuntime({}, (b) => b === 'docker' || b === 'podman')).toBe('docker');
    expect(pickContainerRuntime({}, (b) => b === 'podman')).toBe('podman');
  });

  it('honours CONTAINER_RUNTIME and rejects unknown values', () => {
    expect(pickContainerRuntime({ CONTAINER_RUNTIME: 'podman' }, () => true)).toBe('podman');
    expect(() => pickContainerRuntime({ CONTAINER_RUNTIME: 'nerdctl' }, () => true)).toThrow(
      /CONTAINER_RUNTIME/u,
    );
  });

  it('explains when nothing is installed', () => {
    expect(() => pickContainerRuntime({}, () => false)).toThrow(/Neither docker nor podman/u);
  });
});
