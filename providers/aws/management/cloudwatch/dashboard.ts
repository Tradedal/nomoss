import { makeCloudWatchClient } from "@nomoss/aws-sdk/cloudwatch";
import { PutDashboardInput, Tag } from "@nomoss/aws-sdk/cloudwatch/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Record,
  Schema,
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
import { AWSDashboardRequestSchema } from "../../generated/resources/cloudwatch/dashboard.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { cloudWatchTagging } from "./tagging.js";

const identity = Schema.Struct({
  DashboardName: PutDashboardInput.fields.DashboardName.pipe(
    Schema.brand("AwsCloudWatchDashboardName"),
  ),
});
const observation = identity.mapFields(
  Struct.assign({
    DashboardArn: Schema.optionalKey(AwsArn),
    DashboardBody: Schema.optionalKey(Schema.JsonObject),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const json = Schema.fromJsonString(Schema.JsonObject);
const decodeBody = Schema.decodeUnknownEffect(json);
const equivalentBody = Schema.toEquivalence(json);
const missing = AwsServiceError.hasCode(
  "DashboardNotFoundError",
  "ResourceNotFound",
);

class CloudWatchDashboardAlreadyExists extends Data.TaggedError(
  "CloudWatchDashboardAlreadyExists",
)<typeof identity.Type> {}

/**
 * The CloudWatchDashboardPolicy service owns an account-wide dashboard.
 * AWS replaces the entire dashboard body on update and handles changes to
 * existing tags through separate operations. JSON formatting has no effect
 * on whether the dashboard shows the requested content.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch/service/2010-08-01/cloudwatch-2010-08-01.json (PutDashboard and GetDashboard)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString)
 */
export class CloudWatchDashboardPolicy extends Context.Service<CloudWatchDashboardPolicy>()(
  "@nomoss/aws-provider/management/cloudwatch/dashboard/CloudWatchDashboardPolicy",
  {
    make: Effect.gen(function* () {
      const cloudwatch = yield* makeCloudWatchClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;
      const tags = yield* cloudWatchTagging;

      const lookup = Effect.fnUntraced(
        function* ({ DashboardName }: typeof identity.Type) {
          const dashboard = yield* cloudwatch.getDashboard({ DashboardName });
          const DashboardArn = yield* Schema.decodeUnknownEffect(AwsArn)(
            dashboard.DashboardArn,
          );
          const DashboardBody = yield* decodeBody(dashboard.DashboardBody);
          const Tags = yield* tags.read(DashboardArn);

          const observed: typeof observation.Type = {
            DashboardName,
            DashboardArn,
            DashboardBody,
            Tags,
          };

          return observed;
        },
        (read) =>
          read.pipe(
            Effect.asSome,
            Effect.catchIf(missing, () => Effect.succeedNone),
          ),
      );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["DashboardName"]),
          ownership: {
            matches: (stored, seen) =>
              stored.DashboardName === seen.DashboardName,
            onMismatch: ({ DashboardName }) =>
              new ResourceIdentityMismatch({
                property: "DashboardName",
                expected: DashboardName,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );
      const prepareTags = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSDashboardRequestSchema)
          .pipe(Effect.flatMap(({ Tags }) => tags.prepare(Tags ?? [])));

      const prepare = Effect.fn("CloudWatchDashboardPolicy.prepare")(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model.decodeProps(node, AWSDashboardRequestSchema);
        const DashboardName = yield* resolveAwsResourceName(
          nameFor,
          node,
          props.DashboardName,
        );
        const { Tags, ...settings } = props;
        const key = yield* decodeIdentity({ DashboardName });
        const body = yield* decodeBody(props.DashboardBody);
        const request = {
          ...settings,
          DashboardName,
        } satisfies PutDashboardInput;

        const owned = yield* tags.prepare(Tags ?? []);
        const previous = yield* Option.match(update, {
          onNone: () => Effect.succeed({}),
          onSome: ({ current }) => prepareTags(current),
        });

        return {
          key,
          request,
          body,
          owned,
          changes: tags.reconcile(owned, previous),
        };
      });

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: ({ key, request, owned }) =>
          lookup(key).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new CloudWatchDashboardAlreadyExists(key),
            ),
            Effect.andThen(
              cloudwatch.putDashboard({
                ...request,
                Tags: Record.values(owned),
              }),
            ),
            Effect.map(() => key),
          ),
        update: ({ request, changes }, saved) =>
          Schema.decodeUnknownEffect(AwsArn)(saved.DashboardArn).pipe(
            Effect.flatMap((arn) =>
              cloudwatch
                .putDashboard({
                  ...request,
                  DashboardName: saved.DashboardName,
                })
                .pipe(
                  Effect.andThen(tags.write(arn, saved.Tags ?? [], changes)),
                ),
            ),
          ),
        matches: ({ body, changes }, seen) =>
          seen.DashboardBody !== undefined &&
          equivalentBody(body, seen.DashboardBody) &&
          changes.matches(seen.Tags ?? []),
        destroy: ({ DashboardName }) =>
          cloudwatch.deleteDashboards({ DashboardNames: [DashboardName] }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudWatchDashboardPolicy,
    CloudWatchDashboardPolicy.make,
  );
}
