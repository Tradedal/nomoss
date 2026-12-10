import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";

/**
 * The AwsProfile reference lets an application select a shared profile for
 * one runtime without changing AWS_PROFILE for other runtimes.
 */
export const AwsProfile = Context.Reference<Option.Option<string>>(
  "@nomoss/aws/profile",
  { defaultValue: Option.none },
);

/**
 * The AwsSharedProfile schema keeps entries from the selected profile
 * separate from its named Identity Center session. Callers can distinguish
 * a legacy profile from one that refers to a session.
 */
export const AwsSharedProfile = /* @__PURE__ */ Schema.Struct({
  profile: /* @__PURE__ */ Schema.Record(Schema.String, Schema.String),
  session: /* @__PURE__ */ Schema.Option(
    /* @__PURE__ */ Schema.Record(Schema.String, Schema.String),
  ),
});

/**
 * Request settings and credential discovery use the same rules for shared
 * files. Each load sees the files as saved at that point, and profile lookups
 * from that load use the same contents through the whole role chain.
 */
export class AwsSharedProfiles extends Context.Service<AwsSharedProfiles>()(
  "@nomoss/aws/sdk/client-core/awsSharedProfiles",
  {
    make: (homeDirectory: () => string) =>
      Effect.promise(() => import("./awsSharedProfileReader.js")).pipe(
        Effect.flatMap(({ makeAwsSharedProfileReader }) =>
          makeAwsSharedProfileReader(homeDirectory),
        ),
      ),
  },
) {}
