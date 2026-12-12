const SITE_URL = 'https://hagag.sh';
export const SITE_NAME = 'hagag.sh';
export const SITE_DESCRIPTION =
  'Notes on building interfaces, developer tools, and the occasional split keyboard.';

export function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).href;
}
