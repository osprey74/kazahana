/**
 * Free-form pronouns from `app.bsky.actor.profile` (max 20 graphemes), returned by the
 * AppView on profileViewBasic / profileView / profileViewDetailed. @atproto/api 0.20.16
 * has no type for it yet, so read it through a local cast.
 */
export function getPronouns(profile: unknown): string | undefined {
  const value = (profile as { pronouns?: unknown } | null | undefined)?.pronouns;
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}
