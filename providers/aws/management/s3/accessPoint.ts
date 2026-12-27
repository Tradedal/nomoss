import { makeS3ControlClient } from "@nomoss/aws-sdk/s3-control";
import * as Api from "@nomoss/aws-sdk/s3-control/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  String as Str,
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
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  AWSAccessPointOutputsSchema,
  AWSAccessPointRequestSchema,
} from "../../generated/resources/s3/accesspoint.js";
import { policyDocument, policyEqual } from "../iam/policyDocument.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { containsSettings } from "../resourceRequest.js";
import { AwsResourceTags } from "../resourceTags.js";
import { bucketMissing, errorCode } from "./bucketRequests.js";

const identity = Schema.Struct({
  Name: Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Name).pipe(
    Schema.brand("AwsS3AccessPointName"),
  ),
  Arn: AwsArn,
  Alias: Schema.requiredKey(AWSAccessPointOutputsSchema.fields.Alias).pipe(
    Schema.brand("AwsS3AccessPointAlias"),
  ),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    NetworkOrigin: AWSAccessPointOutputsSchema.fields.NetworkOrigin,
    point: Schema.optionalKey(Schema.toType(Api.GetAccessPointResult)),
    document: Schema.optionalKey(Schema.JsonObject),
    declared: Schema.optionalKey(Schema.JsonObject),
    tags: Schema.optionalKey(Schema.Array(Api.Tag)),
  }),
);

const decode = Schema.decodeUnknownEffect(observation);
const tagList = Schema.toType(Api.TagResourceRequest.fields.Tags);

class AccessPointPolicyConflict extends Data.TaggedError(
  "AccessPointPolicyConflict",
)<{
  readonly accessPoint: string;
}> {
  override get message() {
    return `The policy on access point ${this.accessPoint} changed outside this stack.`;
  }
}

const matchesPolicy = Option.makeEquivalence(policyEqual);

const checkOwnership = (
  seen: typeof observation.Type,
  prior: Schema.JsonObject | undefined,
) =>
  Effect.fail(new AccessPointPolicyConflict({ accessPoint: seen.Name })).pipe(
    Effect.when(
      Effect.succeed(
        seen.document !== undefined &&
          !matchesPolicy(
            Option.some(seen.document),
            Option.fromUndefinedOr(prior),
          ),
      ),
    ),
  );

/**
 * The AccessPointPolicy service checks the alias S3 assigned before
 * changing a policy or deleting an access point. A replacement can reuse
 * the same name and ARN. An external policy edit blocks a destructive write.
 *
 * @see ../../../../refs/aws-api-models/models/s3-control/service/2018-08-20/s3-control-2018-08-20.json (CreateAccessPointResult, GetAccessPoint and PutAccessPointPolicy)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct and configureAfterCreate)
 */
