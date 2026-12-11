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
 * The AwsSharedProfiles service gives request settings and credential discovery
 * the same view of AWS profile files. Each load reads the current files once,
 * so a role chain uses one set of profile values.
 */
export class AwsSharedProfiles extends Context.Service<AwsSharedProfiles>()(
  "@nomoss/aws/sdk/client-core/awsSharedProfiles",
  {
    make: (homeDirectory: () => string) =>
      // biome-ignore lint/plugin/prevent-dynamic-imports: Only a shared profile lookup needs the profile reader.
      Effect.promise(() => import("./awsSharedProfileReader.js")).pipe(
        Effect.flatMap(({ makeAwsSharedProfileReader }) =>
          makeAwsSharedProfileReader(homeDirectory),
        ),
      ),
  },
) {}
