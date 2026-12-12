import { makeAmplifyClient } from "@nomoss/aws-sdk/amplify";
import {
  App,
  AutoBranchCreationConfig,
  Backend,
  Branch,
  CacheConfig,
  CreateAppRequest,
  CreateBranchRequest,
  CustomRule,
  EnvironmentVariables,
  GetAppRequest,
  type GetAppResponseContent,
  GetBranchRequest,
  type GetBranchResponseContent,
  JobConfig,
  TagMap,
  UpdateAppRequest,
  UpdateBranchRequest,
} from "@nomoss/aws-sdk/amplify/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  pipe,
  Record,
  Schema,
  SchemaGetter,
  Stream,
  Struct,
  UndefinedOr,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  AWSAppOutputsSchema,
  type AWSAppRequest,
  AWSAppRequestSchema,
} from "../../generated/resources/amplify/app.js";
import {
  AWSBranchOutputsSchema,
  AWSBranchRequestSchema,
} from "../../generated/resources/amplify/branch.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import { resourceRequest } from "../resourceRequest.js";
import { AwsResourceTags } from "../resourceTags.js";
import { AmplifyAppId, matchesSettings, missing } from "./requests.js";

const appRequest = resourceRequest(
  CreateAppRequest.pipe(
    Schema.fieldsAssign({
      cacheConfig: Schema.optionalKey(resourceRequest(CacheConfig)),
      customRules: Schema.optionalKey(
        Schema.Array(resourceRequest(CustomRule)),
      ),
      jobConfig: Schema.optionalKey(resourceRequest(JobConfig)),
      autoBranchCreationConfig: Schema.optionalKey(
        resourceRequest(AutoBranchCreationConfig),
      ),
    }),
  ),
  { iamServiceRoleArn: "IAMServiceRole" },
);

const branchRequest = resourceRequest(
  CreateBranchRequest.pipe(
    Schema.fieldsAssign({
      backend: Schema.optionalKey(resourceRequest(Backend)),
    }),
  ),
);

const getApp = Schema.decodeUnknownEffect(resourceRequest(GetAppRequest));
const getBranch = Schema.decodeUnknownEffect(resourceRequest(GetBranchRequest));

const appIdentity = AWSAppOutputsSchema.pipe(
  Schema.fieldsAssign({ Arn: AwsArn, AppId: AmplifyAppId }),
);

const branchIdentity = AWSBranchOutputsSchema.pipe(
  Schema.fieldsAssign({ Arn: AwsArn, AppId: AmplifyAppId }),
);

const appOutputs = resourceRequest(
  App.mapFields(Struct.pick(["appId", "appArn", "name", "defaultDomain"])),
  { appArn: "Arn", name: "AppName" },
);

const branchOutputs = resourceRequest(
  Branch.mapFields(Struct.pick(["branchArn", "branchName"])),
  { branchArn: "Arn" },
);

const tagList = Schema.requiredKey(AWSAppRequestSchema.fields.Tags);

/**
 * The hostingTags codec lets both policies compare the tags on a live
 * resource with the entries in the stack. Amplify accepts a map on writes,
 * so the policy must resolve duplicate keys before encoding the entries.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (TagMap and TagResourceRequest)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeTo)
 * @see ../../../../refs/effect/packages/effect/src/Record.ts (collect and fromIterableWith)
 */
export const hostingTags = TagMap.pipe(
  Schema.decodeTo(tagList, {
    decode: SchemaGetter.transform((tags) =>
      Record.collect(tags, (Key, Value) => ({ Key, Value })),
    ),
    encode: SchemaGetter.transform((tags) =>
      Record.fromIterableWith(tags, ({ Key, Value }) => [Key, Value]),
    ),
  }),
);

const observedTags = Schema.fieldsAssign({
  tags: hostingTags.pipe(
    Schema.withDecodingDefaultTypeKey(Effect.succeed(Arr.empty())),
  ),
});

