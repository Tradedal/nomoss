import { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import {
  CreateHealthCheckRequest,
  HealthCheck,
  HealthCheckConfig,
  ResettableElementName,
  UpdateHealthCheckRequest,
} from "@nomoss/aws-sdk/route-53/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Order,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSHealthCheckRequestSchema } from "../../generated/resources/route53/healthcheck.js";
import { makeAwsResourceName } from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  HealthCheckId: HealthCheck.fields.Id.pipe(
    Schema.brand("AwsRoute53HealthCheckId"),
  ),
});
const tag = AWSHealthCheckRequestSchema.fields.HealthCheckTags.schema.value;
const tagList = Schema.Array(tag);
const healthCheckDetails = Schema.Struct({
  HealthCheck,
  Tags: tagList.pipe(Schema.withDecodingDefaultKey(Effect.succeed([]))),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    Details: Schema.optionalKey(healthCheckDetails),
  }),
);
const healthCheckRequest = AWSHealthCheckRequestSchema.mapFields((fields) => ({
  ...fields,
  HealthCheckTags: fields.HealthCheckTags.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
}));
const missing = AwsServiceError.hasCode("NoSuchHealthCheck");
const outputs = (seen: typeof observation.Type) =>
  Struct.pick(seen, ["HealthCheckId"]);
const writable = Schema.toType(UpdateHealthCheckRequest);
const resettable = Schema.is(ResettableElementName);
const defaulted = {
  FailureThreshold: 3,
  Inverted: false,
  EnableSNI: false,
};

class HealthCheckUpdateUnsupported extends Data.TaggedError(
  "HealthCheckUpdateUnsupported",
)<{ readonly property: string }> {
  override get message() {
    return `Route 53 cannot apply this change to ${this.property} on an existing health check.`;
  }
}

const strings = Schema.is(Schema.Array(Schema.String));
const normalize = (value: Schema.Json | undefined) =>
  Match.value(value).pipe(
    Match.when(strings, (values) => Arr.sort(values, Order.String)),
    Match.orElse((other) => other),
  );
const configKeys = Struct.keys(HealthCheckConfig.fields);
const configValueEquals = Schema.toEquivalence(Schema.UndefinedOr(Schema.Json));
const matchesConfig = (desired: HealthCheckConfig, actual: HealthCheckConfig) =>
  configKeys.every(
    (key) =>
      desired[key] === undefined ||
      configValueEquals(normalize(desired[key]), normalize(actual[key])),
  );

/**
 * The caller reference identifies an interrupted health check creation.
 * Route 53 requires the latest version when updating settings. Tag writes
 * use a separate API and withdraw only keys from the prior declaration.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (CreateHealthCheck, UpdateHealthCheck and ChangeTagsForResource)
 */
