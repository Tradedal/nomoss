import { Schema } from "effect";

/**
 * The ContentDirectorySchema schema limits collection discovery to paths
 * relative to the working directory. Each segment starts with a letter or
 * digit, which excludes parent directory segments.
 */
export const ContentDirectorySchema = Schema.NonEmptyString.pipe(
  Schema.check(
    Schema.isPattern(
      /^[A-Za-z0-9][A-Za-z0-9._-]*(?:\/[A-Za-z0-9][A-Za-z0-9._-]*)*$/,
    ),
  ),
  Schema.brand("ContentDirectory"),
);

export type ContentDirectory = Schema.Schema.Type<
  typeof ContentDirectorySchema
>;
