import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import * as Api from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { AwsAccountId, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSAccountPolicyRequestSchema } from "../../generated/resources/logs/accountpolicy.js";
import { resourceRequest } from "../resourceRequest.js";

const identity = Schema.Struct({
  AccountId: AwsAccountId,
  PolicyName: AWSAccountPolicyRequestSchema.fields.PolicyName.pipe(
    Schema.brand("AwsLogsAccountPolicyName"),
  ),
  PolicyType: AWSAccountPolicyRequestSchema.fields.PolicyType,
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    policy: Schema.optionalKey(Api.AccountPolicy),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const requestSchema = resourceRequest(Api.PutAccountPolicyRequest);
const json = Schema.fromJsonString(Schema.Json);
const sameDocument = Schema.toEquivalence(json);

class AccountPolicyAlreadyExists extends Data.TaggedError(
  "AccountPolicyAlreadyExists",
)<typeof identity.Type> {}

/**
 * The AccountPolicy service checks the deployment account and the policy
 * type before a write. PutAccountPolicy can overwrite a policy with the same
 * name, so creation requires the name to be free.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (DescribeAccountPolicies, PutAccountPolicy and DeleteAccountPolicy)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (flatMap and runHead)
 */
export class AccountPolicy extends Context.Service<AccountPolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/accountPolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const environment = yield* AwsEnvironment;

      const lookup = ({ PolicyName, PolicyType }: typeof identity.Type) =>
        logs
          .describeAccountPoliciesPages({
            policyName: PolicyName,
            policyType: PolicyType,
          })
          .pipe(
            Stream.flatMap(({ accountPolicies }) =>
              Stream.fromIterable(accountPolicies ?? []),
            ),
            Stream.filter(
              (policy) =>
                policy.policyName === PolicyName &&
                policy.policyType === PolicyType,
            ),
            Stream.mapEffect((policy) =>
              decode({
                AccountId: policy.accountId,
                PolicyName,
                PolicyType,
                policy,
              }),
            ),
            Stream.runHead,
            Effect.catchIf(missing, () => Effect.succeedNone),
          );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ AccountId }) =>
              new ResourceIdentityMismatch({
                property: "AccountId",
                expected: AccountId,
                actual: null,
              }),
          },
          projectOutputs: Struct.pick([
            "AccountId",
            "PolicyName",
            "PolicyType",
          ]),
        },
        "2 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSAccountPolicyRequestSchema,
        );

        const document = yield* Schema.decodeEffect(json)(props.PolicyDocument);
        const request = yield* Schema.decodeEffect(requestSchema)({
          ...props,
          Scope: props.Scope ?? "ALL",
        });

        const { account } = yield* environment.resolve();
        const key = yield* Schema.decodeEffect(identity)({
          ...props,
          AccountId: account,
        });

        return { key, request, document };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ key, request }) =>
          lookup(key).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new AccountPolicyAlreadyExists(key),
            ),
            Effect.andThen(logs.putAccountPolicy(request)),
            Effect.map(() => key),
          ),
        update: ({ request }) => logs.putAccountPolicy(request),
        matches: ({ request, document }, { policy }) =>
          policy?.scope === request.scope &&
          policy?.selectionCriteria === request.selectionCriteria &&
          Option.exists(
            Schema.decodeOption(json)(policy?.policyDocument ?? ""),
            (actual) => sameDocument(document, actual),
          ),
        destroy: ({ PolicyName, PolicyType }) =>
          logs
            .deleteAccountPolicy({
              policyName: PolicyName,
              policyType: PolicyType,
            })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(AccountPolicy, AccountPolicy.make);
}
