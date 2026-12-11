import * as Data from "effect/Data";

export class AwsClientConfigurationError extends Data.TaggedError(
  "AwsClientConfigurationError",
)<{ readonly message: string }> {}
