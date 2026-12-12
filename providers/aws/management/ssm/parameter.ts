import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import {
  GetParameterRequest,
  PutParameterRequest,
  Tag,
} from "@nomoss/aws-sdk/ssm/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSParameterRequestSchema } from "../../generated/resources/ssm/parameter.js";
import { AwsResourceTags } from "../resourceTags.js";

const parameterName = GetParameterRequest.fields.Name.pipe(
  Schema.brand("AwsSsmParameterName"),
);
const identity = Schema.Struct({ Name: parameterName, Arn: AwsArn });
const observation = identity.mapFields((fields) => ({
  ...fields,
  Version: Schema.Int,
  Value: Schema.String,
  Type: AWSParameterRequestSchema.fields.Type,
  DataType: Schema.Literals(["text", "aws:ec2:image"]),
}));
const missing = AwsServiceError.hasCode("ParameterNotFound");
const decodeWrite = Schema.decodeUnknownEffect(
  Schema.toType(PutParameterRequest),
);
const nameSeed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);
const dataType = <A extends string>(value: A | undefined) => value ?? "text";

/**
 * The SsmParameterPolicy service uses a parameter name within the stack's
 * AWS account and region. Creation refuses an existing name, and writes are
 * confirmed against the version returned by Parameter Store.
 *
 * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (PutParameter and GetParameter)
 */
