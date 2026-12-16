import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { GetObjectRequest } from "@nomoss/aws-sdk/s3/schemas";
import { makeStepFunctionsClient } from "@nomoss/aws-sdk/sfn";
import {
  CloudWatchLogsLogGroup,
  CreateStateMachineInput,
  DescribeStateMachineOutput,
  LogDestination,
  LoggingConfiguration,
  TracingConfiguration,
  UpdateStateMachineInput,
} from "@nomoss/aws-sdk/sfn/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  type AWSStateMachineRequest,
  AWSStateMachineRequestSchema,
} from "../../generated/resources/stepfunctions/statemachine.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { stepFunctionsTagging, stepFunctionsTagList } from "./tagging.js";

const identity = Schema.Struct({
  Arn: AwsArn,
  Name: CreateStateMachineInput.fields.name,
  CreationDate: DescribeStateMachineOutput.fields.creationDate,
  StateMachineRevisionId: DescribeStateMachineOutput.fields.revisionId,
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    live: Schema.optionalKey(DescribeStateMachineOutput),
    tags: Schema.optionalKey(stepFunctionsTagList),
  }),
);

const decodeIdentity = Schema.decodeUnknownEffect(identity);
const missing = AwsServiceError.hasCode("StateMachineDoesNotExist");

const json = Schema.fromJsonString(Schema.JsonObject);
const decodeDefinition = Schema.decodeEffect(json);
const encodeDefinition = Schema.encodeEffect(json);
const equivalentDefinition = Schema.toEquivalence(json);
const maximumDefinitionBytes = 1_048_576;

const logsLogGroup = CloudWatchLogsLogGroup.pipe(
  Schema.encodeKeys({ logGroupArn: "LogGroupArn" }),
);

const logDestination = LogDestination.pipe(
  Schema.fieldsAssign({
    cloudWatchLogsLogGroup: Schema.optionalKey(logsLogGroup),
  }),
  Schema.encodeKeys({ cloudWatchLogsLogGroup: "CloudWatchLogsLogGroup" }),
);

const logging = LoggingConfiguration.pipe(
  Schema.fieldsAssign({
    destinations: Schema.optionalKey(Schema.Array(logDestination)),
  }),
  Schema.encodeKeys({
    destinations: "Destinations",
    includeExecutionData: "IncludeExecutionData",
    level: "Level",
  }),
);

const encryption = CreateStateMachineInput.fields.encryptionConfiguration.pipe(
  Schema.requiredKey,
  Schema.encodeKeys({
    kmsKeyId: "KmsKeyId",
    kmsDataKeyReusePeriodSeconds: "KmsDataKeyReusePeriodSeconds",
    type: "Type",
  }),
);

const requestSchema = CreateStateMachineInput.pipe(
  Schema.fieldsAssign({
    loggingConfiguration: Schema.optionalKey(logging),
    tracingConfiguration: Schema.optionalKey(
      TracingConfiguration.pipe(Schema.encodeKeys({ enabled: "Enabled" })),
    ),
    encryptionConfiguration: Schema.optionalKey(encryption),
  }),
  Schema.encodeKeys({
    name: "StateMachineName",
    definition: "DefinitionString",
    roleArn: "RoleArn",
    type: "StateMachineType",
    loggingConfiguration: "LoggingConfiguration",
    tracingConfiguration: "TracingConfiguration",
    encryptionConfiguration: "EncryptionConfiguration",
  }),
);

const decodeRequest = Schema.decodeUnknownEffect(requestSchema);

class StateMachineConfigurationRejected extends Data.TaggedError(
  "StateMachineConfigurationRejected",
)<{ readonly message: string }> {}

const reject = (message: string) =>
  new StateMachineConfigurationRejected({ message });

const pickRequested = <A extends object>(
  wanted: A | undefined,
  live: A | undefined,
) =>
  wanted === undefined ||
  (live !== undefined &&
    Struct.keys(wanted).every((key) => Equal.equals(wanted[key], live[key])));

/**
 * A state machine keeps its ARN across definition changes. Updates publish
 * the observed revision so a version declaration can identify that exact
 * revision. AWS deletes versions and aliases when it deletes their parent.
 *
 * @see ../../../../refs/aws-api-models/models/sfn/service/2016-11-23/sfn-2016-11-23.json (CreateStateMachine, UpdateStateMachine, DescribeStateMachine, and DeleteStateMachine)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys and toEquivalence)
 */
