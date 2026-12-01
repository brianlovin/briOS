/**
 * Minimal homepage on `/`.
 *
 * When enabled, `/` hides site navigation and shows only the avatar, name,
 * and byline. Every other route keeps the existing chrome and pages.
 *
 * Revert with either change:
 * - Flip `MINIMAL_HOMEPAGE` to `false` (one-line code revert).
 * - Set `MINIMAL_HOMEPAGE=false` in the environment and rebuild. Next inlines
 *   this at build time, and an explicit true/false overrides the constant.
 *
 * Delete this module and the branches that call `isMinimalHomepageEnabled()`
 * to remove the mode entirely. The full homepage stays in `src/app/page.tsx`.
 */
export const MINIMAL_HOMEPAGE = true;

export function isMinimalHomepageEnabled(): boolean {
  const override = process.env.MINIMAL_HOMEPAGE?.trim().toLowerCase();
  if (override === "false" || override === "0") return false;
  if (override === "true" || override === "1") return true;
  return MINIMAL_HOMEPAGE;
}
