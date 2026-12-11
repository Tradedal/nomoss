/** RFC 3986 encodes these characters even though encodeURIComponent leaves them as written. */
const uriReservedCharacters = /[!'()*]/g;

/**
 * SigV4 uses the same escaped segments as the request's labels. Encode greedy
 * labels segment by segment to keep their slashes as path separators.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (HTTP label serialization)
 */
export const encodeUri = (value: string) =>
  encodeURIComponent(value).replace(
    uriReservedCharacters,
    (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`,
  );