export class StepFunctionsStateMachinePolicy extends Context.Service<StepFunctionsStateMachinePolicy>()(
  "@nomoss/aws-provider/management/stepfunctions/stateMachine/StepFunctionsStateMachinePolicy",
  {
    make: Effect.gen(function* () {
      const states = yield* makeStepFunctionsClient;
      const s3 = yield* makeS3Client;
      const environment = yield* AwsEnvironment;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;
      const tags = yield* stepFunctionsTagging;

      const lookup = ({ Arn }: typeof identity.Type, node: ResourceNode) =>
        Effect.gen(function* () {
          const live = yield* states.describeStateMachine({
            stateMachineArn: Arn,
          });

          const key = yield* decodeIdentity(
            Record.filter(
              {
                Arn: live.stateMachineArn,
                Name: live.name,
                CreationDate: live.creationDate,
                StateMachineRevisionId: live.revisionId,
              },
              Predicate.isNotUndefined,
            ),
          );

          const found = yield* tags.read(key.Arn);

          yield* tags.verifyOwner(node, key.Arn, found);

          const observed: typeof observation.Type = {
            ...key,
            live,
            tags: found,
          };

          return observed;
        }).pipe(
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick([
            "Arn",
            "Name",
            "CreationDate",
            "StateMachineRevisionId",
          ]),

          ownership: {
            matches: (saved, live) =>
              saved.Arn === live.Arn &&
              saved.CreationDate === live.CreationDate,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "4 minutes",
      );

      const readDefinition = Effect.fn(
        "StepFunctionsStateMachinePolicy.readDefinition",
      )(function* (
        location: NonNullable<AWSStateMachineRequest["DefinitionS3Location"]>,
      ) {
        const { Bucket, Key, Version } = location;

        const request = yield* Schema.decodeUnknownEffect(GetObjectRequest)(
          Record.filter(
            {
              Bucket,
              Key,
              Range: `bytes=0-${maximumDefinitionBytes}`,
              VersionId: Version,
            },
            Predicate.isNotUndefined,
          ),
        );

        const object = yield* s3.getObject(request);

        const body = yield* Effect.fromNullishOr(object.Body).pipe(
          Effect.mapError(() =>
            reject("The state machine definition object has no body."),
          ),
        );

        yield* Effect.fail(
          reject("The S3 state machine definition exceeds one MiB."),
        ).pipe(
          Effect.when(
            Effect.succeed(
              object.ContentLength !== undefined &&
                object.ContentLength > maximumDefinitionBytes,
            ),
          ),
        );

        return yield* body.pipe(Stream.decodeText(), Stream.mkString);
      }, Effect.scoped);

      const definitionOf = Effect.fn(
        "StepFunctionsStateMachinePolicy.definition",
      )(function* (props: AWSStateMachineRequest) {
        const inputs = [
          props.Definition,
          props.DefinitionS3Location,
          props.DefinitionString,
        ].filter(Predicate.isNotUndefined);

        yield* Effect.fail(
          reject("Declare exactly one state machine definition."),
        ).pipe(Effect.when(Effect.succeed(inputs.length !== 1)));

        const template = yield* Option.match(
          Option.fromUndefinedOr(props.Definition),
          {
            onSome: encodeDefinition,
            onNone: () =>
              Option.match(Option.fromUndefinedOr(props.DefinitionS3Location), {
                onSome: readDefinition,
                onNone: () =>
                  Effect.fromNullishOr(props.DefinitionString).pipe(
                    Effect.mapError(() =>
                      reject("The state machine definition is missing."),
                    ),
                  ),
              }),
          },
        );

        const text = Option.fromUndefinedOr(props.DefinitionSubstitutions).pipe(
          Option.map((values) =>
            template.replace(/\$\{([^{}]+)\}/g, (original, key: string) =>
              Match.value(Object.hasOwn(values, key)).pipe(
                Match.when(true, () => String(values[key])),
                Match.orElse(() => original),
              ),
            ),
          ),
          Option.getOrElse(() => template),
        );

        const definition = yield* decodeDefinition(text).pipe(
          Effect.mapError(() =>
            reject("Provide an Amazon States Language definition in JSON."),
          ),
        );

        return { text, definition };
      });

      const propsOf = (node: ResourceNode) =>
        model.decodeProps(node, AWSStateMachineRequestSchema);

      const prepare = Effect.fn("StepFunctionsStateMachinePolicy.prepare")(
        function* (node: ResourceNode, update: Option.Option<ResourceUpdate>) {
          const props = yield* propsOf(node);

          const StateMachineName = yield* resolveAwsResourceName(
            nameFor,
            node,
            props.StateMachineName,
          );

          const { text, definition } = yield* definitionOf(props);

          const previous = yield* Option.map(update, ({ current }) =>
            propsOf(current),
          ).pipe(Effect.transposeOption);

          const defaults = {
            LoggingConfiguration: { Level: "OFF" },
            TracingConfiguration: { Enabled: false },
            EncryptionConfiguration: { Type: "AWS_OWNED_KEY" },
          };

          const resets = Record.filter(defaults, (_, key) =>
            Option.exists(previous, (prior) => Object.hasOwn(prior, key)),
          );

          const request = yield* decodeRequest({
            ...resets,
            ...props,
            StateMachineName,
            DefinitionString: text,
          });

          const owned = yield* tags.prepare(node, props.Tags ?? []);

          const prior = yield* Option.match(previous, {
            onNone: () => Effect.succeed({}),
            onSome: ({ Tags }) => tags.prepare(node, Tags ?? []),
          });

          const aws = yield* environment.resolve();
          const Arn = yield* environment.formatArn(aws, {
            service: "states",
            resource: `stateMachine:${request.name}`,
          });

          return {
            Arn,
            node,
            request,
            definition,
            owned,
            changes: tags.reconcile(owned, prior),
          };
        },
      );

      return lifecycle.direct({
        checkpoint: observation,
        prepare,

        create: ({ Arn, request, owned, node }) => {
          const submit = () =>
            states
              .createStateMachine({
                ...request,
                tags: Record.values(owned),
              })
              .pipe(
                Effect.flatMap(({ stateMachineArn, creationDate }) =>
                  decodeIdentity({
                    Arn: stateMachineArn,
                    Name: request.name,
                    CreationDate: creationDate,
                  }),
                ),
              );

          const recover = ({ creationDate }: DescribeStateMachineOutput) =>
            tags.read(Arn).pipe(
              Effect.flatMap((live) => tags.verifyOwner(node, Arn, live)),
              Effect.andThen(
                decodeIdentity({
                  Arn,
                  Name: request.name,
                  CreationDate: creationDate,
                }),
              ),
            );

          return states.describeStateMachine({ stateMachineArn: Arn }).pipe(
            Effect.asSome,
            Effect.catchIf(missing, () => Effect.succeedNone),
            Effect.flatMap((existing) =>
              Option.match(existing, {
                onNone: submit,
                onSome: recover,
              }),
            ),
          );
        },

        update: ({ request: writing, changes }, { Arn, tags: seen }) =>
          Schema.decodeEffect(UpdateStateMachineInput)({
            ...writing,
            stateMachineArn: Arn,
          }).pipe(
            Effect.flatMap(states.updateStateMachine),
            Effect.andThen(tags.write(Arn, seen ?? [], changes)),
          ),

        matches: ({ request: writing, definition, changes }, { live, tags }) =>
          live !== undefined &&
          live.status === "ACTIVE" &&
          live.roleArn === writing.roleArn &&
          (writing.type === undefined || live.type === writing.type) &&
          pickRequested(
            writing.loggingConfiguration,
            live.loggingConfiguration,
          ) &&
          pickRequested(
            writing.tracingConfiguration,
            live.tracingConfiguration,
          ) &&
          pickRequested(
            writing.encryptionConfiguration,
            live.encryptionConfiguration,
          ) &&
          Option.exists(Schema.decodeOption(json)(live.definition), (actual) =>
            equivalentDefinition(actual, definition),
          ) &&
          changes.matches(tags ?? []),

        destroy: ({ Arn }, { live }) =>
          Effect.zip(
            states.listStateMachineVersions({
              stateMachineArn: Arn,
              maxResults: 1,
            }),
            states.listStateMachineAliases({
              stateMachineArn: Arn,
              maxResults: 1,
            }),
          ).pipe(
            Effect.filterOrFail(
              ([versions, aliases]) =>
                versions.stateMachineVersions.length === 0 &&
                aliases.stateMachineAliases.length === 0 &&
                versions.nextToken === undefined &&
                aliases.nextToken === undefined,
              () =>
                reject(
                  "Remove remaining versions and aliases before deleting the state machine.",
                ),
            ),
            Effect.andThen(states.deleteStateMachine({ stateMachineArn: Arn })),
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(Effect.succeed(live?.status !== "DELETING")),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    StepFunctionsStateMachinePolicy,
    StepFunctionsStateMachinePolicy.make,
  );
}