/**
 * The amplifyTagPlan operation gives app and branch policies the tags
 * for creation and the ownership rules for later updates. A key with
 * conflicting values fails before Amplify can receive a partial set.
 *
 * @see ../resourceTags.ts (forResource)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultType and encodeEffect)
 */
export const amplifyTagPlan = Effect.gen(function* () {
  const service = yield* AwsResourceTags;
  const tags = service.forResource({
    declared: tagList.pipe(
      Schema.withDecodingDefaultType(Effect.succeed(Arr.empty())),
    ),
    observed: tagList,
    key: ({ Key }) => Key,
  });

  /**
   * The reconcileTags operation takes the last confirmed declaration as
   * previous. Its plan can withdraw only keys that declaration owned.
   * Supply a fresh observation on retry to skip completed writes.
   *
   * @see ../../../../src/core/resource/resourceEntries.ts (planResourceEntries)
   */
  const reconcileTags = Effect.fn("Amplify.reconcileTags")(function* (
    current: AWSAppRequest["Tags"],
    previous: AWSAppRequest["Tags"],
  ) {
    const desired = yield* tags.prepare(current);
    const owned = yield* tags.prepare(previous);

    const Tags = yield* Schema.encodeEffect(hostingTags)(
      Record.values(desired),
    );

    return { Tags, plan: tags.reconcile(desired, owned) };
  });

  return reconcileTags;
});

const appObservation = appIdentity.pipe(
  Schema.fieldsAssign({ app: Schema.optionalKey(App.pipe(observedTags)) }),
);

const branchObservation = branchIdentity.pipe(
  Schema.fieldsAssign({
    branch: Schema.optionalKey(Branch.pipe(observedTags)),
  }),
);

const observeApp = ({ app }: GetAppResponseContent) =>
  Schema.encodeEffect(appOutputs)(app).pipe(
    Effect.map(Struct.assign({ app })),
    Effect.flatMap(Schema.decodeUnknownEffect(appObservation)),
  );

const observeBranch =
  (AppId: string) =>
  ({ branch }: GetBranchResponseContent) =>
    Schema.encodeEffect(branchOutputs)(branch).pipe(
      Effect.map(Struct.assign({ AppId, branch })),
      Effect.flatMap(Schema.decodeUnknownEffect(branchObservation)),
    );

type Settings = Pick<
  AWSAppRequest,
  "EnvironmentVariables" | "BasicAuthConfig" | "Description"
>;

/**
 * The managedSetting function returns the reset value only when the stack
 * withdraws a previously declared setting. None leaves Amplify in control.
 *
 * @see ../../../../refs/effect/packages/effect/src/Option.ts (orElse and map)
 */
const managedSetting = <A>(
  current: A | undefined,
  previous: A | undefined,
  reset: A,
) =>
  Option.fromUndefinedOr(current).pipe(
    Option.orElse(() =>
      Option.map(Option.fromUndefinedOr(previous), () => reset),
    ),
  );

const basicAuth = Schema.requiredKey(
  AWSAppRequestSchema.fields.BasicAuthConfig,
).check(
  Schema.makeFilter(
    ({ Username, Password }) =>
      (Username === undefined) === (Password === undefined) ||
      "Supply both Username and Password to change the Amplify credentials",
  ),
);

/**
 * The hostingSettings codec omits settings the stack has never managed.
 * An explicit false, empty description or empty variable map asks Amplify
 * to clear a previously declared setting.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (OptionFromOptionalKey and StringFromBase64)
 */
const hostingSettings = Schema.Struct({
  Description: Schema.OptionFromOptionalKey(
    Schema.requiredKey(AWSAppRequestSchema.fields.Description),
  ),
  EnableBasicAuth: Schema.OptionFromOptionalKey(
    Schema.requiredKey(basicAuth.fields.EnableBasicAuth),
  ),
  BasicAuthCredentials: Schema.OptionFromOptionalKey(Schema.StringFromBase64),
  EnvironmentVariables: Schema.OptionFromOptionalKey(EnvironmentVariables),
});

