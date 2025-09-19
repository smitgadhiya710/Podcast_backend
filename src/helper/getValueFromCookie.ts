export function getValueFromCookie(
  cookie: string,
  findvalue: string
): string | undefined {
  const string = cookie
    .split(";")
    .map((cookie) => cookie.split("="))
    .find(([key, _]) => key.trim() === findvalue);

  return string ? string[1] : undefined;
}
