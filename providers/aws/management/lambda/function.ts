import { makeLambdaClient } from "@nomoss/aws/lambda";
import {
  CreateFunctionRequest,
  type GetFunctionConfigurationResponseContent,
  UpdateFunctionCodeRequest,
  UpdateFunctionConfigurationRequest,
} from "@nomoss/aws/lambda/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws/model";
import {
  Array as Arr,
  Data,
  DateTime,
  Effect,
  Equal,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  String as Str,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import { Base64 } from "effect/encoding";
import { zipSync } from "fflate";
import {
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import { ResourceCommandStackName } from "nomoss/core/resource/resourceCommandPolicy";
import {
  prepareResourceEntries,
  reconcileResourceEntries,
} from "nomoss/core/resource/resourceEntries";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  AWSFunctionOutputsSchema,
  type AWSFunctionRequest,
  AWSFunctionRequestSchema,
  AWSFunctionResourceSchema,
} from "../../generated/resources/lambda/function.js";

class InvalidLambdaFunction extends Data.TaggedError("InvalidLambdaFunction")<{
  readonly message: string;
}> {}

const identity = Schema.Struct({
  FunctionName: Schema.NonEmptyString.pipe(
    Schema.brand("AwsLambdaFunctionName"),
  ),
  Arn: AwsArn,
});
const outputs = AWSFunctionOutputsSchema.mapFields(
  Struct.assign(identity.fields),
);
const nameSeed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.String, Schema.Finite]),
);
const missingFunction = AwsServiceError.hasCode("ResourceNotFoundException");
const archiveTime = DateTime.toDateUtc(
  DateTime.makeUnsafe("1980-01-02T00:00:00Z"),
);
const defined = <A>(values: Readonly<Record<string, A>>) =>
  Record.filter(values, Predicate.isNotUndefined);
const revision = (RevisionId: string | undefined) =>
  Option.match(Option.fromUndefinedOr(RevisionId), {
    onNone: () => ({}),
    onSome: (RevisionId) => ({ RevisionId }),
  });
const functionReady = ({
  State,
  LastUpdateStatus,
}: GetFunctionConfigurationResponseContent) =>
  State === "Active" &&
  (LastUpdateStatus === "Successful" || LastUpdateStatus === undefined);

const validate = (condition: boolean, message: string) =>
  Effect.fail(new InvalidLambdaFunction({ message })).pipe(
    Effect.when(Effect.succeed(condition)),
  );

/**
 * The archiveInlineSource helper uses a fixed ZIP timestamp so the same
 * source produces the same deployment package when an apply is retried.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-lambda-function.json (Code.ZipFile)
 * @see ../../../../node_modules/fflate/README.md (zipSync and mtime)
 */
const archiveInlineSource = Effect.fnUntraced(function* (
  source: string,
  runtime: string,
  handler: string,
) {
  const filename = yield* Match.value(runtime).pipe(
    Match.when(Str.startsWith("nodejs"), () => Effect.succeed("index.js")),
    Match.when(Str.startsWith("python"), () => Effect.succeed("index.py")),
    Match.orElse(() =>
      Effect.fail(
        new InvalidLambdaFunction({
          message: "Inline Lambda source requires a Node.js or Python runtime",
        }),
      ),
    ),
  );

  yield* validate(
    !Str.startsWith("index.")(handler),
    "Inline Lambda source requires an index handler",
  );

  const bytes = yield* Effect.try({
    try: () =>
      zipSync(
        { [filename]: new TextEncoder().encode(source) },
        { mtime: archiveTime },
      ),
    catch: () =>
      new InvalidLambdaFunction({
        message: "Could not package inline Lambda source",
      }),
  });

  yield* validate(
    bytes.byteLength > 4 * 1024 * 1024,
    "Inline Lambda deployment packages may be at most 4 MiB",
  );

  return Base64.encode(bytes);
});

/**
 * The deploymentPackage helper rejects a declaration with conflicting code
 * sources before a create or update reaches Lambda. The Registry accepts
 * inline source text; the Lambda API requires the deployment archive.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-lambda-function.json (Code.ZipFile)
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-lambda/lib/function.ts (verifyCodeConfig)
 */
