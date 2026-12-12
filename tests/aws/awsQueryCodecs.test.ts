import { expect, it } from "@effect/vitest";
import { awsClientConfigLayerFromProvider } from "@nomoss/aws-credentials";
import { makeElasticLoadBalancingV2Client } from "@nomoss/aws-sdk/elastic-load-balancing-v2";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { makeSNSClient } from "@nomoss/aws-sdk/sns";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import {
  AwsCredentials,
  AwsRegion,
  awsCredentialProviderLayer,
} from "@nomoss/aws-sdk-core/config";
import { AwsRegionName } from "@nomoss/aws-sdk-core/model";
import { Effect, Layer, Match, Option, Schema } from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";

const configuration = Layer.provide(awsClientConfigLayerFromProvider, [
  awsCredentialProviderLayer(() =>
    Effect.succeed(
      Schema.decodeSync(AwsCredentials)({
        accessKeyId: "AKIDQUERY",
        secretAccessKey: "fixture-query-secret",
      }),
    ),
  ),
  Layer.succeed(AwsRegion, Option.some(AwsRegionName.make("us-west-2"))),
]);

const replyTo = (respond: (form: URLSearchParams) => Response) =>
  awsClientLayer.pipe(
    Layer.provide(configuration),
    Layer.provide(
      Layer.succeed(
        HttpClient.HttpClient,
        HttpClient.make((request) =>
          Effect.sync(() => {
            const form = Match.value(request.body).pipe(
              Match.tag(
                "Uint8Array",
                ({ body }) =>
                  new URLSearchParams(new TextDecoder().decode(body)),
              ),
              Match.orElse(() => new URLSearchParams()),
            );

            return HttpClientResponse.fromWeb(request, respond(form));
          }),
        ),
      ),
    ),
  );

const xml = (body: string) =>
  new Response(body, { headers: { "content-type": "text/xml" } });

it.effect(
  "creates a forwarding rule for both checkout paths and returns its ARN",
  () => {
    const listener =
      "arn:aws:elasticloadbalancing:us-west-2:123456789012:listener/app/store/abc/def";
    const target =
      "arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/checkout/abc";
    const rule =
      "arn:aws:elasticloadbalancing:us-west-2:123456789012:listener-rule/app/store/abc/def/001";
    const transport = replyTo((form) =>
      Match.value(
        form.get("Action") === "CreateRule" &&
          form.get("ListenerArn") === listener &&
          form.get("Priority") === "10" &&
          form.get("Conditions.member.1.Field") === "path-pattern" &&
          form.get("Conditions.member.1.Values.member.1") === "/cart" &&
          form.get("Conditions.member.1.Values.member.2") === "/checkout" &&
          form.get("Actions.member.1.Type") === "forward" &&
          form.get(
            "Actions.member.1.ForwardConfig.TargetGroups.member.1.TargetGroupArn",
          ) === target &&
          form.get(
            "Actions.member.1.ForwardConfig.TargetGroupStickinessConfig.Enabled",
          ) === "false",
      ).pipe(
        Match.when(true, () =>
          xml(`
        <lb:CreateRuleResponse xmlns:lb="http://elasticloadbalancing.amazonaws.com/doc/2015-12-01/">
          <CreateRuleResult>
            <Rules><member><RuleArn>${rule}</RuleArn><IsDefault>false</IsDefault>
              <Conditions><member><Field>path-pattern</Field><Values><member>/cart</member><member>/checkout</member></Values></member></Conditions>
            </member></Rules>
          </CreateRuleResult>
        </lb:CreateRuleResponse>`),
        ),
        Match.orElse(() => new Response(null, { status: 400 })),
      ),
    );

    return Effect.gen(function* () {
      const client = yield* makeElasticLoadBalancingV2Client;
      const result = yield* client.createRule({
        ListenerArn: listener,
        Priority: 10,
        Conditions: [{ Field: "path-pattern", Values: ["/cart", "/checkout"] }],
        Actions: [
          {
            Type: "forward",
            ForwardConfig: {
              TargetGroups: [{ TargetGroupArn: target }],
              TargetGroupStickinessConfig: { Enabled: false },
            },
          },
        ],
      });

      expect(result.Rules).toEqual([
        {
          RuleArn: rule,
          IsDefault: false,
          Conditions: [
            { Field: "path-pattern", Values: ["/cart", "/checkout"] },
          ],
        },
      ]);
    }).pipe(Effect.provide(transport));
  },
);