/**
 * The AmplifyHosting service limits resets to settings the stack previously
 * supplied. The app and branch policies use the last confirmed declaration
 * to distinguish a removal from a setting that Amplify still controls.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
class AmplifyHosting extends Context.Service<AmplifyHosting>()(
  "@nomoss/aws-provider/management/amplify/applications/AmplifyHosting",
  {
    make: Effect.gen(function* () {
      const entries = yield* AwsResourceEntries;
      const reconcileTags = yield* amplifyTagPlan;
      const amplify = yield* makeAmplifyClient;
      const model = yield* ResourceModel;

      const variables = entries.forEntries(
        "EnvironmentVariables",
        (variable: NonNullable<Settings["EnvironmentVariables"]>[number]) =>
          variable.Name,
        Equal.equals,
      );

      /**
       * The settings service method returns the authentication and environment
       * fields for an app, a branch or the defaults for new branches. Supply
       * the previous settings for the same scope. Removing authentication
       * disables it, and removing the variable list clears it.
       *
       * Amplify expects the username and password together as one Base64
       * value. An incomplete pair or conflicting values for one variable
       * name fail preparation before the policy sends a request.
       *
       * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (CreateAppRequest.basicAuthCredentials and CreateBranchRequest.basicAuthCredentials)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (StringFromBase64 and encodeEffect)
       * @see ../resourceEntries.ts (forEntries)
       */
      const settings = Effect.fn("Amplify.hostingSettings")(function* <
        A extends Settings,
      >(props: A, previous?: Settings) {
        const auth = yield* managedSetting(
          props.BasicAuthConfig,
          previous?.BasicAuthConfig,
          { EnableBasicAuth: false },
        ).pipe(
          Option.getOrElse(() => ({})),
          Schema.decodeEffect(basicAuth),
        );

        const environment = yield* managedSetting(
          props.EnvironmentVariables,
          previous?.EnvironmentVariables,
          [],
        ).pipe(Option.map(variables.prepare), Effect.transposeOption);

        const fields = yield* Schema.encodeEffect(hostingSettings)({
          Description: managedSetting(
            props.Description,
            previous?.Description,
            "",
          ),
          EnableBasicAuth: Option.fromUndefinedOr(auth.EnableBasicAuth),
          BasicAuthCredentials: Option.zipWith(
            Option.fromUndefinedOr(auth.Username),
            Option.fromUndefinedOr(auth.Password),
            (user, password) => `${user}:${password}`,
          ),
          EnvironmentVariables: Option.map(
            environment,
            Record.map(({ Value }) => Value),
          ),
        });

        return Struct.assign(
          Struct.omit(props, [
            "Description",
            "BasicAuthConfig",
            "EnvironmentVariables",
          ]),
          fields,
        );
      });

      /**
       * The prepare service method gives the policy the fields for its SDK
       * request and the tag changes it can make after an update. The app
       * policy also needs both declarations to tell when the stack has
       * withdrawn the defaults for newly created branches.
       *
       * @see ../../../../src/core/resource/model.ts (decodeProps)
       * @see ../resourceTags.ts (forResource)
       */
      const prepare = Effect.fn("Amplify.prepareHosting")(function* <
        Props extends Settings & Pick<AWSAppRequest, "Tags">,
      >(
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
        schema: Schema.Schema<Props>,
      ) {
        const props = yield* model.decodeProps(node, schema);
        const previous = yield* update.pipe(
          Option.map(({ current }) => model.decodeProps(current, schema)),
          Effect.transposeOption,
          Effect.map(Option.getOrUndefined),
        );

        const { Tags, plan } = yield* reconcileTags(props.Tags, previous?.Tags);

        const common = yield* settings(props, previous);
        const input = Struct.assign(common, { Tags });

        /**
         * The applyTags operation needs the tags from the same resource
         * whose ARN the policy verified. After a partial write, a fresh
         * read lets the next attempt request only the remaining changes.
         *
         * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runForEach)
         * @see ../resourceTags.ts (planWrites.incremental)
         */
        const applyTags = (
          resourceArn: AwsArn,
          observed: typeof tagList.Type | undefined,
        ) =>
          Effect.fromOption(Option.fromUndefinedOr(observed)).pipe(
            plan.planWrites.incremental,
            Stream.runForEach((write) =>
              Match.value(write).pipe(
                Match.tagsExhaustive({
                  RemoveTags: (change) =>
                    amplify.untagResource({
                      resourceArn,
                      tagKeys: Arr.map(change.tags, ({ Key }) => Key),
                    }),
                  UpsertTags: (change) =>
                    Schema.encodeEffect(hostingTags)(change.tags).pipe(
                      Effect.flatMap((tags) =>
                        amplify.tagResource({ resourceArn, tags }),
                      ),
                    ),
                }),
              ),
            ),
          );

        return { props, input, previous, applyTags, matchesTags: plan.matches };
      });

      return { prepare, settings };
    }),
  },
) {
  static readonly layer = Layer.effect(AmplifyHosting, AmplifyHosting.make);
}

