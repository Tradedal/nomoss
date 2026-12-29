import {
  AWSBudget,
  type AWSBudgetProps,
} from "@nomoss/aws-provider/resources/budgets/budget";
import {
  AWSRepository,
  type AWSRepositoryProps,
} from "@nomoss/aws-provider/resources/ecr/repository";
import {
  AWSHostedZone,
  type AWSHostedZoneProps,
} from "@nomoss/aws-provider/resources/route53/hostedzone";
import {
  AWSSubscription,
  type AWSSubscriptionProps,
  AWSSubscriptionRequestSchema,
} from "@nomoss/aws-provider/resources/sns/subscription";
import {
  AWSTopic,
  type AWSTopicProps,
  AWSTopicRequestSchema,
} from "@nomoss/aws-provider/resources/sns/topic";
import {
  AWSTopicInlinePolicy,
  type AWSTopicInlinePolicyProps,
  AWSTopicInlinePolicyRequestSchema,
} from "@nomoss/aws-provider/resources/sns/topicinlinepolicy";
import {
  AWSQueue,
  type AWSQueueProps,
} from "@nomoss/aws-provider/resources/sqs/queue";
import { BudgetName } from "@nomoss/aws-sdk/budgets/schemas";
import { makeDescribeRepositories } from "@nomoss/aws-sdk/ecr";
import { OperationId } from "@nomoss/aws-sdk/route-53-domains/schemas";
import {
  makeGetSubscriptionAttributes,
  makeGetTopicAttributes,
} from "@nomoss/aws-sdk/sns";
import { makeGetQueueAttributes, makeGetQueueUrl } from "@nomoss/aws-sdk/sqs";
import { AwsArn, AwsArnFromString } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Data,
  Effect,
  Match,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import { ResourceStackOperations } from "nomoss/core";
import { ResourceCommand } from "nomoss/core/resource/lifecycle";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceCommandPolicy } from "nomoss/core/resource/resourceCommandPolicy";
import { AwsEnvironment } from "../awsEnvironment.js";
import { repositoryOutputs } from "./ecr/repositoryIdentity.js";
import { policyDocument, policyEqual } from "./iam/policyDocument.js";
import { domainSelection } from "./route53/domains.js";

const registrarZoneSelection = domainSelection.pipe(
  Schema.fieldsAssign({
    hostedZoneId: Schema.NonEmptyString,
    operationId: Schema.optionalKey(OperationId),
  }),
);

class AdoptionTargetMismatch extends Data.TaggedError(
  "AdoptionTargetMismatch",
)<{
  readonly message: string;
}> {}

type Selection = {
  readonly logicalId: string;
  readonly arn: string;
  readonly retainOnDelete?: boolean;
};

/**
 * The target helper parses the ARN during declaration and defers the account
 * check until apply or reconciliation. A stack can prepare a plan offline.
 *
 * @see ../awsEnvironment.ts (resolve)
 * @see ../../../refs/effect/packages/effect/src/Effect.ts (filterOrFail)
 */
const target = Effect.fnUntraced(function* (service: string, selected: string) {
  const environment = yield* AwsEnvironment;
  const arn = yield* Schema.decodeUnknownEffect(AwsArn)(selected);
  const address = yield* Schema.decodeEffect(AwsArnFromString)(arn);

  const verify = environment.resolve().pipe(
    Effect.filterOrFail(
      (active) =>
        address.service === service &&
        address.account === active.account &&
        address.region === active.region &&
        address.partition === active.partition,
      () =>
        new AdoptionTargetMismatch({
          message: `Expected a ${service} ARN in the active account, region and partition.`,
        }),
    ),
  );

  return { address, verify };
});

/**
 * The adoptTopic function claims an existing SNS topic by ARN. The returned
 * entity exposes the topic ARN once SNS confirms it.
 *
 * @see ../../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (GetTopicAttributes)
 */
export const adoptTopic = Effect.fn("adoptTopic")(function* (
  input: Selection & {
    readonly props?: Pick<AWSTopicProps, "TopicName" | "DisplayName">;
  },
) {
  const { arn } = input;
  const stacks = yield* ResourceStackOperations;
  const model = yield* ResourceModel;
  const { verify, address } = yield* target("sns", arn);
  const get = yield* makeGetTopicAttributes();

  const topic = yield* AWSTopic(
    Struct.assign(Struct.pick(input, ["logicalId", "retainOnDelete"]), {
      props: input.props ?? {},
    }),
  );

  yield* stacks.requireAdoption(
    topic.key,
    { TopicArn: arn },
    Effect.fnUntraced(function* (node: ResourceNode) {
      yield* verify;

      const props = yield* model.decodeProps(node, AWSTopicRequestSchema);
      const { Attributes } = yield* get({ TopicArn: arn });

      yield* Effect.fail(
        new AdoptionTargetMismatch({
          message: `The selected SNS topic differs from ${node.key.logicalId}.`,
        }),
      ).pipe(
        Effect.when(
          Effect.succeed(
            (props.TopicName !== undefined &&
              props.TopicName !== address.resource) ||
              (props.DisplayName !== undefined &&
                props.DisplayName !== Attributes?.DisplayName),
          ),
        ),
      );

      return yield* Schema.decodeUnknownEffect(
        Schema.Struct({ TopicArn: AwsArn }),
      )(Attributes);
    }),
  );

  return topic;
});

