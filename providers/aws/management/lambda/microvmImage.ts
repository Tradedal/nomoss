import { makeLambdaMicroVMsClient } from "@nomoss/aws-sdk/lambda-microvms";
import {
  CreateMicrovmImageRequest,
  type GetMicrovmImageResponseContent,
  UpdateMicrovmImageRequest,
} from "@nomoss/aws-sdk/lambda-microvms/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  DateTime,
  Effect,
  Equal,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  AWSMicrovmImageOutputsSchema,
  AWSMicrovmImageRequestSchema,
} from "../../generated/resources/lambda/microvmimage.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import { makeLambdaResourceName } from "./identifiers.js";
import { lambdaIdentifierKeys } from "./resourceIdentifiers.js";
import { makeLambdaTagsFor } from "./tags.js";

const identity = Schema.Struct({ ImageArn: AwsArn });
const observation = AWSMicrovmImageOutputsSchema.mapFields((fields) =>
  Struct.assign(fields, identity.fields),
);
const createRequest = Schema.toType(CreateMicrovmImageRequest);
const updateRequest = Schema.toType(UpdateMicrovmImageRequest);
const tokenInput = Schema.fromJsonString(
  Schema.Tuple([Schema.NullOr(Schema.String), updateRequest]),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class LambdaMicrovmImageBuildFailed extends Data.TaggedError(
  "LambdaMicrovmImageBuildFailed",
)<{ readonly message: string }> {}

/**
 * The MicroVMs service reports timestamps as Unix seconds. Stack outputs use
 * ISO 8601 text so consumers can compare dates without knowing the wire unit.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-microvms/service/2025-09-09/lambda-microvms-2025-09-09.json (GetMicrovmImageOutput.createdAt and updatedAt)
 * @see ../../../../refs/effect/packages/effect/src/DateTime.ts (make and formatIso)
 */
const timestamp = (value: number | undefined) =>
  Option.fromUndefinedOr(value).pipe(
    Option.flatMap((seconds) => DateTime.make(seconds * 1000)),
    Option.map(DateTime.formatIso),
    Option.getOrUndefined,
  );

const decode = (response: GetMicrovmImageResponseContent) =>
  Schema.decodeUnknownEffect(observation)(
    Record.filter(
      {
        ImageArn: response.imageArn,
        State: response.state,
        CreatedAt: timestamp(response.createdAt),
        UpdatedAt: timestamp(response.updatedAt),
        LatestActiveImageVersion: response.latestActiveImageVersion,
        LatestFailedImageVersion: response.latestFailedImageVersion,
      },
      Predicate.isNotUndefined,
    ),
  );

const active = (seen: typeof observation.Type) =>
  (seen.State === "CREATED" || seen.State === "UPDATED") &&
  seen.LatestActiveImageVersion !== undefined;

/**
 * A MicroVM image keeps its ARN when Lambda builds a new image version. The
 * stack exposes the active version only after its build succeeds.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-microvms/service/2025-09-09/lambda-microvms-2025-09-09.json (CreateMicrovmImage and UpdateMicrovmImage)
 */
export class LambdaMicrovmImagePolicy extends Context.Service<LambdaMicrovmImagePolicy>()(
  "@nomoss/aws-provider/management/lambda/microvmImage/LambdaMicrovmImagePolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaMicroVMsClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const entries = yield* AwsResourceEntries;
      const tags = yield* makeLambdaTagsFor(lambda);
      const generatedToken = yield* makeLambdaResourceName;
      const digest = yield* Digest.Digest;

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup: (saved) =>
            lambda
              .getMicrovmImage(Struct.renameKeys(saved, lambdaIdentifierKeys))
              .pipe(
                Effect.flatMap(decode),
                Effect.asSome,
                Effect.catchIf(missing, () => Effect.succeedNone),
              ),
          ownership: {
            matches: (saved, actual) => saved.ImageArn === actual.ImageArn,
            onMismatch: ({ ImageArn }) =>
              new ResourceIdentityMismatch({
                property: "ImageArn",
                expected: ImageArn,
                actual: null,
              }),
          },
          confirmationFailure: (seen) =>
            Option.liftPredicate(
              seen,
              ({ State }) =>
                State === "CREATE_FAILED" || State === "UPDATE_FAILED",
            ).pipe(
              Option.map(
                ({ ImageArn, LatestFailedImageVersion }) =>
                  new LambdaMicrovmImageBuildFailed({
                    message: `Lambda reported a failed MicroVM image build for ${LatestFailedImageVersion ?? ImageArn}.`,
                  }),
              ),
            ),
        },
        "60 minutes",
      );

      /**
       * The Registry exposes build settings with different field names from
       * the MicroVMs API. Convert those names before decoding the SDK request.
       * Keep environment variable keys as declared so the build reads them.
       *
       * @see ../../../../refs/aws-api-models/models/lambda-microvms/service/2025-09-09/lambda-microvms-2025-09-09.json (CreateMicrovmImageInput, EnvironmentVariableMap and Hooks)
       * @see ../../../../refs/effect/packages/effect/src/Struct.ts (renameKeys)
       */
      const prepare = Effect.fn("LambdaMicrovmImagePolicy.prepare")(function* (
        props: typeof AWSMicrovmImageRequestSchema.Type,
      ) {
        const variables = entries.forEntries<
          NonNullable<typeof props.EnvironmentVariables>[number]
        >("EnvironmentVariables", ({ Key }) => Key, Equal.equals);
        const environmentVariables = yield* Option.fromUndefinedOr(
          props.EnvironmentVariables,
        ).pipe(
          Option.map((values) =>
            variables
              .prepare(values)
              .pipe(Effect.map(Record.map(({ Value }) => Value))),
          ),
          Effect.transposeOption,
        );
        const cloudWatch = props.Logging?.CloudWatch;
        const logging = Option.fromUndefinedOr(props.Logging).pipe(
          Option.map(({ Disabled }) =>
            Record.filter(
              {
                disabled: Option.liftPredicate(
                  {},
                  () => Disabled === true,
                ).pipe(Option.getOrUndefined),
                cloudWatch: Option.map(
                  Option.fromUndefinedOr(cloudWatch),
                  Struct.renameKeys({
                    LogGroup: "logGroup",
                    LogStream: "logStream",
                  }),
                ).pipe(Option.getOrUndefined),
              },
              Predicate.isNotUndefined,
            ),
          ),
          Option.filter((value) => !Record.isEmptyRecord(value)),
          Option.getOrUndefined,
        );
        const hooks = Option.fromUndefinedOr(props.Hooks).pipe(
          Option.map((hooks) =>
            Record.filter(
              {
                port: hooks.Port,
                microvmHooks: Option.map(
                  Option.fromUndefinedOr(hooks.MicrovmHooks),
                  Struct.renameKeys({
                    Run: "run",
                    RunTimeoutInSeconds: "runTimeoutInSeconds",
                    Resume: "resume",
                    ResumeTimeoutInSeconds: "resumeTimeoutInSeconds",
                    Suspend: "suspend",
                    SuspendTimeoutInSeconds: "suspendTimeoutInSeconds",
                    Terminate: "terminate",
                    TerminateTimeoutInSeconds: "terminateTimeoutInSeconds",
                  }),
                ).pipe(Option.getOrUndefined),
                microvmImageHooks: Option.map(
                  Option.fromUndefinedOr(hooks.MicrovmImageHooks),
                  Struct.renameKeys({
                    Ready: "ready",
                    ReadyTimeoutInSeconds: "readyTimeoutInSeconds",
                    Validate: "validate",
                    ValidateTimeoutInSeconds: "validateTimeoutInSeconds",
                  }),
                ).pipe(Option.getOrUndefined),
              },
              Predicate.isNotUndefined,
            ),
          ),
          Option.getOrUndefined,
        );

        return yield* Schema.decodeUnknownEffect(createRequest)(
          Record.filter(
            {
              name: props.Name,
              baseImageArn: props.BaseImageArn,
              baseImageVersion: props.BaseImageVersion,
              buildRoleArn: props.BuildRoleArn,
              description: props.Description,
              codeArtifact: Struct.renameKeys(props.CodeArtifact, {
                Uri: "uri",
              }),
              logging,
              egressNetworkConnectors: props.EgressNetworkConnectors,
              cpuConfigurations: props.CpuConfigurations?.map(
                Struct.renameKeys({ Architecture: "architecture" }),
              ),
              resources: props.Resources?.map(
                Struct.renameKeys({ MinimumMemoryInMiB: "minimumMemoryInMiB" }),
              ),
              additionalOsCapabilities: props.AdditionalOsCapabilities,
              hooks,
              environmentVariables: Option.getOrUndefined(environmentVariables),
            },
            Predicate.isNotUndefined,
          ),
        );
      });

      const create = Effect.fn("LambdaMicrovmImagePolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const props = yield* model.decodeProps(
          node,
          AWSMicrovmImageRequestSchema,
        );
        const { request, tagging, clientToken } = yield* Effect.all({
          request: prepare(props),
          tagging: tags.plan(props.Tags),
          clientToken: generatedToken(node),
        });
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          lambda
            .createMicrovmImage(
              Struct.assign(request, { tags: tagging.createTags, clientToken }),
            )
            .pipe(Effect.flatMap(decode)),
          { checkpoint: observation, matches: (_, seen) => active(seen) },
        );

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(
            () => tagging.forArn(observed.outputs.ImageArn).confirm,
          ),
          lifecycle.confirmCreated,
        );
      });

      /**
       * Reusing the update token after an interrupted build returns the same
       * image version. Include the last confirmed version so the stack can
       * later apply the same settings as a separate release.
       *
       * @see ../../../../refs/aws-api-models/models/lambda-microvms/service/2025-09-09/lambda-microvms-2025-09-09.json (UpdateMicrovmImageInput.clientToken and UpdateMicrovmImageResponse.imageVersion)
       */
      const update = Effect.fn("LambdaMicrovmImagePolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { tagging, request, changed } = yield* Effect.gen(function* () {
          const { props, prior, saved, live } = yield* Effect.all({
            props: model.decodeProps(node, AWSMicrovmImageRequestSchema),
            prior: model.decodeProps(current, AWSMicrovmImageRequestSchema),
            saved: model.decodeOutputs(current, observation),
            live: lifecycle.readForUpdate(current),
          });
          const tagging = (yield* tags.plan(props.Tags, prior.Tags)).forArn(
            live.ImageArn,
          );
          const desired = yield* prepare(props);
          const previous = yield* prepare(prior);
          const request = yield* Schema.decodeEffect(updateRequest)(
            Struct.assign(desired, { imageIdentifier: live.ImageArn }),
          );
          const seed = yield* Schema.encodeEffect(tokenInput)([
            saved.LatestActiveImageVersion ?? null,
            request,
          ]);
          const clientToken = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(seed),
          );

          return {
            tagging,
            request: Struct.assign(request, { clientToken }),
            changed: !Equal.equals(desired, previous),
          };
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const issued = yield* lambda
          .updateMicrovmImage(request)
          .pipe(Effect.when(Effect.succeed(changed)));
        yield* tagging.apply;

        const changes = yield* lifecycle.observeUpdate(node, current.outputs);
        return yield* changes.pipe(
          Stream.filter(
            ({ outputs }) =>
              active(outputs) &&
              !Option.exists(
                issued,
                ({ imageVersion }) =>
                  outputs.LatestActiveImageVersion !== imageVersion,
              ),
          ),
          Stream.filterEffect(() => tagging.confirm),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ identity }) =>
          lambda
            .deleteMicrovmImage(
              Struct.renameKeys(identity, lambdaIdentifierKeys),
            )
            .pipe(
              Effect.asVoid,
              Effect.catchIf(missing, () => Effect.void),
            ),
        ({ State }) => State === "DELETED",
      );
      const execute = Effect.fn("LambdaMicrovmImagePolicy.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaMicrovmImagePolicy,
    LambdaMicrovmImagePolicy.make,
  );
}