export class HealthCheckPolicy extends Context.Service<HealthCheckPolicy>()(
  "@nomoss/aws-provider/management/route53/healthCheck/HealthCheckPolicy",
  {
    make: Effect.gen(function* () {
      const route53 = yield* makeRoute53Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tagService = yield* AwsResourceTags;
      const generateName = yield* makeAwsResourceName;
      const tagChanges = tagService.forResource({
        declared: tagList,
        observed: tagList,
        key: ({ Key }) => Key,
        equivalent: (expected, observed) => expected.Value === observed.Value,
      });

      const lookup = Effect.fn("HealthCheck.lookup")(
        function* ({ HealthCheckId }: typeof identity.Type) {
          const { HealthCheck } = yield* route53.getHealthCheck({
            HealthCheckId,
          });
          const { ResourceTagSet } = yield* route53.listTagsForResource({
            ResourceId: HealthCheckId,
            ResourceType: "healthcheck",
          });
          const seen = yield* Schema.decodeUnknownEffect(observation)({
            HealthCheckId: HealthCheck.Id,
            Details: Struct.assign(
              { HealthCheck },
              Struct.pick(ResourceTagSet, ["Tags"]),
            ),
          });

          return Option.some(seen);
        },
        Effect.catchIf(missing, () => Effect.succeedNone),
      );
      const lifecycle = resources.forResource(
        { identity, lookup, projectOutputs: outputs },
        "2 minutes",
      );

      const prepare = Effect.fn("HealthCheck.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model
          .decodeProps(node, AWSHealthCheckRequestSchema)
          .pipe(Effect.flatMap(Schema.decodeEffect(healthCheckRequest)));
        const configuration = yield* Schema.decodeUnknownEffect(
          HealthCheckConfig,
        )(props.HealthCheckConfig);
        const tags = yield* tagChanges.prepare(props.HealthCheckTags);

        return { configuration, tags };
      });

      const reconcileTags = (
        seen: typeof observation.Type,
        desired: Effect.Success<ReturnType<typeof prepare>>["tags"],
        previous: Effect.Success<ReturnType<typeof prepare>>["tags"] = {},
      ) => {
        const reconciliation = tagChanges.reconcile(desired, previous);
        const base = {
          ResourceType: "healthcheck" as const,
          ResourceId: seen.HealthCheckId,
        };
        return reconciliation.planWrites
          .incremental(
            Effect.fromNullishOr(seen.Details).pipe(
              Effect.map(({ Tags }) => Tags),
            ),
          )
          .pipe(
            Stream.runForEach((change) =>
              Match.value(change).pipe(
                Match.tagsExhaustive({
                  RemoveTags: ({ tags }) =>
                    Effect.forEach(
                      Arr.chunksOf(
                        tags.map(({ Key }) => Key),
                        10,
                      ),
                      (RemoveTagKeys) =>
                        route53.changeTagsForResource({
                          ...base,
                          RemoveTagKeys,
                        }),
                      { discard: true },
                    ),
                  UpsertTags: ({ tags }) =>
                    Effect.forEach(
                      Arr.chunksOf(tags, 10),
                      (AddTags) =>
                        route53.changeTagsForResource({ ...base, AddTags }),
                      { discard: true },
                    ),
                }),
              ),
            ),
            Effect.map(
              () => (next: typeof observation.Type) =>
                next.Details !== undefined &&
                reconciliation.matches(next.Details.Tags),
            ),
          );
      };

      const create = Effect.fn("HealthCheck.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const CallerReference = yield* generateName(node);
        const request = yield* Schema.decodeEffect(
          Schema.toType(CreateHealthCheckRequest),
        )({
          CallerReference,
          HealthCheckConfig: desired.configuration,
        });
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          route53.createHealthCheck(request).pipe(
            Effect.flatMap(({ HealthCheck }) =>
              Schema.decodeUnknownEffect(observation)({
                HealthCheckId: HealthCheck.Id,
              }),
            ),
          ),
          { checkpoint: identity },
        );
        const matchesTags = yield* reconcileTags(
          observed.outputs,
          desired.tags,
        );

        return yield* afterConfiguration.pipe(
          Stream.filter(
            ({ outputs }) =>
              outputs.Details !== undefined &&
              matchesConfig(
                desired.configuration,
                outputs.Details.HealthCheck.HealthCheckConfig,
              ) &&
              matchesTags(outputs),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("HealthCheck.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const before = previous.configuration;
        const after = desired.configuration;
        const unsupported = configKeys.find(
          (name) =>
            (!Object.hasOwn(UpdateHealthCheckRequest.fields, name) &&
              !configValueEquals(
                normalize(before[name]),
                normalize(after[name]),
              )) ||
            (before[name] !== undefined &&
              after[name] === undefined &&
              !resettable(name) &&
              !Object.hasOwn(defaulted, name)),
        );

        const changesIPAddressMode =
          (before.IPAddress === undefined) !== (after.IPAddress === undefined);
        yield* Option.fromUndefinedOr(unsupported).pipe(
          Option.orElse(() =>
            Option.liftPredicate("IPAddress", () => changesIPAddressMode),
          ),
          Option.map((property) =>
            Effect.fail(
              new ResourceUpdateRejected({
                cause: new HealthCheckUpdateUnsupported({ property }),
              }),
            ),
          ),
          Effect.transposeOption,
        );

        const removed = configKeys.filter(
          (name) => before[name] !== undefined && after[name] === undefined,
        );
        const ResetElements = removed.filter(resettable);
        const defaults = Record.filter(defaulted, (_, name) =>
          removed.some((property) => property === name),
        );
        const expected = { ...after, ...defaults };
        const saved = yield* lifecycle.readForUpdate(current);
        const { HealthCheck: old } = yield* Effect.fromNullishOr(saved.Details);
        const changes = {
          ...expected,
          HealthCheckId: saved.HealthCheckId,
          HealthCheckVersion: old.HealthCheckVersion,
        };
        const request = yield* Schema.decodeUnknownEffect(writable)(
          Option.match(Arr.head(ResetElements), {
            onNone: () => changes,
            onSome: () => ({ ...changes, ResetElements }),
          }),
        ).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const matches = (config: typeof HealthCheckConfig.Type) =>
          matchesConfig(expected, config) &&
          ResetElements.every(
            (property) =>
              property === "Regions" || config[property] === undefined,
          );
        yield* route53
          .updateHealthCheck(request)
          .pipe(
            Effect.when(
              Effect.succeed(
                !matches(old.HealthCheckConfig) ||
                  ResetElements.includes("Regions"),
              ),
            ),
          );

        const matchesTags = yield* reconcileTags(
          saved,
          desired.tags,
          previous.tags,
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          outputs(saved),
        );
        return yield* observations.pipe(
          Stream.filter(
            ({ outputs }) =>
              outputs.Details !== undefined &&
              matches(outputs.Details.HealthCheck.HealthCheckConfig) &&
              matchesTags(outputs),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        route53.deleteHealthCheck(identity).pipe(
          Effect.catchIf(missing, () => Effect.void),
          Effect.asVoid,
        ),
      );
      const execute = Effect.fn("HealthCheck.execute")(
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
    HealthCheckPolicy,
    HealthCheckPolicy.make,
  );
}
