/** Shared helpers for deciding concurrency and modes from the environment. */
export const isCI = (): boolean => process.env['CI'] === 'true' || process.env['CI'] === '1';

/** Local runs leave headroom for the editor; CI uses every core. */
export const workerBudget = (): string => (isCI() ? '100%' : '50%');

export const analyzeRequested = (): boolean => process.env['ANALYZE'] === 'true';
