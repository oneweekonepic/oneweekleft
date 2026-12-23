// Streaming platform availability.
// Disabled platforms retain their original URLs.
export const platformAvailability: Readonly<Record<string, boolean>> = {
  spotify: true,
  apple_music: true,
  amazon_music: true,
  youtube_music: true,
  deezer: true,
  tidal: false,
  qobuz: true,
};

export function isPlatformEnabled(name: string): boolean {
  return platformAvailability[name] !== false;
}