const deploymentPackage = Effect.fnUntraced(function* ({
  Code,
  Runtime,
  PackageType,
  Handler,
}: AWSFunctionRequest) {
  const {
    ZipFile,
    S3Bucket,
    S3Key,
    S3ObjectVersion,
    S3ObjectStorageMode,
    ImageUri,
    SourceKMSKeyArn,
  } = Code;

  const sourceCount = Arr.getSomes(
    [ZipFile, ImageUri, S3Bucket].map(Option.fromUndefinedOr),
  ).length;
  const incompleteS3Location =
    (S3Bucket === undefined) !== (S3Key === undefined);
  const s3OptionsWithoutBucket =
    S3Bucket === undefined &&
    (S3ObjectVersion !== undefined || S3ObjectStorageMode !== undefined);

  yield* validate(
    sourceCount !== 1 || incompleteS3Location || s3OptionsWithoutBucket,
    "Specify an image, an S3 bucket and key, or inline Lambda source",
  );
  yield* validate(
    (PackageType === "Image") !== (ImageUri !== undefined),
    "ImageUri requires PackageType Image; Zip functions use an S3 package or inline source",
  );
  yield* validate(
    PackageType !== "Image" && (Runtime === undefined || Handler === undefined),
    "A Lambda ZIP function requires Runtime and Handler",
  );
  yield* validate(
    PackageType === "Image" && (Runtime !== undefined || Handler !== undefined),
    "A Lambda image supplies its runtime and handler through the image",
  );
  yield* validate(ZipFile === "", "Inline Lambda source cannot be empty");

  const archive = yield* Option.fromUndefinedOr(ZipFile).pipe(
    Option.map((source) =>
      archiveInlineSource(source, Runtime ?? "", Handler ?? ""),
    ),
    Effect.transposeOption,
    Effect.map(Option.getOrUndefined),
  );

  return defined({
    ZipFile: archive,
    S3Bucket,
    S3Key,
    S3ObjectVersion,
    S3ObjectStorageMode,
    ImageUri,
    SourceKMSKeyArn,
  });
});

const functionConfiguration = (props: AWSFunctionRequest) => {
  const settings = Struct.omit(props, [
    "FunctionName",
    "PackageType",
    "TenancyConfig",
    "Code",
    "Architectures",
    "PublishToLatestPublished",
    "CodeSigningConfigArn",
    "FunctionScalingConfig",
    "RecursiveLoop",
    "ReservedConcurrentExecutions",
    "RuntimeManagementConfig",
    "Tags",
  ]);

  return defined(Struct.renameKeys(settings, { KmsKeyArn: "KMSKeyArn" }));
};

const resetConfiguration = (FunctionName: string) =>
  ({
    Description: "",
    Timeout: 3,
    MemorySize: 128,
    VpcConfig: {
      SubnetIds: [],
      SecurityGroupIds: [],
      Ipv6AllowedForDualStack: false,
    },
    DeadLetterConfig: { TargetArn: "" },
    Environment: { Variables: {} },
    KMSKeyArn: "",
    TracingConfig: { Mode: "PassThrough" },
    Layers: [],
    FileSystemConfigs: [],
    ImageConfig: { EntryPoint: [], Command: [], WorkingDirectory: "" },
    EphemeralStorage: { Size: 512 },
    SnapStart: { ApplyOn: "None" },
    LoggingConfig: {
      LogFormat: "Text",
      LogGroup: `/aws/lambda/${FunctionName}`,
    },
  }) as const satisfies Partial<UpdateFunctionConfigurationRequest>;

