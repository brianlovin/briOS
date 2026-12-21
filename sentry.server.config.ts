// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

import { sentryOptions } from "@/lib/observability/sentry-options";

Sentry.init({
  ...sentryOptions,
  integrations: (defaults) => [...defaults, Sentry.serveTunnelIntegration({ path: "/monitoring" })],
});