/**
 * Claim a confirmed subscription only when SNS reports the declared topic,
 * protocol and destination. Reusing the ARN preserves the recipient's consent.
 *
 * @see ../../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (GetSubscriptionAttributes)
 */
export const adoptSubscription = Effect.fn("adoptSubscription")(function* (
  input: Selection & {
    readonly props: Pick<
      AWSSubscriptionProps,
      "TopicArn" | "Protocol" | "Endpoint"
    >;
  },
) {
  const stacks = yield* ResourceStackOperations;
  const model = yield* ResourceModel;
  const { verify } = yield* target("sns", input.arn);
  const get = yield* makeGetSubscriptionAttributes();

  const subscription = yield* AWSSubscription(Struct.omit(input, ["arn"]));

  yield* stacks.requireAdoption(
    subscription.key,
    { Arn: input.arn },
    Effect.fnUntraced(function* (node: ResourceNode) {
      yield* verify;

      const props = yield* model.decodeProps(
        node,
        AWSSubscriptionRequestSchema,
      );
      const { Attributes } = yield* get({ SubscriptionArn: input.arn });

      const confirmed = yield* Schema.decodeUnknownEffect(
        Schema.Struct({
          SubscriptionArn: AwsArn,
          PendingConfirmation: Schema.Literal("false"),
          TopicArn: Schema.Literal(props.TopicArn),
          Protocol: Schema.Literal(props.Protocol),
          Endpoint: Schema.NonEmptyString,
        }),
      )(Attributes);

      yield* Effect.fail(
        new AdoptionTargetMismatch({
          message: `The confirmed recipient differs from ${node.key.logicalId}.`,
        }),
      ).pipe(
        Effect.when(Effect.succeed(confirmed.Endpoint !== props.Endpoint)),
      );

      return { Arn: confirmed.SubscriptionArn };
    }),
  );

  return subscription;
});

/**
 * The topic already has a policy, so the first claim records its permissions
 * for restoration. Later reads compare the live policy with the saved
 * declaration and keep that original document.
 *
 * @see ../../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (GetTopicAttributes)
 * @see ./attributePolicy.ts (attributePolicy)
 */
export const adoptTopicInlinePolicy = Effect.fn("adoptTopicInlinePolicy")(
  function* (input: Selection & { readonly props: AWSTopicInlinePolicyProps }) {
    const stacks = yield* ResourceStackOperations;
    const model = yield* ResourceModel;
    const { verify } = yield* target("sns", input.arn);
    const get = yield* makeGetTopicAttributes();

    const policy = yield* AWSTopicInlinePolicy(Struct.omit(input, ["arn"]));

    yield* stacks.requireAdoption(
      policy.key,
      { TopicArn: input.arn },
      Effect.fnUntraced(function* (node: ResourceNode) {
        yield* verify;

        const props = yield* model.decodeProps(
          node,
          AWSTopicInlinePolicyRequestSchema,
        );
        const { Attributes } = yield* get({ TopicArn: input.arn });
        const value = yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
          Attributes?.Policy,
        );
        const live = yield* Schema.decodeEffect(policyDocument)(value);

        yield* Effect.fail(
          new AdoptionTargetMismatch({
            message: `The SNS policy differs from ${node.key.logicalId}.`,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              props.TopicArn !== input.arn ||
                !policyEqual(live, props.PolicyDocument),
            ),
          ),
        );

        const saved = yield* model.decodeOutputs(
          node,
          Schema.Struct({
            original: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.String),
            ),
          }),
        );

        return {
          TopicArn: input.arn,
          Id: input.arn,
          original: saved.original ?? { [input.arn]: value },
        };
      }),
    );

    return policy;
  },
);

/**
 * The budget name identifies a budget within the selected AWS account.
 * Its normal read policy checks the limit and every notification before
 * the stack can record an existing budget.
 *
 * @see ../../../refs/aws-api-models/models/budgets/service/2016-10-20/budgets-2016-10-20.json (DescribeBudget)
 * @see ../../../docs/development/effect-native-development.md (Add adoption support)
 */
