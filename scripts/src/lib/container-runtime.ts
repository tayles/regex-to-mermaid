export const CONTAINER_RUNTIMES = ['docker', 'podman'] as const;
export type ContainerRuntime = (typeof CONTAINER_RUNTIMES)[number];

export function isContainerRuntime(value: string): value is ContainerRuntime {
  return (CONTAINER_RUNTIMES as readonly string[]).includes(value);
}

/**
 * Picks the container CLI for the screenshot pipeline.
 * `CONTAINER_RUNTIME=podman` forces one; otherwise the first installed of docker, podman wins.
 */
export function pickContainerRuntime(
  env: Record<string, string | undefined>,
  isInstalled: (bin: string) => boolean,
): ContainerRuntime {
  const forced = env['CONTAINER_RUNTIME']?.trim();
  if (forced) {
    if (!isContainerRuntime(forced)) {
      throw new Error(
        `CONTAINER_RUNTIME must be one of ${CONTAINER_RUNTIMES.join(', ')} (got "${forced}")`,
      );
    }
    return forced;
  }
  const found = CONTAINER_RUNTIMES.find((bin) => isInstalled(bin));
  if (!found) {
    throw new Error(
      'Neither docker nor podman is installed. Install one, or run with --no-docker inside the Playwright image.',
    );
  }
  return found;
}