export const makeLambdaFunctionManagement = Effect.gen(function* () {
  const model = yield* ResourceModel;
  const lambda = yield* makeLambdaClient;
  const environment = yield* AwsEnvironment;
  const digest = yield* Digest.Digest;
  const stabilization = yield* ResourceStabilization;

  yield* model.registerOutputsSchema(
    AWSFunctionResourceSchema,
    AWSFunctionOutputsSchema,
  );

  const observe = (FunctionName: string) =>
    lambda.getFunctionConfiguration({ FunctionName }).pipe(
      Effect.map(Option.some<GetFunctionConfigurationResponseContent>),
      Effect.catchIf(missingFunction, () =>
        Effect.succeed(Option.none<GetFunctionConfigurationResponseContent>()),
      ),
    );
  const project = (config: GetFunctionConfigurationResponseContent) =>
    Schema.decodeUnknownEffect(outputs)(
      defined({
        FunctionName: config.FunctionName,
        Arn: config.FunctionArn,
        SnapStartResponse: config.SnapStart,
      }),
    );

  const lookup = (saved: typeof identity.Type) =>
    observe(saved.Arn).pipe(
      Effect.flatMap((current) =>
        current.pipe(Option.map(project), Effect.transposeOption),
      ),
    );

  const lifecycle = yield* ResourceLifecycle.make(
    {
      identity,
      lookup,
      ownership: {
        matches: (saved, provider) =>
          saved.Arn === provider.Arn &&
          saved.FunctionName === provider.FunctionName,
        onMismatch: ({ FunctionName }) =>
          new InvalidLambdaFunction({
            message: `Lambda returned a different identity for ${FunctionName}`,
          }),
      },
    },
    "4 minutes",
  );

  /**
   * The waitForReady operation waits for Lambda to finish the accepted
   * configuration or code update. A later write can return a conflict
   * while the prior revision is pending, even when the function can still
   * handle invocations.
   *
   * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (State and LastUpdateStatus)
   */
  const waitForReady = Effect.fn("LambdaFunction.waitForReady")(function* (
    FunctionName: string,
    matches: (
      configuration: GetFunctionConfigurationResponseContent,
    ) => boolean = () => true,
  ) {
    return yield* observe(FunctionName).pipe(
      Effect.tap(
        Option.match({
          onNone: () => Effect.void,
          onSome: (config) =>
            validate(
              config.State === "Failed" || config.LastUpdateStatus === "Failed",
              config.LastUpdateStatusReason ??
                config.StateReason ??
                `Lambda failed to apply ${FunctionName}`,
            ),
        }),
      ),
      Effect.map(
        Option.filter((value) => functionReady(value) && matches(value)),
      ),
      stabilization.waitForPresence("4 minutes"),
    );
  });

  const prepareTags = (props: AWSFunctionRequest) =>
    prepareResourceEntries(
      "Lambda tags",
      (props.Tags ?? []).map(({ Key, Value }) => ({ Key, Value: Value ?? "" })),
      ({ Key }) => Key,
      Equal.equals,
    );

  const reconcileTags = Effect.fnUntraced(function* (
    Resource: string,
    desired: AWSFunctionRequest,
    previous?: AWSFunctionRequest,
  ) {
    const tags = yield* prepareTags(desired);
    const priorTags = yield* Option.match(Option.fromUndefinedOr(previous), {
      onNone: () => Effect.succeed({}),
      onSome: prepareTags,
    });

    return yield* reconcileResourceEntries(tags, priorTags, {
      key: ({ Key }) => Key,
      equivalent: Equal.equals,
      read: lambda
        .listTags({ Resource })
        .pipe(
          Effect.map(({ Tags }) =>
            Record.collect(Tags ?? {}, (Key, Value) => ({ Key, Value })),
          ),
        ),
      write: Effect.fnUntraced(function* (put, remove) {
        const TagKeys = Arr.map(remove, ({ Key }) => Key);
        const Tags = Record.fromEntries(
          Arr.map(put, ({ Key, Value }) => [Key, Value] as const),
        );

        yield* lambda
          .untagResource({ Resource, TagKeys })
          .pipe(
            Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(TagKeys))),
          );

        yield* lambda
          .tagResource({ Resource, Tags })
          .pipe(Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(put))));
      }),
    });
  });

  const configure = Effect.fnUntraced(function* (
    saved: typeof identity.Type,
    desired: AWSFunctionRequest,
    previous?: AWSFunctionRequest,
  ) {
    const FunctionName = saved.Arn;
    const changed = <K extends keyof AWSFunctionRequest>(key: K) =>
      !Equal.equals(desired[key], previous?.[key]);

    const {
      ReservedConcurrentExecutions,
      RuntimeManagementConfig,
      RecursiveLoop,
      FunctionScalingConfig,
    } = desired;

    yield* Option.match(Option.fromUndefinedOr(ReservedConcurrentExecutions), {
      onNone: () => lambda.deleteFunctionConcurrency({ FunctionName }),
      onSome: (ReservedConcurrentExecutions) =>
        lambda.putFunctionConcurrency({
          FunctionName,
          ReservedConcurrentExecutions,
        }),
    }).pipe(
      Effect.when(Effect.succeed(changed("ReservedConcurrentExecutions"))),
    );

    yield* lambda
      .putRuntimeManagementConfig({
        FunctionName,
        ...(RuntimeManagementConfig ?? { UpdateRuntimeOn: "Auto" }),
      })
      .pipe(Effect.when(Effect.succeed(changed("RuntimeManagementConfig"))));

    yield* lambda
      .putFunctionRecursionConfig({
        FunctionName,
        RecursiveLoop: RecursiveLoop ?? "Terminate",
      })
      .pipe(Effect.when(Effect.succeed(changed("RecursiveLoop"))));

    yield* lambda
      .putFunctionScalingConfig({
        FunctionName,
        Qualifier: "$LATEST.PUBLISHED",
        FunctionScalingConfig: FunctionScalingConfig ?? {},
      })
      .pipe(Effect.when(Effect.succeed(changed("FunctionScalingConfig"))));

    return yield* reconcileTags(saved.Arn, desired, previous);
  });

  const generateFunctionName = Effect.fnUntraced(function* (
    node: ResourceNode,
  ) {
    const { account } = yield* environment.resolve();
    const stack = yield* ResourceCommandStackName.pipe(
      Effect.flatMap(Effect.fromOption),
    );

    const seed = yield* Schema.encodeEffect(nameSeed)([
      account,
      stack,
      node.key.logicalId,
      resourceGeneration(node),
    ]);
    const hash = yield* digest.digestHex(
      Digest.sha256,
      new TextEncoder().encode(seed),
    );

    return `nomoss-${Str.takeLeft(40)(hash)}`;
  });

  const create = Effect.fnUntraced(function* (node: ResourceNode) {
    const props = yield* model.decodeProps(node, AWSFunctionRequestSchema);
    const FunctionName = yield* Option.match(
      Option.fromUndefinedOr(props.FunctionName),
      {
        onSome: Effect.succeed,
        onNone: () => generateFunctionName(node),
      },
    );

    const Code = yield* deploymentPackage(props);
    const tags = yield* prepareTags(props);
    const { Architectures, CodeSigningConfigArn, PackageType, TenancyConfig } =
      props;
    const configuration = functionConfiguration(props);

    const request = yield* Schema.decodeUnknownEffect(
      Schema.toType(CreateFunctionRequest),
    )(
      defined({
        ...configuration,
        FunctionName,
        Code,
        Architectures,
        CodeSigningConfigArn,
        PackageType,
        TenancyConfig,
        Tags: Option.liftPredicate(
          tags,
          (value) => !Record.isEmptyRecord(value),
        ).pipe(
          Option.map(Record.map(({ Value }) => Value)),
          Option.getOrUndefined,
        ),
        PublishTo: Option.liftPredicate(
          "LATEST_PUBLISHED" as const,
          () => props.PublishToLatestPublished === true,
        ).pipe(Option.getOrUndefined),
      }),
      { onExcessProperty: "error" },
    );

    const created = yield* lambda.createFunction(request).pipe(
      Effect.retry({
        schedule: stabilization.retrySchedule("45 seconds"),
        while: (failure) =>
          AwsServiceError.hasCode("InvalidParameterValueException")(failure) &&
          typeof failure.message === "string" &&
          failure.message.includes("cannot be assumed by Lambda"),
      }),
    );

    return yield* project(created);
  });

  const update = Effect.fnUntraced(function* ({
    node,
    current,
  }: ResourceUpdate) {
    const { desired, previous, saved } = yield* Effect.all({
      desired: model.decodeProps(node, AWSFunctionRequestSchema),
      previous: model.decodeProps(current, AWSFunctionRequestSchema),
      saved: model.decodeOutputs(current, identity),
    });

    const FunctionName = saved.Arn;
    const Code = yield* deploymentPackage(desired);

    yield* prepareTags(desired);

    yield* validate(
      (previous.DurableConfig === undefined) !==
        (desired.DurableConfig === undefined),
      "Create a replacement function to change whether it uses durable execution",
    );

    yield* validate(
      previous.CapacityProviderConfig !== undefined &&
        desired.CapacityProviderConfig === undefined,
      "Lambda requires a capacity provider for an existing managed instances function",
    );

    const desiredConfiguration = functionConfiguration(desired);
    const previousConfiguration = functionConfiguration(previous);
    const configurationChanged = !Equal.equals(
      desiredConfiguration,
      previousConfiguration,
    );

    const defaults = Record.filter(
      resetConfiguration(saved.FunctionName),
      (_, key) =>
        Record.has(previousConfiguration, key) &&
        !Record.has(desiredConfiguration, key),
    );
    const configuration = yield* Schema.decodeEffect(
      Schema.toType(UpdateFunctionConfigurationRequest),
    )(
      { ...defaults, ...desiredConfiguration, FunctionName },
      { onExcessProperty: "error" },
    );

    const codeChanged =
      !Equal.equals(desired.Code, previous.Code) ||
      !Equal.equals(desired.Architectures, previous.Architectures);
    const publish =
      desired.PublishToLatestPublished === true &&
      (codeChanged ||
        configurationChanged ||
        previous.PublishToLatestPublished !== true);
    const Architectures =
      desired.Architectures ?? (previous.Architectures && ["x86_64"]);

    const code = yield* Schema.decodeUnknownEffect(
      Schema.toType(UpdateFunctionCodeRequest),
    )(
      defined({
        ...Code,
        FunctionName,
        Architectures,
        PublishTo: Option.liftPredicate(
          "LATEST_PUBLISHED" as const,
          () => publish,
        ).pipe(Option.getOrUndefined),
      }),
      { onExcessProperty: "error" },
    );

    const existing = yield* waitForReady(FunctionName);

    const signingChanged =
      desired.CodeSigningConfigArn !== previous.CodeSigningConfigArn;
    yield* Option.match(Option.fromUndefinedOr(desired.CodeSigningConfigArn), {
      onNone: () => lambda.deleteFunctionCodeSigningConfig({ FunctionName }),
      onSome: (CodeSigningConfigArn) =>
        lambda.putFunctionCodeSigningConfig({
          FunctionName,
          CodeSigningConfigArn,
        }),
    }).pipe(Effect.when(Effect.succeed(signingChanged)));

    const requestedEnvironment = configuration.Environment;
    const configured = yield* lambda
      .updateFunctionConfiguration(
        Struct.assign(configuration, revision(existing.RevisionId)),
      )
      .pipe(
        Effect.andThen(
          waitForReady(
            FunctionName,
            ({ Environment }) =>
              requestedEnvironment === undefined ||
              Equal.equals(
                Environment?.Variables ?? {},
                requestedEnvironment.Variables ?? {},
              ),
          ),
        ),
        Effect.when(Effect.succeed(configurationChanged)),
        Effect.map(Option.getOrElse(() => existing)),
      );

    yield* lambda
      .updateFunctionCode(Struct.assign(code, revision(configured.RevisionId)))
      .pipe(
        Effect.flatMap(({ CodeSha256 }) =>
          waitForReady(
            FunctionName,
            (value) =>
              CodeSha256 === undefined || CodeSha256 === value.CodeSha256,
          ),
        ),
        Effect.when(Effect.succeed(codeChanged || publish)),
      );

    const accepts = yield* configure(saved, desired, previous);

    return yield* lifecycle.confirmUpdate(node, current.outputs, accepts);
  });

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: lifecycle.create(create, {
        checkpoint: outputs,
        configure: (node, saved) =>
          waitForReady(saved.Arn).pipe(
            Effect.andThen(model.decodeProps(node, AWSFunctionRequestSchema)),
            Effect.flatMap((desired) => configure(saved, desired)),
          ),
      }),
      Read: (command) => lifecycle.observe(command),
      Update: update,
      Destroy: lifecycle.remove(({ identity: { Arn: FunctionName } }) =>
        lambda
          .deleteFunction({ FunctionName })
          .pipe(Effect.catchIf(missingFunction, () => Effect.void)),
      ),
    }),
  );
});
