import { QueueAttributeMap } from "@nomoss/aws-sdk/sqs/schemas";
import {
  Array as Arr,
  Effect,
  Equal,
  Match,
  Option,
  Record,
  Schema,
  Struct,
} from "effect";
import { AWSQueueRequestSchema } from "../../generated/resources/sqs/queue.js";

const declaredAttributes = AWSQueueRequestSchema.mapFields(
  Struct.omit(["QueueName", "Tags"]),
);
const attributeNames = Struct.keys(declaredAttributes.fields);

const policy = Schema.fromJsonString(Schema.JsonObject);
const encodePolicy = Schema.encodeEffect(policy);
const encodeRedrivePolicy = Effect.fn("encodeQueueRedrivePolicy")(
  (value: unknown) =>
    Schema.decodeUnknownEffect(Schema.Union([Schema.JsonObject, policy]))(
      value,
    ).pipe(Effect.flatMap(encodePolicy)),
);
const decodeAttributes = Schema.decodeEffect(QueueAttributeMap);

/**
 * SQS accepts every attribute as text. The redrive policies are JSON objects
 * on the wire and can also be declared as JSON text.
 *
 * @see ../../../../refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (CreateQueueRequest.Attributes)
 */
export const encodeQueueAttributes = Effect.fn("encodeQueueAttributes")(
  (props: typeof AWSQueueRequestSchema.Type) =>
    Schema.decodeEffect(declaredAttributes)(props).pipe(
      Effect.flatMap((attributes) =>
        Effect.forEach(attributeNames, (key) =>
          Option.fromUndefinedOr(attributes[key]).pipe(
            Option.map((value) =>
              Match.value(key).pipe(
                Match.when(
                  Match.is("RedrivePolicy", "RedriveAllowPolicy"),
                  () => encodeRedrivePolicy(value),
                ),
                Match.orElse(() => Effect.succeed(String(value))),
                Effect.map((encoded) => [key, encoded] as const),
              ),
            ),
            Effect.transposeOption,
          ),
        ),
      ),
      Effect.map((entries) => Record.fromEntries(Arr.getSomes(entries))),
      Effect.flatMap(decodeAttributes),
    ),
);

/**
 * SQS leaves omitted attributes unchanged during an update. Restore a default
 * only for settings that the prior declaration owned. An empty policy or key
 * clears that setting on the queue.
 *
 * @see ../../../../refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (SetQueueAttributes)
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-sqs-queue.json (properties)
 * @see ../../../../refs/terraform-provider-aws/internal/service/sqs/attribute_funcs.go (queue attribute deletion)
 */
const defaults: QueueAttributeMap = {
  ContentBasedDeduplication: "false",
  DeduplicationScope: "queue",
  DelaySeconds: "0",
  FifoQueue: "false",
  FifoThroughputLimit: "perQueue",
  KmsDataKeyReusePeriodSeconds: "300",
  KmsMasterKeyId: "",
  MaximumMessageSize: "1048576",
  MessageRetentionPeriod: "345600",
  ReceiveMessageWaitTimeSeconds: "0",
  RedriveAllowPolicy: "",
  RedrivePolicy: "",
  SqsManagedSseEnabled: "true",
  VisibilityTimeout: "30",
} satisfies Record<keyof typeof declaredAttributes.fields, string>;

const normalizePolicy = (attribute: string, raw: string) =>
  Match.value(attribute).pipe(
    Match.when(Match.is("RedrivePolicy", "RedriveAllowPolicy"), () =>
      Schema.decodeOption(policy)(raw).pipe(Option.getOrElse(() => raw)),
    ),
    Match.orElse(() => raw),
  );

export const queueAttributesMatch = (
  expected: QueueAttributeMap,
  actual: QueueAttributeMap,
) =>
  Record.every(expected, (value, key) => {
    const observed = Record.get(actual, key).pipe(
      Option.orElse(() => Record.get(defaults, key)),
    );

    return Option.exists(observed, (reported) =>
      Equal.equals(normalizePolicy(key, value), normalizePolicy(key, reported)),
    );
  });

export const updateQueueAttributes = (
  desired: QueueAttributeMap,
  previous: QueueAttributeMap,
) => {
  const reset = Record.filter(
    defaults,
    (_, key) => Record.has(previous, key) && !Record.has(desired, key),
  );

  const merged = Record.union(reset, desired, (_, value) => value);
  const attributes = Record.remove(merged, "FifoQueue");

  // Selecting one server-side encryption mode disables the other. Sending
  // both settings would make SQS reject the update.
  // See refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (SetQueueAttributes).
  return Match.value(
    Record.has(desired, "KmsMasterKeyId") &&
      !Record.has(desired, "SqsManagedSseEnabled"),
  ).pipe(
    Match.when(true, () => Record.remove(attributes, "SqsManagedSseEnabled")),
    Match.orElse(() => attributes),
  );
};
