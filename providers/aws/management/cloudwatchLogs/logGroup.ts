import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import {
  CreateLogGroupRequest,
  type DescribeLogGroupsRequest,
  LogGroup,
} from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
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
import { AWSLogGroupRequestSchema } from "../../generated/resources/logs/loggroup.js";
import { AwsResourceTags } from "../resourceTags.js";
import { LogGroupConfiguration } from "./logGroupConfiguration.js";

const identity = Schema.Struct({
  LogGroupName: CreateLogGroupRequest.fields.logGroupName.pipe(
    Schema.brand("AwsCloudWatchLogGroupName"),
  ),
  Arn: AwsArn,
});
const observation = identity.mapFields(
  Struct.assign({ Configuration: Schema.optionalKey(LogGroup) }),
);
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const decodeRequest = Schema.decodeUnknownEffect(CreateLogGroupRequest);
const seed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const tag = Schema.Struct({ Key: Schema.String, Value: Schema.String });
const tagMap = (tags: ReadonlyArray<typeof tag.Type>) =>
  Record.fromEntries(Arr.map(tags, ({ Key, Value }) => [Key, Value] as const));

export class CloudWatchLogGroupPolicy extends Context.Service<CloudWatchLogGroupPolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/logGroup/CloudWatchLogGroupPolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const environment = yield* AwsEnvironment;
      const lifecycleService = yield* ResourceLifecycle;
      const configuration = yield* LogGroupConfiguration;
      const digest = yield* Digest.Digest;

      const resolve = yield* Effect.cached(environment.resolve());
      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(tag),
        observed: Schema.Array(tag),
        key: ({ Key }) => Key,
      });

      const lookup = ({ LogGroupName }: typeof identity.Type) =>
        Stream.paginate(
          { logGroupNamePrefix: LogGroupName },
          (request: DescribeLogGroupsRequest) =>
            logs.describeLogGroups(request).pipe(
              Effect.map(
                ({ logGroups, nextToken }) =>
                  [
                    Option.getOrElse(
                      Option.fromUndefinedOr(logGroups),
                      () => [],
                    ),
                    Option.map(
                      Option.fromUndefinedOr(nextToken),
                      (nextToken) => ({
                        logGroupNamePrefix: LogGroupName,
                        nextToken,
                      }),
                    ),
                  ] as const,
              ),
            ),
        ).pipe(
          Stream.filter((group) => group.logGroupName === LogGroupName),
          Stream.mapEffect((group) =>
            decodeObservation({
              LogGroupName,
              Arn: group.logGroupArn,
              Configuration: group,
            }),
          ),
          Stream.runHead,
        );

      const lifecycle = lifecycleService.forResource(
        {
          lookup,
          identity,
          projectOutputs: Struct.pick(["Arn", "LogGroupName"]),
          ownership: {
            matches: (saved, seen) => saved.Arn === seen.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "5 minutes",
      );

      const generatedName = Effect.fn("CloudWatchLogGroupPolicy.generatedName")(
        function* (node: ResourceNode) {
          const stack = yield* ResourceCommandStackName.pipe(
            Effect.flatMap(Effect.fromOption),
          );
          const input = yield* Schema.encodeEffect(seed)([
            stack,
            node.key.logicalId,
            resourceGeneration(node),
          ]);

          const hash = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(input),
          );

          return `nomoss-${Str.takeLeft(48)(hash)}`;
        },
      );

      const prepare = Effect.fn("CloudWatchLogGroupPolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, AWSLogGroupRequestSchema);
        const LogGroupName = yield* Option.match(
          Option.fromUndefinedOr(props.LogGroupName),
          { onNone: () => generatedName(node), onSome: Effect.succeed },
        );

        const aws = yield* resolve;
        const Arn = yield* environment.formatArn(aws, {
          service: "logs",
          resource: `log-group:${LogGroupName}`,
        });
        const target = yield* decodeIdentity({ Arn, LogGroupName });
        const ownedTags = yield* tags.prepare(
          Option.getOrElse(Option.fromUndefinedOr(props.Tags), () => []),
        );

        return { target, props, ownedTags };
      });

      const listTags = (resourceArn: AwsArn) =>
        logs.listTagsForResource({ resourceArn }).pipe(
          Effect.map(({ tags }) =>
            Option.fromUndefinedOr(tags).pipe(
              Option.map((values) =>
                Arr.map(Record.toEntries(values), ([Key, Value]) => ({
                  Key,
                  Value,
                })),
              ),
              Option.getOrElse(() => []),
            ),
          ),
        );

      const create = Effect.fn("CloudWatchLogGroupPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { target, props, ownedTags } = yield* prepare(node);
        const documents = yield* configuration.reconcile(target, props, {});

        const request = yield* decodeRequest(
          Record.filter(
            {
              logGroupName: target.LogGroupName,
              logGroupClass: props.LogGroupClass,
              kmsKeyId: props.KmsKeyId,
              deletionProtectionEnabled: props.DeletionProtectionEnabled,
              tags: Option.liftPredicate(
                tagMap(Record.values(ownedTags)),
                (values) => Record.size(values) > 0,
              ).pipe(Option.getOrUndefined),
            },
            (value) => value !== undefined,
          ),
        );

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          logs.createLogGroup(request).pipe(Effect.map(() => target)),
          {
            checkpoint: observation,
            definitiveRejection: AwsServiceError.hasCode(
              "ResourceAlreadyExistsException",
            ),
          },
        );

        const seen = yield* Effect.fromOption(
          Option.fromUndefinedOr(observed.outputs.Configuration),
        );
        yield* configuration.writeSettings(target, props, {}, seen);
        yield* documents.applyDocuments();

        const tagChanges = tags.reconcile(ownedTags);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) =>
            Effect.fromOption(
              Option.fromUndefinedOr(outputs.Configuration),
            ).pipe(Effect.flatMap(documents.confirm)),
          ),
          Stream.filterEffect(() => tagChanges.confirm(listTags(target.Arn))),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("CloudWatchLogGroupPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous, seen, documents } = yield* Effect.gen(
          function* () {
            const saved = yield* lifecycle.readForUpdate(current);
            const seen = yield* Effect.fromOption(
              Option.fromUndefinedOr(saved.Configuration),
            );
            const { desired, previous } = yield* Effect.all({
              desired: prepare(node),
              previous: prepare(current),
            });

            yield* Effect.fail(
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: saved.Arn,
                actual: desired.target.Arn,
              }),
            ).pipe(
              Effect.when(Effect.succeed(saved.Arn !== desired.target.Arn)),
            );

            const documents = yield* configuration.reconcile(
              desired.target,
              desired.props,
              previous.props,
            );

            return { desired, previous, seen, documents };
          },
        ).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        yield* configuration.writeSettings(
          desired.target,
          desired.props,
          previous.props,
          seen,
        );
        yield* documents.applyDocuments();

        const resourceArn = desired.target.Arn;
        const tagChanges = tags.reconcile(
          desired.ownedTags,
          previous.ownedTags,
        );

        yield* listTags(resourceArn).pipe(
          tagChanges.planWrites.incremental,
          Stream.runForEach((change) =>
            Match.value(change).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  logs.untagResource({
                    resourceArn,
                    tagKeys: Arr.map(tags, ({ Key }) => Key),
                  }),
                UpsertTags: ({ tags }) =>
                  logs.tagResource({ resourceArn, tags: tagMap(tags) }),
              }),
            ),
          ),
        );

        const observed = yield* lifecycle.observeUpdate(node, current.outputs);

        return yield* observed.pipe(
          Stream.filterEffect(({ outputs }) =>
            Effect.fromOption(
              Option.fromUndefinedOr(outputs.Configuration),
            ).pipe(Effect.flatMap(documents.confirm)),
          ),
          Stream.filterEffect(() => tagChanges.confirm(listTags(resourceArn))),
          lifecycle.confirmUpdate,
        );
      });

      const read = lifecycle.observe;
      const destroy = lifecycle.remove(({ identity }) =>
        logs
          .deleteLogGroup({ logGroupName: identity.LogGroupName })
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
    CloudWatchLogGroupPolicy,
    CloudWatchLogGroupPolicy.make,
  ).pipe(Layer.provide(LogGroupConfiguration.layer));
}