/**
 * The AmplifyAppPolicy service keeps the app ID across settings changes.
 * Repository tokens and basic authentication credentials authorize writes.
 * Amplify can withhold them from reads, so confirmation uses the observable
 * settings and the tags owned by this stack.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (App and UpdateAppRequest)
 * @see ../../../../refs/effect/packages/effect/src/Record.ts (isSubrecord)
 * @see ../../../../refs/effect/packages/effect/src/UndefinedOr.ts (map and match)
 */
export class AmplifyAppPolicy extends Context.Service<AmplifyAppPolicy>()(
  "@nomoss/aws-provider/management/amplify/applications/AmplifyAppPolicy",
  {
    make: Effect.gen(function* () {
      const amplify = yield* makeAmplifyClient;
      const { prepare, settings } = yield* AmplifyHosting;
      const resources = yield* ResourceLifecycle;

      const lifecycle = resources.forResource(
        {
          identity: appIdentity,
          lookup: (saved) =>
            getApp(saved).pipe(
              Effect.flatMap(amplify.getApp),
              Effect.flatMap(observeApp),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) => Struct.omit(seen, ["app"]),
        },
        "5 minutes",
      );

      /**
       * The prepareApp operation disables automatic branch creation when
       * the stack withdraws its configuration. Amplify reads the branch
       * selection patterns from the app and applies the nested settings
       * to each new branch that matches.
       *
       * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (CreateAppRequest and AutoBranchCreationConfig)
       */
      const prepareApp = Effect.fn("Amplify.prepareApp")(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { props, input, previous, applyTags, matchesTags } =
          yield* prepare(node, update, AWSAppRequestSchema);

        const app = Struct.omit(input, ["AutoBranchCreationConfig"]);
        const prior = previous?.AutoBranchCreationConfig;
        const defaults = yield* Option.fromUndefinedOr(
          props.AutoBranchCreationConfig,
        ).pipe(
          Option.map((config) => settings(config, prior)),
          Effect.transposeOption,
        );

        const controls = [
          "EnableAutoBranchCreation",
          "AutoBranchCreationPatterns",
        ] as const;

        const request = yield* Schema.decodeEffect(appRequest)(
          Option.match(defaults, {
            onNone: () =>
              UndefinedOr.match(prior, {
                onUndefined: () => app,
                onDefined: () =>
                  Struct.assign(app, { EnableAutoBranchCreation: false }),
              }),
            onSome: (config) =>
              pipe(
                app,
                Struct.assign(Struct.pick(config, controls)),
                Struct.assign({
                  AutoBranchCreationConfig: Struct.omit(config, controls),
                }),
              ),
          }),
        );

        return { request, applyTags, matchesTags };
      });

      return lifecycle.direct({
        checkpoint: appIdentity,
        prepare: prepareApp,
        create: ({ request }) =>
          amplify.createApp(request).pipe(Effect.flatMap(observeApp)),
        update: ({ request, applyTags }, { AppId, Arn, app }) =>
          Schema.decodeEffect(UpdateAppRequest)(
            Struct.assign(request, { appId: AppId }),
          ).pipe(
            Effect.flatMap(amplify.updateApp),
            Effect.andThen(() => applyTags(Arn, app?.tags)),
          ),
        matches: ({ request, matchesTags }, { app }) => {
          const visible = Struct.omit(request, [
            "tags",
            "accessToken",
            "oauthToken",
            "basicAuthCredentials",
            "autoBranchCreationConfig",
          ]);

          const defaults = UndefinedOr.map(
            request.autoBranchCreationConfig,
            Struct.omit(["basicAuthCredentials"]),
          );

          return (
            app !== undefined &&
            matchesSettings(visible, app) &&
            matchesSettings(defaults, app.autoBranchCreationConfig) &&
            matchesTags(app.tags)
          );
        },
        destroy: (saved) =>
          getApp(saved).pipe(
            Effect.flatMap(amplify.deleteApp),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AmplifyAppPolicy,
    AmplifyAppPolicy.make,
  ).pipe(Layer.provide(AmplifyHosting.layer));
}

/**
 * The AmplifyBranchPolicy service keeps the branch ARN while the stack
 * changes its build settings. A different app or branch name requires a
 * replacement because both values identify the branch in Amplify.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (GetBranch and UpdateBranch)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeUnknownEffect)
 */
export class AmplifyBranchPolicy extends Context.Service<AmplifyBranchPolicy>()(
  "@nomoss/aws-provider/management/amplify/applications/AmplifyBranchPolicy",
  {
    make: Effect.gen(function* () {
      const amplify = yield* makeAmplifyClient;
      const { prepare } = yield* AmplifyHosting;
      const resources = yield* ResourceLifecycle;

      const lifecycle = resources.forResource(
        {
          identity: branchIdentity,
          lookup: (saved) =>
            getBranch(saved).pipe(
              Effect.flatMap(amplify.getBranch),
              Effect.flatMap(observeBranch(saved.AppId)),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) => Struct.omit(seen, ["branch"]),
        },
        "5 minutes",
      );

      /**
       * The prepareBranch operation validates the resolved app ID and branch
       * name before a write. The policy uses that pair to read the branch
       * again and confirm the requested changes.
       *
       * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (CreateBranchRequest and GetBranchRequest)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (decodeEffect)
       */
      const prepareBranch = Effect.fn("Amplify.prepareBranch")(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { input, applyTags, matchesTags } = yield* prepare(
          node,
          update,
          AWSBranchRequestSchema,
        );

        const request = yield* Schema.decodeEffect(branchRequest)(input);

        return { request, applyTags, matchesTags };
      });

      return lifecycle.direct({
        checkpoint: branchIdentity,
        prepare: prepareBranch,
        create: ({ request }) =>
          amplify
            .createBranch(request)
            .pipe(Effect.flatMap(observeBranch(request.appId))),
        update: ({ request, applyTags }, { Arn, branch }) =>
          Schema.decodeEffect(UpdateBranchRequest)(request).pipe(
            Effect.flatMap(amplify.updateBranch),
            Effect.andThen(() => applyTags(Arn, branch?.tags)),
          ),
        matches: ({ request, matchesTags }, { branch }) =>
          branch !== undefined &&
          matchesSettings(
            Struct.omit(request, ["tags", "appId", "basicAuthCredentials"]),
            branch,
          ) &&
          matchesTags(branch.tags),
        destroy: (saved) =>
          getBranch(saved).pipe(
            Effect.flatMap(amplify.deleteBranch),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AmplifyBranchPolicy,
    AmplifyBranchPolicy.make,
  ).pipe(Layer.provide(AmplifyHosting.layer));
}
