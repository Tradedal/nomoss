import { makeSNSClient } from "@nomoss/aws-sdk/sns";
import { SubscriptionAttributesMap } from "@nomoss/aws-sdk/sns/schemas";
import { AwsClientConfig } from "@nomoss/aws-sdk-core/config";
import {
  AwsArn,
  AwsArnFromString,
  AwsRegionName,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Boolean as Bool,
  Context,
  Data,
  Effect,
  Layer,
  Option,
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
import {
  type AWSSubscriptionRequest,
  AWSSubscriptionRequestSchema,
} from "../../generated/resources/sns/subscription.js";
import { makeAwsRegionalClients } from "../regionalClient.js";
import { encodeAttributes, reconcileAttributes } from "./attributes.js";

const identity = Schema.Struct({ Arn: AwsArn });
const observation = identity.mapFields(
  Struct.assign({ Attributes: Schema.optionalKey(SubscriptionAttributesMap) }),
);
const missing = AwsServiceError.hasCode("NotFound", "NotFoundException");
const defaults = {
  RawMessageDelivery: "false",
  FilterPolicyScope: "MessageAttributes",
  FilterPolicy: "{}",
  RedrivePolicy: "{}",
};
const attributes = (props: AWSSubscriptionRequest) =>
  encodeAttributes(
    Struct.omit(props, ["TopicArn", "Endpoint", "Protocol", "Region"]),
  );

class SubscriptionAlreadyExists extends Data.TaggedError(
  "SubscriptionAlreadyExists",
)<{ readonly TopicArn: string }> {}

/**
 * SNS can accept a subscription before its recipient confirms it.
 * Request the ARN immediately so the stack can identify that subscription
 * on a retry. The topic region determines where SNS handles the request.
 *
 * @see ../../../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (SubscribeInput.ReturnSubscriptionArn and GetSubscriptionAttributes)
 */
export class SnsSubscriptionPolicy extends Context.Service<SnsSubscriptionPolicy>()(
  "@nomoss/aws-provider/management/sns/subscription/SnsSubscriptionPolicy",
  {
    make: Effect.gen(function* () {
      const sns = yield* makeSNSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const config = yield* AwsClientConfig;
      const current = yield* config.resolveConfiguration();
      const clients = yield* makeAwsRegionalClients;

      const declaration = Schema.Struct({
        ...AWSSubscriptionRequestSchema.fields,
        Region: AWSSubscriptionRequestSchema.fields.Region.schema.pipe(
          Schema.withDecodingDefaultKey(Effect.succeed(current.Region)),
        ),
      });

      const client = Effect.fnUntraced(function* (arn: string) {
        const parsed = yield* Schema.decodeUnknownEffect(AwsArnFromString)(arn);
        const region = yield* Schema.decodeUnknownEffect(AwsRegionName)(
          parsed.region,
        );

        return yield* Bool.match(region === current.Region, {
          onTrue: () => Effect.succeed(sns),
          onFalse: () =>
            clients.contextEffect(region).pipe(
              Effect.flatMap((context) =>
                makeSNSClient.pipe(Effect.provideContext(context)),
              ),
              Effect.scoped,
            ),
        });
      });

      const lookup = Effect.fnUntraced(function* ({
        Arn,
      }: typeof identity.Type) {
        const regional = yield* client(Arn);

        return yield* regional
          .getSubscriptionAttributes({ SubscriptionArn: Arn })
          .pipe(
            Effect.flatMap(({ Attributes }) =>
              Schema.decodeUnknownEffect(observation)({
                Arn: Attributes?.SubscriptionArn,
                Attributes,
              }),
            ),
            Effect.asSome,
            Effect.catchIf(missing, () => Effect.succeedNone),
          );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: ({ Arn }) => ({ Arn }),
          ownership: {
            matches: (saved, actual) => saved.Arn === actual.Arn,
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

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model
          .decodeProps(node, AWSSubscriptionRequestSchema)
          .pipe(Effect.flatMap(Schema.decodeEffect(declaration)));
        const { TopicArn, Protocol, Endpoint, Region } = props;
        const topic =
          yield* Schema.decodeUnknownEffect(AwsArnFromString)(TopicArn);

        yield* Effect.fail(
          new ResourceIdentityMismatch({
            property: "Region",
            expected: topic.region,
            actual: Region,
          }),
        ).pipe(Effect.when(Effect.succeed(topic.region !== Region)));

        const regional = yield* client(TopicArn);
        const Attributes = yield* attributes(props);
        const previous = yield* update.pipe(
          Option.map(({ current }) =>
            model
              .decodeProps(current, AWSSubscriptionRequestSchema)
              .pipe(Effect.flatMap(attributes)),
          ),
          Effect.transposeOption,
          Effect.map(Option.getOrElse(() => ({}))),
        );
        const settings = reconcileAttributes(Attributes, previous, defaults);

        return {
          regional,
          settings,
          request: {
            TopicArn,
            Protocol,
            Endpoint,
            Attributes,
            ReturnSubscriptionArn: true,
          },
        };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: Effect.fnUntraced(function* ({ regional, request }) {
          const { TopicArn, Protocol, Endpoint } = request;
          const existing = yield* regional
            .listSubscriptionsByTopicPages({ TopicArn })
            .pipe(
              Stream.filter(
                (page) =>
                  page.Subscriptions?.some(
                    (s) => s.Protocol === Protocol && s.Endpoint === Endpoint,
                  ) === true,
              ),
              Stream.runHead,
            );

          yield* Effect.fail(new SubscriptionAlreadyExists({ TopicArn })).pipe(
            Effect.when(Effect.succeed(Option.isSome(existing))),
          );

          const result = yield* regional.subscribe(request);

          return yield* Schema.decodeUnknownEffect(identity)({
            Arn: result.SubscriptionArn,
          });
        }),
        update: ({ regional, settings }, { Arn, Attributes }) =>
          Effect.fromOption(Option.fromUndefinedOr(Attributes)).pipe(
            Effect.flatMap((actual) =>
              Effect.forEach(
                Record.toEntries(settings.changes(actual)),
                ([AttributeName, AttributeValue]) =>
                  regional.setSubscriptionAttributes({
                    SubscriptionArn: Arn,
                    AttributeName,
                    AttributeValue,
                  }),
                { discard: true },
              ),
            ),
          ),
        matches: ({ settings, request }, { Attributes }) =>
          Attributes?.TopicArn === request.TopicArn &&
          Attributes.Protocol === request.Protocol &&
          Attributes.Endpoint === request.Endpoint &&
          settings.matches(Attributes),
        destroy: ({ Arn }) =>
          client(Arn).pipe(
            Effect.flatMap((regional) =>
              regional.unsubscribe({ SubscriptionArn: Arn }),
            ),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SnsSubscriptionPolicy,
    SnsSubscriptionPolicy.make,
  );
}
