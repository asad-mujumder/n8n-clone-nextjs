import 'server-only';

import { createPolarCore } from '@polar-sh/sdk/2026-10';

const polarEnv =
  process.env.POLAR_ENV !== undefined
    ? (process.env.POLAR_ENV as 'production' | 'sandbox')
    : process.env.NODE_ENV === 'production'
      ? 'production'
      : 'sandbox';

export const polarClient = createPolarCore({
  environment: polarEnv,
  accessToken: process.env.POLAR_ACCESS_TOKEN!,
});
