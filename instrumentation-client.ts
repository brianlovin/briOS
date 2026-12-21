import * as Sentry from "@sentry/nextjs";
import { initBotId } from "botid/client/core";

import { HN_BOTID_PROTECTED_ROUTES } from "@/lib/botid";
import { sentryOptions } from "@/lib/observability/sentry-options";

initBotId({
  protect: [...HN_BOTID_PROTECTED_ROUTES],
});

Sentry.init({
  ...sentryOptions,
  // Keep the ad-block tunnel on /monitoring. Markdown negotiation already skips that path.
  tunnel: { path: "/monitoring" },
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
