import {
  AWSRepository,
  type AWSRepositoryProps,
} from "@nomoss/aws-provider/resources/ecr/repository";
import {
  AWSHostedZone,
  type AWSHostedZoneProps,
} from "@nomoss/aws-provider/resources/route53/hostedzone";
import { AWSTopic } from "@nomoss/aws-provider/resources/sns/topic";
import {
  AWSQueue,
  type AWSQueueProps,
} from "@nomoss/aws-provider/resources/sqs/queue";
import { makeDescribeRepositories } from "@nomoss/aws-sdk/ecr";
import { OperationId } from "@nomoss/aws-sdk/route-53-domains/schemas";
import { makeGetTopicAttributes } from "@nomoss/aws-sdk/sns";
import { makeGetQueueAttributes, makeGetQueueUrl } from "@nomoss/aws-sdk/sqs";
import { AwsArn, AwsArnFromString } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Data,
  Effect,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import { ResourceStackOperations } from "nomoss/core";
import { AwsEnvironment } from "../awsEnvironment.js";
import { repositoryOutputs } from "./ecr/repositoryIdentity.js";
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
          message: `Expected a ${service} ARN in the active account, region and partition: ${arn}`,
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
export const adoptTopic = Effect.fn("adoptTopic")(function* (input: Selection) {
  const { arn } = input;
  const stacks = yield* ResourceStackOperations;
  const { verify } = yield* target("sns", arn);
  const get = yield* makeGetTopicAttributes();

  const topic = yield* AWSTopic(
    Struct.assign(Struct.pick(input, ["logicalId", "retainOnDelete"]), {
      props: {},
    }),
  );

  yield* stacks.requireAdoption(
    topic.key,
    { TopicArn: arn },
    verify.pipe(
      Effect.andThen(() => get({ TopicArn: arn })),
      Effect.flatMap(({ Attributes }) =>
        Schema.decodeUnknownEffect(Schema.Struct({ TopicArn: AwsArn }))(
          Attributes,
        ),
      ),
    ),
  );

  return topic;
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
