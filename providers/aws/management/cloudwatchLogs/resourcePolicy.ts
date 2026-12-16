import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import type {
  DescribeResourcePoliciesRequest,
  PutResourcePolicyRequest,
} from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSResourcePolicyRequestSchema } from "../../generated/resources/logs/resourcepolicy.js";

const identity = Schema.Struct({
  PolicyName: AWSResourcePolicyRequestSchema.fields.PolicyName.pipe(
    Schema.brand("AwsCloudWatchLogsResourcePolicyName"),
  ),
});
const observation = identity.mapFields(
  Struct.assign({
    Document: Schema.optionalKey(Schema.JsonObject),
  }),
);
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const json = Schema.fromJsonString(Schema.JsonObject);
const decodeDocument = Schema.decodeUnknownEffect(json);
const encodeDocument = Schema.encodeEffect(json);
const equivalentDocument = Schema.toEquivalence(json);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class CloudWatchLogsResourcePolicyAlreadyExists extends Data.TaggedError(
  "CloudWatchLogsResourcePolicyAlreadyExists",
)<typeof identity.Type> {}

/**
 * The CloudWatchResourcePolicy service manages the named policy that
 * grants an AWS service access to write logs at account scope. A policy
 * scoped to an individual log group has a different identity and stays in
 * place when this policy is changed or removed.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (PutResourcePolicy and DescribeResourcePoliciesRequest)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString)
 */
export class CloudWatchResourcePolicy extends Context.Service<CloudWatchResourcePolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/resourcePolicy/CloudWatchResourcePolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lookup = (key: typeof identity.Type) =>
        Stream.paginate(
          { policyScope: "ACCOUNT" } satisfies DescribeResourcePoliciesRequest,
          (request: DescribeResourcePoliciesRequest) =>
            logs
              .describeResourcePolicies(request)
              .pipe(
                Effect.map(
                  ({ nextToken, resourcePolicies }) =>
                    [
                      resourcePolicies ?? [],
                      Option.map(
                        Option.fromUndefinedOr(nextToken),
                        (nextToken) => ({ ...request, nextToken }),
                      ),
                    ] as const,
                ),
              ),
        ).pipe(
          Stream.filter(({ policyName }) => policyName === key.PolicyName),
          Stream.mapEffect(({ policyDocument }) =>
            decodeDocument(policyDocument).pipe(
              Effect.map((Document): typeof observation.Type => ({
                ...key,
                Document,
              })),
            ),
          ),
          Stream.runHead,
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["PolicyName"]),
        },
        "2 minutes",
      );

      const prepare = Effect.fn("CloudWatchResourcePolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSResourcePolicyRequestSchema,
        );
        const key = yield* decodeIdentity(props);

        const document = yield* Match.value(props.PolicyDocument).pipe(
          Match.when(Match.string, decodeDocument),
          Match.orElse((document) => Effect.succeed(document)),
        );
        const policyDocument = yield* encodeDocument(document);
        const request = {
          policyName: key.PolicyName,
          policyDocument,
        } satisfies PutResourcePolicyRequest;

        return { key, request, document };
      });

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: ({ key, request }) =>
          lookup(key).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new CloudWatchLogsResourcePolicyAlreadyExists(key),
            ),
            Effect.andThen(logs.putResourcePolicy(request)),
            Effect.map(() => key),
          ),
        update: ({ request }, { PolicyName }) =>
          logs.putResourcePolicy({ ...request, policyName: PolicyName }),
        matches: ({ document }, { Document }) =>
          Document !== undefined && equivalentDocument(document, Document),
        destroy: ({ PolicyName }) =>
          logs
            .deleteResourcePolicy({ policyName: PolicyName })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudWatchResourcePolicy,
    CloudWatchResourcePolicy.make,
  );
}