export class SsmParameterPolicy extends Context.Service<SsmParameterPolicy>()(
  "@nomoss/aws-provider/management/ssm/parameter/SsmParameterPolicy",
  {
    make: Effect.gen(function* () {
      const ssm = yield* makeSSMClient;
      const model = yield* ResourceModel;
      const environment = yield* AwsEnvironment;
      const rl = yield* ResourceLifecycle;
      const digest = yield* Digest.Digest;
      const resolve = yield* Effect.cached(environment.resolve());
      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(Tag),
        observed: Schema.Array(Tag),
        key: ({ Key }) => Key,
      });

      const arnFor = Effect.fn("SsmParameterPolicy.arnFor")(function* (
        Name: string,
      ) {
        const aws = yield* resolve;
        const suffix = Match.value(Name).pipe(
          Match.when(Str.startsWith("/"), Str.substring(1)),
          Match.orElse((name) => name),
        );
        return yield* environment.formatArn(aws, {
          service: "ssm",
          resource: `parameter/${suffix}`,
        });
      });

      const lookup = Effect.fn("SsmParameterPolicy.lookup")(function* (
        saved: typeof identity.Type,
      ) {
        const expected = yield* arnFor(saved.Name);
        yield* Effect.fail(
          new ResourceIdentityMismatch({
            property: "Arn",
            expected: saved.Arn,
            actual: expected,
          }),
        ).pipe(Effect.when(Effect.succeed(expected !== saved.Arn)));

        return yield* ssm.getParameter({ Name: saved.Name }).pipe(
          Effect.flatMap(({ Parameter }) =>
            Schema.decodeUnknownEffect(observation)({
              Name: Parameter?.Name,
              Arn: Parameter?.ARN,
              Version: Parameter?.Version,
              Value: Parameter?.Value,
              Type: Parameter?.Type,
              DataType: dataType(Parameter?.DataType),
            }),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );
      });

      const lifecycle = rl.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["Name", "Arn"]),
          ownership: {
            matches: (saved, read) =>
              saved.Name === read.Name && saved.Arn === read.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      const prepare = Effect.fn("SsmParameterPolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const { Tags = {}, ...props } = yield* model.decodeProps(
          node,
          AWSParameterRequestSchema,
        );
        const ownedTags = yield* tags.prepare(
          Record.toEntries(Tags).map(([Key, Value]) => ({ Key, Value })),
        );
        return { props, ownedTags };
      });

      const generateName = Effect.fn("SsmParameterPolicy.generateName")(
        function* (node: ResourceNode) {
          const stack = yield* ResourceCommandStackName.pipe(
            Effect.flatMap(Effect.fromOption),
          );
          const seed = yield* Schema.encodeEffect(nameSeed)([
            stack,
            node.key.logicalId,
            resourceGeneration(node),
          ]);
          const hash = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(seed),
          );
          return `nomoss-${Str.takeLeft(48)(hash)}`;
        },
      );

      const create = Effect.fn("SsmParameterPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const name = yield* Option.match(
          Option.fromUndefinedOr(desired.props.Name),
          {
            onNone: () => generateName(node),
            onSome: Effect.succeed,
          },
        );
        const Name = yield* Schema.decodeEffect(parameterName)(name);
        const Arn = yield* arnFor(Name);
        const request = yield* decodeWrite({
          ...desired.props,
          Name,
          Overwrite: false,
          Tags: Record.values(desired.ownedTags),
        });

        const { observed } = yield* lifecycle.create(
          node,
          ssm.putParameter(request).pipe(
            Effect.flatMap(({ Version }) =>
              Schema.decodeUnknownEffect(observation)({
                Name,
                Arn,
                Version,
                Value: desired.props.Value,
                Type: desired.props.Type,
                DataType: dataType(desired.props.DataType),
              }),
            ),
          ),
          {
            checkpoint: observation,
            definitiveRejection: AwsServiceError.hasCode(
              "ParameterAlreadyExists",
            ),
            matches: (created, current) =>
              created.Version === current.Version &&
              created.Value === current.Value &&
              created.Type === current.Type &&
              created.DataType === current.DataType,
          },
        );
        return lifecycle.created(observed);
      });

      const update = Effect.fn("SsmParameterPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const saved = yield* lifecycle.readForUpdate(current);
        const { Name } = saved;
        const prepared = yield* Effect.gen(function* () {
          const { desired, previous } = yield* Effect.all({
            desired: prepare(node),
            previous: prepare(current),
          });
          const request = yield* decodeWrite({
            ...desired.props,
            Name,
            Overwrite: true,
            ...Option.fromUndefinedOr(previous.props.Policies).pipe(
              Option.match({
                onNone: () => ({}),
                onSome: () => ({ Policies: desired.props.Policies ?? "[]" }),
              }),
            ),
          });
          return { desired, previous, request };
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const { desired, previous, request } = prepared;

        const version = yield* ssm.putParameter(request).pipe(
          Effect.map(({ Version }) => Version),
          Effect.when(
            Effect.succeed(!Equal.equals(desired.props, previous.props)),
          ),
          Effect.map(Option.getOrElse(() => saved.Version)),
        );
        const tagTarget = {
          ResourceId: Name,
          ResourceType: "Parameter" as const,
        };
        const readTags = () =>
          ssm
            .listTagsForResource(tagTarget)
            .pipe(Effect.map(({ TagList }) => TagList ?? []));
        const changes = tags.reconcile(desired.ownedTags, previous.ownedTags);
        yield* readTags().pipe(
          changes.planWrites.incremental,
          Stream.runForEach((change) =>
            Match.value(change).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  ssm.removeTagsFromResource({
                    ...tagTarget,
                    TagKeys: Arr.map(tags, ({ Key }) => Key),
                  }),
                UpsertTags: ({ tags }) =>
                  ssm.addTagsToResource({ ...tagTarget, Tags: tags }),
              }),
            ),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );
        return yield* observations.pipe(
          Stream.filter(
            ({ outputs }) =>
              outputs.Version === version &&
              outputs.Value === desired.props.Value &&
              outputs.Type === desired.props.Type &&
              outputs.DataType === dataType(desired.props.DataType),
          ),
          Stream.filterEffect(() => changes.confirm(readTags())),
          lifecycle.confirmUpdate,
        );
      });

      const read = lifecycle.observe;
      const destroy = lifecycle.remove(({ identity }) =>
        ssm
          .deleteParameter({ Name: identity.Name })
          .pipe(Effect.catchIf(missing, () => Effect.void)),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );
      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    SsmParameterPolicy,
    SsmParameterPolicy.make,
  );
}