export const adoptBudget = Effect.fn("adoptBudget")(function* (input: {
  readonly logicalId: string;
  readonly retainOnDelete?: boolean;
  readonly props: AWSBudgetProps;
}) {
  const stacks = yield* ResourceStackOperations;
  const policy = yield* ResourceCommandPolicy;
  const Id = yield* Schema.decodeUnknownEffect(BudgetName)(
    input.props.Budget.BudgetName,
  );

  const budget = yield* AWSBudget(input);

  yield* stacks.requireAdoption(budget.key, { Id }, (node) =>
    policy.execute(ResourceCommand.Read({ node })).pipe(
      Effect.flatMap((result) =>
        Match.value(result).pipe(
          Match.when(
            { _tag: "Observed", observation: { _tag: "Present" } },
            ({ observation }) =>
              Schema.decodeUnknownEffect(Schema.JsonObject)(
                observation.node.outputs,
              ),
          ),
          Match.orElse(() =>
            Effect.fail(
              new AdoptionTargetMismatch({
                message: `AWS did not confirm the budget for ${node.key.logicalId}.`,
              }),
            ),
          ),
        ),
      ),
    ),
  );

  return budget;
});

/**
 * The adoptRepository function supplies the URI of an existing ECR repository
 * to another resource. The ARN includes the registry and the complete
 * repository name, including any namespace.
 *
 * @see ../../../refs/aws-api-models/models/ecr/service/2015-09-21/ecr-2015-09-21.json (DescribeRepositories)
 */
export const adoptRepository = Effect.fn("adoptRepository")(function* (
  input: Selection & { readonly props?: AWSRepositoryProps },
) {
  const { arn } = input;
  const stacks = yield* ResourceStackOperations;
  const { verify, address } = yield* target("ecr", arn);
  const [, RepositoryName] = yield* Schema.decodeUnknownEffect(
    Schema.TemplateLiteralParser(["repository/", Schema.NonEmptyString]),
  )(address.resource);
  const describe = yield* makeDescribeRepositories();

  const repository = yield* AWSRepository(
    Struct.assign(Struct.pick(input, ["logicalId", "retainOnDelete"]), {
      props: input.props ?? {},
    }),
  );

  yield* stacks.requireAdoption(
    repository.key,
    { RepositoryName, Arn: arn },
    verify.pipe(
      Effect.andThen(({ account }) =>
        describe({ registryId: account, repositoryNames: [RepositoryName] }),
      ),
      Effect.flatMap(({ repositories }) =>
        Effect.fromOption(Arr.head(repositories ?? [])),
      ),
      Effect.flatMap(repositoryOutputs),
    ),
  );

  return repository;
});

/**
 * The adoptQueue function resolves a queue URL from its ARN. SQS must return
 * the same ARN for the resolved URL before dependents can use it.
 *
 * @see ../../../refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (GetQueueUrl and GetQueueAttributes)
 */
export const adoptQueue = Effect.fn("adoptQueue")(function* (
  input: Selection & { readonly props?: AWSQueueProps },
) {
  const { arn } = input;
  const stacks = yield* ResourceStackOperations;
  const { verify, address } = yield* target("sqs", arn);
  const lookup = yield* makeGetQueueUrl();
  const attributes = yield* makeGetQueueAttributes();

  const queue = yield* AWSQueue(
    Struct.assign(Struct.pick(input, ["logicalId", "retainOnDelete"]), {
      props: input.props ?? {},
    }),
  );

  yield* stacks.requireAdoption(
    queue.key,
    { Arn: arn },
    Effect.gen(function* () {
      const { account } = yield* verify;
      const result = yield* lookup({
        QueueOwnerAWSAccountId: account,
        QueueName: address.resource,
      });
      const QueueUrl = yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
        result.QueueUrl,
      );
      const { Attributes } = yield* attributes({
        QueueUrl,
        AttributeNames: ["QueueArn"],
      });
      const Arn = yield* Schema.decodeUnknownEffect(AwsArn)(
        Attributes?.QueueArn,
      );

      return { QueueUrl, Arn };
    }),
  );

  return queue;
});

/**
 * Declare the retained public zone selected for a registered domain. Plan
 * preparation uses the saved zone ID. Apply verifies that the registrar
 * still delegates to that zone before the existing adoption policy claims
 * it. Supply the registration operation ID to verify a recent purchase.
 *
 * @see ../../../docs/design/resource-operations.md (Adopt a public hosted zone)
 * @see ../../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (GetOperationDetail and GetDomainDetail)
 */
export const adoptRegisteredDomainHostedZone = Effect.fn(
  "adoptRegisteredDomainHostedZone",
)(function* (
  input: typeof registrarZoneSelection.Encoded & {
    readonly logicalId: string;
    readonly props?: Omit<AWSHostedZoneProps, "Name">;
  },
) {
  const stacks = yield* ResourceStackOperations;
  const { account, domainName, hostedZoneId, operationId } =
    yield* Schema.decodeEffect(registrarZoneSelection)(input);
  const zone = yield* AWSHostedZone({
    logicalId: input.logicalId,
    props: { ...input.props, Name: domainName },
    retainOnDelete: true,
  });

  const identity = Record.filter(
    {
      account,
      domainName,
      hostedZoneId,
      registrationOperationId: operationId,
    },
    Predicate.isNotUndefined,
  );
  yield* stacks.requireAdoption(zone.key, identity);

  return zone;
});

export { adoptOrganizationsResource } from "./organizations/adoption.js";
export { adoptAccountAssignment, adoptPermissionSet } from "./sso/adoption.js";
