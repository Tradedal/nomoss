import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import { Tags } from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { AwsArnComponents, AwsArnFromString } from "@nomoss/aws-sdk-core/model";
import {
  Boolean as Bool,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  Stream,
} from "effect";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AwsResourceTags } from "../resourceTags.js";

// AwsResourceTags indexes pairs by key for incremental writes. The SDK
// record determines the types of both members of each pair.
// See refs/effect/packages/effect/src/Schema.ts ($Record.key and $Record.value).
const entries = Schema.Array(Schema.Tuple([Tags.key, Tags.value]));
const pairs = (tags: Tags | undefined) => Record.toEntries(tags ?? {});

class GatewayTagArnMissing extends Data.TaggedError("GatewayTagArnMissing")<{
  readonly message: string;
}> {}

/**
 * API Gateway reads and changes tags by resource ARN, even when the resource
 * uses a different identifier for other operations. A stack that manages
 * no tags can skip these requests.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetTags, TagResource and UntagResource)
 */
export class GatewayTags extends Context.Service<GatewayTags>()(
  "@nomoss/aws-provider/management/apigatewayv2/tags/GatewayTags",
  {
    make: Effect.gen(function* () {
      const client = yield* makeApiGatewayV2Client;
      const shared = yield* AwsResourceTags;
      const environment = yield* AwsEnvironment;

      const tags = shared.forResource({
        declared: entries,
        observed: entries,
        key: ([key]) => key,
      });

      /**
       * A policy can confirm tags from its normal resource response after
       * creation. After a tag write it must use the separate GetTags operation
       * to check the keys the stack owns and the keys it withdrew.
       *
       * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runForEach)
       * @see ../resourceTags.ts (AwsResourceTags.forResource)
       */
      const plan = Effect.fn("GatewayTags.plan")(function* (
        desired?: Tags,
        previous?: Tags,
      ) {
        const wanted = yield* tags.prepare(pairs(desired));
        const owned = yield* tags.prepare(pairs(previous));

        const changes = tags.reconcile(wanted, owned);
        const apply = Effect.fn("GatewayTags.apply")(function* (arn?: string) {
          const ResourceArn = yield* Effect.fromNullishOr(arn).pipe(
            Effect.mapError(
              () =>
                new GatewayTagArnMissing({
                  message:
                    "API Gateway did not provide the resource ARN required to manage its tags.",
                }),
            ),
          );
          const read = Effect.fn("GatewayTags.read")(() =>
            client
              .getTags({ ResourceArn })
              .pipe(Effect.map(({ tags }) => pairs(tags))),
          );

          yield* read().pipe(
            changes.planWrites.incremental,
            Stream.runForEach((write) =>
              Match.value(write).pipe(
                Match.tagsExhaustive({
                  RemoveTags: ({ tags }) =>
                    client.untagResource({
                      ResourceArn,
                      TagKeys: tags.map(([key]) => key),
                    }),
                  UpsertTags: ({ tags }) =>
                    client.tagResource({
                      ResourceArn,
                      tags: Record.fromEntries(tags),
                    }),
                }),
              ),
            ),
          );

          return { confirm: () => changes.confirm(read()) };
        });
        const reconcile = (arn?: string) =>
          Bool.match(changes.managed, {
            onTrue: () => apply(arn),
            onFalse: () =>
              Effect.succeed({ confirm: () => Effect.succeed(true) }),
          });

        return {
          managed: changes.managed,
          matches: (observed?: Tags) => changes.matches(pairs(observed)),
          reconcile,
        };
      });

      /**
       * The returned confirmation reads the tags at the same ARN. Use it
       * when waiting for AWS to report the updated keys after a successful write.
       *
       * @see ../../../../refs/effect/packages/effect/src/Stream.ts (filterEffect)
       */
      const reconcile = (
        arn: string | undefined,
        desired?: Tags,
        previous?: Tags,
      ) =>
        plan(desired, previous).pipe(
          Effect.flatMap((tags) => tags.reconcile(arn)),
        );

      /**
       * API Gateway uses an ARN with an empty account field for API, stage
       * and VPC link tags. Resolve the caller's partition and configured
       * region only when the ownership plan needs a tag read or write.
       *
       * @see https://docs.aws.amazon.com/service-authorization/latest/reference/list_apigateway.html
       * @see ../../sdk/client-core/awsArn.ts (AwsArnFromString)
       */
      const reconcileRegional = Effect.fn("GatewayTags.reconcileRegional")(
        function* (resource: string, desired?: Tags, previous?: Tags) {
          const tagging = yield* plan(desired, previous);
          const arn = yield* environment.resolve().pipe(
            Effect.flatMap(({ partition, region }) =>
              Schema.decodeEffect(AwsArnComponents)({
                partition,
                service: "apigateway",
                region,
                account: "",
                resource,
              }),
            ),
            Effect.flatMap(Schema.encodeEffect(AwsArnFromString)),
            Effect.when(Effect.succeed(tagging.managed)),
          );

          return yield* tagging.reconcile(Option.getOrUndefined(arn));
        },
      );

      return { plan, reconcile, reconcileRegional };
    }),
  },
) {
  static readonly layer = Layer.effect(GatewayTags, GatewayTags.make);
}
