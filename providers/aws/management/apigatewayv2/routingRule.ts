import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  CreateRoutingRuleRequest,
  GetRoutingRuleResponseContent,
  PutRoutingRuleRequest,
  RoutingRuleAction,
  RoutingRuleActionInvokeApi,
  RoutingRuleCondition,
  RoutingRuleMatchBasePaths,
  RoutingRuleMatchHeaders,
  RoutingRuleMatchHeaderValue,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import {
  AwsArn,
  AwsArnFromString,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  String as Str,
  Struct,
} from "effect";
import { ResourceIdentityMismatch } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSRoutingRuleOutputsSchema } from "../../generated/resources/apigatewayv2/routingrule.js";
import { resourceRequest, resourceResponse } from "../resourceRequest.js";

const missing = AwsServiceError.hasCode("NotFoundException");
const identity = Schema.Struct({
  DomainNameArn: AwsArn,
  RoutingRuleId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsApiGatewayV2RoutingRuleId"),
  ),
});
const outputs = AWSRoutingRuleOutputsSchema.pipe(
  Schema.fieldsAssign({ ...identity.fields, RoutingRuleArn: AwsArn }),
);
const observation = outputs.pipe(
  Schema.fieldsAssign({
    Actions: GetRoutingRuleResponseContent.fields.actions,
    Conditions: GetRoutingRuleResponseContent.fields.conditions,
    Priority: GetRoutingRuleResponseContent.fields.priority,
  }),
);
const decodeResponse = resourceResponse(
  GetRoutingRuleResponseContent,
  observation,
);
const observe =
  (DomainNameArn: AwsArn) => (response: GetRoutingRuleResponseContent) =>
    decodeResponse(response, { DomainNameArn });

// CreateRoutingRule and PutRoutingRule use the same nested conditions and
// actions. The Registry capitalizes nested names, so each SDK struct needs
// its own key mapping while retaining its field validation.
// See refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (RoutingRuleCondition and RoutingRuleAction).
// See refs/effect/packages/effect/src/Schema.ts (encodeKeys and fieldsAssign).
const action = resourceRequest(
  RoutingRuleAction.pipe(
    Schema.fieldsAssign({
      invokeApi: resourceRequest(RoutingRuleActionInvokeApi),
    }),
  ),
);
const condition = resourceRequest(
  RoutingRuleCondition.pipe(
    Schema.fieldsAssign({
      matchBasePaths: Schema.optionalKey(
        resourceRequest(RoutingRuleMatchBasePaths),
      ),
      matchHeaders: Schema.optionalKey(
        resourceRequest(
          RoutingRuleMatchHeaders.pipe(
            Schema.fieldsAssign({
              anyOf: Schema.Array(resourceRequest(RoutingRuleMatchHeaderValue)),
            }),
          ),
        ),
      ),
    }),
  ),
);
const declared = resourceRequest(
  CreateRoutingRuleRequest.mapFields(
    Struct.omit(["DomainName", "DomainNameId"]),
  ).pipe(
    Schema.fieldsAssign({
      actions: Schema.Array(action),
      conditions: Schema.Array(condition),
      DomainNameArn: AwsArn,
    }),
  ),
);
const prepare = Schema.decodeUnknownEffect(declared);
const apiGatewayArn = AwsArnFromString.pipe(
  Schema.check(
    Schema.makeFilter(
      ({ service }) =>
        service === "apigateway" || "Expected an API Gateway ARN",
    ),
  ),
);
const domainResource = Schema.TemplateLiteralParser([
  "/domainnames/",
  Schema.String.check(Schema.isPattern(/^[^/+]+(\+[^/+]+)?$/u)),
]);
const domainRequest = (arn: AwsArn) =>
  Schema.decodeEffect(apiGatewayArn)(arn).pipe(
    Effect.flatMap(({ resource }) =>
      Schema.decodeUnknownEffect(domainResource)(resource),
    ),
    Effect.map(([, resource]) => {
      const [DomainName, DomainNameId] = Str.split(resource, "+");

      return Option.fromUndefinedOr(DomainNameId).pipe(
        Option.match({
          onNone: () => ({ DomainName }),
          onSome: (DomainNameId) => ({ DomainName, DomainNameId }),
        }),
      );
    }),
  );

/**
 * A routing rule keeps its ID when a stack changes its priority, conditions
 * or target. API Gateway addresses the rule by domain name and, for a
 * private domain, by the domain ID carried in its ARN.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (PutRoutingRule and GetRoutingRule)
 * @see https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-custom-domains.html
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (TemplateLiteralParser)
 */
export class GatewayRoutingRulePolicy extends Context.Service<GatewayRoutingRulePolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/routingRule/GatewayRoutingRulePolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const address = ({
        DomainNameArn,
        RoutingRuleId,
      }: typeof identity.Type) =>
        domainRequest(DomainNameArn).pipe(
          Effect.map(Struct.assign({ RoutingRuleId })),
        );
      const write = Effect.fn("GatewayRoutingRule.prepare")(
        (props: Schema.Json) =>
          prepare(props).pipe(
            Effect.flatMap(({ DomainNameArn, ...configuration }) =>
              domainRequest(DomainNameArn).pipe(
                Effect.map(Struct.assign(configuration)),
                Effect.map((request) => ({ DomainNameArn, request })),
              ),
            ),
          ),
      );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            address(saved).pipe(
              Effect.flatMap(gateway.getRoutingRule),
              Effect.flatMap(observe(saved.DomainNameArn)),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.pick(seen, Struct.keys(outputs.fields)),
          ownership: {
            matches: (saved, seen) =>
              saved.RoutingRuleId === seen.RoutingRuleId,
            onMismatch: ({ RoutingRuleId }) =>
              new ResourceIdentityMismatch({
                property: "RoutingRuleId",
                expected: RoutingRuleId,
                actual: null,
              }),
          },
        },
        "3 minutes",
      );

      return lifecycle.direct({
        checkpoint: observation,
        prepare: (node) => write(node.props),
        create: ({ DomainNameArn, request }) =>
          gateway
            .createRoutingRule(request)
            .pipe(Effect.flatMap(observe(DomainNameArn))),
        update: ({ request }, { RoutingRuleId }) =>
          Schema.decodeEffect(PutRoutingRuleRequest)(
            Struct.assign(request, { RoutingRuleId }),
          ).pipe(Effect.flatMap(gateway.putRoutingRule)),
        matches: ({ request }, { Actions, Conditions, Priority }) =>
          request.priority === Priority &&
          Equal.equals(request.conditions, Conditions) &&
          Equal.equals(request.actions, Actions),
        destroy: (saved) =>
          address(saved).pipe(
            Effect.flatMap(gateway.deleteRoutingRule),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayRoutingRulePolicy,
    GatewayRoutingRulePolicy.make,
  );
}