export class AccessPointPolicy extends Context.Service<AccessPointPolicy>()(
  "@nomoss/aws-provider/management/s3/accessPoint/AccessPointPolicy",
  {
    make: Effect.gen(function* () {
      const control = yield* makeS3ControlClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const environment = yield* AwsEnvironment;
      const generate = yield* makeAwsResourceName;
      const tags = (yield* AwsResourceTags).forResource({
        declared: tagList,
        observed: tagList,
        key: ({ Key }) => Key,
      });

      const resolve = yield* Effect.cached(environment.resolve());
      const target = (Name: string) =>
        resolve.pipe(
          Effect.map(({ account: AccountId }) => ({ AccountId, Name })),
        );

      const observe = Effect.fnUntraced(function* (
        point: Api.GetAccessPointResult,
        node: ResourceNode,
      ) {
        const id = yield* Schema.decodeUnknownEffect(identity)({
          ...point,
          Arn: point.AccessPointArn,
        });

        const { AccountId, Name } = yield* target(id.Name);
        const { Policy: declared } = yield* model.decodeProps(
          node,
          AWSAccessPointRequestSchema,
        );

        const document = yield* control
          .getAccessPointPolicy({ AccountId, Name })
          .pipe(
            Effect.flatMap(({ Policy }) =>
              Schema.decodeUnknownEffect(policyDocument)(Policy),
            ),
            Effect.asSome,
            Effect.catchIf(bucketMissing, () => Effect.succeedNone),
          );

        const { Tags } = yield* control
          .listTagsForResource({ AccountId, ResourceArn: id.Arn })
          .pipe(
            Effect.retry(
              stabilization.retrySchedule(
                errorCode("NoSuchResource"),
                "10 seconds",
              ),
            ),
          );

        return yield* decode(
          Record.filter(
            {
              ...id,
              point,
              NetworkOrigin: point.NetworkOrigin,
              document: Option.getOrUndefined(document),
              declared,
              tags: Tags ?? [],
            },
            Predicate.isNotUndefined,
          ),
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Name }, node) =>
            target(Name).pipe(
              Effect.flatMap(control.getAccessPoint),
              Effect.map(Option.some<Api.GetAccessPointResult>),
              Effect.catchIf(bucketMissing, () =>
                Effect.succeed(Option.none<Api.GetAccessPointResult>()),
              ),
              Effect.flatMap((found) =>
                found.pipe(
                  Option.map((point) => observe(point, node)),
                  Effect.transposeOption,
                ),
              ),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ Alias }) =>
              new ResourceIdentityMismatch({
                property: "Alias",
                expected: Alias,
                actual: null,
              }),
          },
          projectOutputs: (seen) =>
            Struct.pick(seen, ["Name", "Arn", "Alias", "NetworkOrigin"]),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { Policy, ...props } = yield* model.decodeProps(
          node,
          AWSAccessPointRequestSchema,
        );

        const Name = yield* resolveAwsResourceName(
          generate,
          node,
          props.Name,
        ).pipe(Effect.map(Str.takeLeft(50)));
        const key = yield* target(Name);
        const request = yield* Schema.decodeUnknownEffect(
          Schema.toType(Api.CreateAccessPointRequest),
        )({ ...props, ...key }, { onExcessProperty: "error" });

        const previous = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSAccessPointRequestSchema),
          ),
          Effect.transposeOption,
          Effect.map(Option.getOrUndefined),
        );

        const desired = yield* tags.prepare(request.Tags ?? []);
        const prior = yield* tags.prepare(previous?.Tags ?? []);
        const change = tags.reconcile(desired, prior);

        const document = Option.fromUndefinedOr(Policy);
        const policy = yield* document.pipe(
          Option.map(Schema.encodeEffect(policyDocument)),
          Effect.transposeOption,
        );
        const managed =
          previous?.Policy !== undefined || Option.isSome(document);
        const confirmed = (seen: typeof observation.Type) =>
          !managed ||
          matchesPolicy(document, Option.fromUndefinedOr(seen.document));

        const writePolicy = Option.match(policy, {
          onSome: (Policy) => control.putAccessPointPolicy({ ...key, Policy }),
          onNone: () =>
            control
              .deleteAccessPointPolicy(key)
              .pipe(Effect.catchIf(bucketMissing, () => Effect.void)),
        });

        const apply = Effect.fnUntraced(function* (
          seen: typeof observation.Type,
        ) {
          const changePolicy = !confirmed(seen);

          yield* checkOwnership(seen, previous?.Policy).pipe(
            Effect.when(Effect.succeed(changePolicy)),
          );

          const resource = { AccountId: key.AccountId, ResourceArn: seen.Arn };

          yield* Effect.succeed(seen.tags ?? []).pipe(
            change.planWrites.incremental,
            Stream.runForEach((action) =>
              Match.value(action).pipe(
                Match.tagsExhaustive({
                  RemoveTags: ({ tags }) =>
                    control.untagResource({
                      ...resource,
                      TagKeys: tags.map(({ Key }) => Key),
                    }),
                  UpsertTags: ({ tags: Tags }) =>
                    control.tagResource({ ...resource, Tags }),
                }),
              ),
            ),
          );

          yield* writePolicy.pipe(Effect.when(Effect.succeed(changePolicy)));
        });

        const settings = Struct.omit(request, ["AccountId", "Tags"]);
        const matches = (seen: typeof observation.Type) =>
          seen.NetworkOrigin !== undefined &&
          containsSettings(settings, seen.point) &&
          confirmed(seen) &&
          change.matches(seen.tags ?? []);

        return { request, apply, matches };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          control.createAccessPoint(request).pipe(
            Effect.flatMap(({ AccessPointArn, Alias }) =>
              decode({
                Name: request.Name,
                Arn: AccessPointArn,
                Alias,
              }),
            ),
          ),
        configureAfterCreate: ({ apply }, seen) => apply(seen),
        update: ({ apply }, seen) => apply(seen),
        matches: ({ matches }, seen) => matches(seen),
        destroy: ({ Name }, seen) =>
          checkOwnership(seen, seen.declared).pipe(
            Effect.andThen(target(Name)),
            Effect.flatMap(control.deleteAccessPoint),
            Effect.catchIf(bucketMissing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AccessPointPolicy,
    AccessPointPolicy.make,
  );
}