it.effect(
  "reports which target quota prevented creating a load balancer listener",
  () =>
    Effect.forEach(
      ["TooManyTargets", "TooManyUniqueTargetGroupsPerLoadBalancer"],
      (code) =>
        Effect.gen(function* () {
          const client = yield* makeElasticLoadBalancingV2Client;
          const failure = yield* client
            .createListener({
              LoadBalancerArn:
                "arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/store/abc",
              Port: 80,
              Protocol: "HTTP",
              DefaultActions: [
                {
                  Type: "forward",
                  TargetGroupArn:
                    "arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/checkout/abc",
                },
              ],
            })
            .pipe(Effect.flip);

          expect(failure).toMatchObject({
            _tag: "AwsServiceError",
            code,
            modeledName: `${code}Exception`,
            message: "The target quota was exceeded.",
          });
        }).pipe(
          Effect.provide(
            replyTo(
              () =>
                new Response(
                  `<ErrorResponse><Error><Code>${code}</Code><Message>The target quota was exceeded.</Message></Error></ErrorResponse>`,
                  { status: 400, headers: { "content-type": "text/xml" } },
                ),
            ),
          ),
        ),
      { discard: true },
    ),
);

it.effect(
  "creates an SNS FIFO topic and confirms its mode by reading the returned ARN",
  () => {
    const topic = "arn:aws:sns:us-west-2:123456789012:orders.fifo";
    const topics = new Map<string, string>();
    const transport = replyTo((form) =>
      Match.value(form.get("Action")).pipe(
        Match.when("CreateTopic", () =>
          Match.value(
            form.get("Name") === "orders.fifo" &&
              form.get("Attributes.entry.1.key") === "FifoTopic" &&
              form.get("Attributes.entry.1.value") === "true",
          ).pipe(
            Match.when(true, () => {
              topics.set(topic, "true");

              return xml(
                `<CreateTopicResponse><CreateTopicResult><TopicArn>${topic}</TopicArn></CreateTopicResult></CreateTopicResponse>`,
              );
            }),
            Match.orElse(() => new Response(null, { status: 400 })),
          ),
        ),
        Match.when("GetTopicAttributes", () =>
          Option.match(
            Option.fromUndefinedOr(topics.get(form.get("TopicArn") ?? "")),
            {
              onNone: () => new Response(null, { status: 404 }),
              onSome: (fifo) =>
                xml(`
            <GetTopicAttributesResponse><GetTopicAttributesResult><Attributes>
              <entry><key>FifoTopic</key><value>${fifo}</value></entry>
            </Attributes></GetTopicAttributesResult></GetTopicAttributesResponse>`),
            },
          ),
        ),
        Match.orElse(() => new Response(null, { status: 400 })),
      ),
    );

    return Effect.gen(function* () {
      const client = yield* makeSNSClient;
      const { TopicArn } = yield* client.createTopic({
        Name: "orders.fifo",
        Attributes: { FifoTopic: "true" },
      });
      const arn = yield* Effect.fromOption(Option.fromUndefinedOr(TopicArn));
      const result = yield* client.getTopicAttributes({ TopicArn: arn });

      expect(arn).toBe(topic);
      expect(result.Attributes?.FifoTopic).toBe("true");
    }).pipe(Effect.provide(transport));
  },
);

it.effect(
  "confirms IAM password policy removal from a valid empty acknowledgement",
  () =>
    Effect.gen(function* () {
      const client = yield* makeIAMClient;

      expect(yield* client.deleteAccountPasswordPolicy({})).toBeUndefined();
    }).pipe(
      Effect.provide(
        replyTo((form) =>
          Match.value(
            form.size === 2 &&
              form.get("Action") === "DeleteAccountPasswordPolicy" &&
              form.get("Version") === "2010-05-08",
          ).pipe(
            Match.when(true, () =>
              xml("<DeleteAccountPasswordPolicyResponse/>"),
            ),
            Match.orElse(() => new Response(null, { status: 400 })),
          ),
        ),
      ),
    ),
);

it.effect(
  "leaves IAM password policy removal unconfirmed when its acknowledgement is malformed",
  () =>
    Effect.gen(function* () {
      const client = yield* makeIAMClient;
      const result = yield* Effect.result(
        client.deleteAccountPasswordPolicy({}),
      );

      expect(result._tag).toBe("Failure");
    }).pipe(
      Effect.provide(
        replyTo(() =>
          xml(
            "<DeleteAccountPasswordPolicyResponse><ResponseMetadata></DeleteAccountPasswordPolicyResponse>",
          ),
        ),
      ),
    ),
);
