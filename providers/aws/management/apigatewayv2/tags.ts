import { makeApiGatewayV2Client } from "@nomoss/aws/apigatewayv2";
import type { Tags } from "@nomoss/aws/apigatewayv2/schemas";
import { Context, Effect, Layer, Match, Record, Schema, Stream } from "effect";
import { AwsResourceTags } from "../resourceTags.js";

const entries = Schema.Array(Schema.Tuple([Schema.String, Schema.String]));
const pairs = (tags: Tags | undefined) => Record.toEntries(tags ?? {});

export class GatewayTags extends Context.Service<GatewayTags>()(
  "@nomoss/aws/management/apigatewayv2/tags/GatewayTags",
  {
    make: Effect.gen(function* () {
      const client = yield* makeApiGatewayV2Client;
      const shared = yield* AwsResourceTags;

      const tags = shared.forResource({
        declared: entries,
        observed: entries,
        key: ([key]) => key,
      });

      const reconcile = Effect.fn("GatewayTags.reconcile")(function* (
        ResourceArn: string,
        desired?: Tags,
        previous?: Tags,
      ) {
        const wanted = yield* tags.prepare(pairs(desired));
        const owned = yield* tags.prepare(pairs(previous));

        const plan = tags.reconcile(wanted, owned);
        const read = Effect.fn("GatewayTags.read")(() =>
          client
            .getTags({ ResourceArn })
            .pipe(Effect.map(({ tags }) => pairs(tags))),
        );

        yield* read().pipe(
          plan.planWrites.incremental,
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
          Effect.when(Effect.succeed(plan.managed)),
        );

        return { confirm: () => plan.confirm(read()) };
      });

      return { reconcile };
    }),
  },
) {
  static readonly layer = Layer.effect(GatewayTags, GatewayTags.make);
}
