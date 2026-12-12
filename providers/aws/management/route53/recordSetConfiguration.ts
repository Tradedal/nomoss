import { ResourceRecordSet } from "@nomoss/aws-sdk/route-53/schemas";
import {
  Array as Arr,
  Data,
  Effect,
  Match,
  Option,
  Order,
  pipe,
  Schema,
  String as Str,
  Struct,
} from "effect";
import type { AWSRecordSetRequestSchema } from "../../generated/resources/route53/recordset.js";
import { absoluteDnsName, bareRoute53Id } from "./changes.js";

const recordSchema = Schema.toType(ResourceRecordSet);
const decodeRecord = Schema.decodeUnknownEffect(recordSchema);
const equivalent = Schema.toEquivalence(recordSchema);
const bareZone = bareRoute53Id("/hostedzone/");
const ttl = Schema.NumberFromString.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
);

export class InvalidRecordSetConfiguration extends Data.TaggedError(
  "InvalidRecordSetConfiguration",
)<{ readonly message: string }> {}

export const recordName = (name: string) =>
  Match.value(absoluteDnsName(name)).pipe(
    Match.when(
      Str.startsWith("\\052."),
      (name) => `*${Str.substring(4)(name)}`,
    ),
    Match.orElse((name) => name),
  );

const normalizeValue = (type: ResourceRecordSet["Type"], value: string) =>
  Match.value(type).pipe(
    Match.whenOr("NS", "CNAME", "PTR", () => absoluteDnsName(value)),
    Match.orElse(() => value),
  );

const normalizeTarget = (
  target: NonNullable<ResourceRecordSet["AliasTarget"]>,
) =>
  Struct.assign(target, {
    DNSName: absoluteDnsName(target.DNSName),
    HostedZoneId: bareZone(target.HostedZoneId),
  });

/**
 * Compare the complete Route 53 record, including routing and health checks.
 * Record value order does not affect DNS answers. Keep text and compound
 * values intact; normalize only values whose entire payload is a DNS name.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ResourceRecordSet)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toEquivalence)
 */
const comparable = (record: ResourceRecordSet) => {
  const target = Option.fromUndefinedOr(record.AliasTarget).pipe(
    Option.map(normalizeTarget),
    Option.match({
      onNone: () => ({}),
      onSome: (AliasTarget) => ({ AliasTarget }),
    }),
  );

  const values = Option.fromUndefinedOr(record.ResourceRecords).pipe(
    Option.map(
      Arr.map(({ Value }) => ({ Value: normalizeValue(record.Type, Value) })),
    ),
    Option.map(
      Arr.sort(
        Order.mapInput(
          Order.String,
          ({ Value }: { readonly Value: string }) => Value,
        ),
      ),
    ),
    Option.match({
      onNone: () => ({}),
      onSome: (ResourceRecords) => ({ ResourceRecords }),
    }),
  );

  const routing = Option.match(
    Option.liftPredicate(record.MultiValueAnswer, (value) => value === true),
    {
      onNone: () => ({}),
      onSome: (MultiValueAnswer) => ({ MultiValueAnswer }),
    },
  );

  return pipe(
    Struct.omit(record, ["AliasTarget", "ResourceRecords", "MultiValueAnswer"]),
    Struct.assign({ Name: recordName(record.Name) }),
    Struct.assign(target),
    Struct.assign(values),
    Struct.assign(routing),
  );
};

export const recordSetsMatch = (
  expected: ResourceRecordSet,
  actual: ResourceRecordSet,
) => equivalent(comparable(expected), comparable(actual));

/**
 * Alias records use the target's TTL. Ordinary records carry their own TTL
 * and one or more values. Both forms use the provider's record schema to
 * validate record types and routing fields before a change is sent.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ResourceRecordSet)
 */
export const prepareRecordSet = Effect.fn("Route53.prepareRecordSet")(
  function* (props: typeof AWSRecordSetRequestSchema.Type) {
    const {
      AliasTarget,
      Comment,
      HostedZoneId,
      HostedZoneName,
      Name,
      ResourceRecords,
      TTL,
    } = props;

    yield* Effect.fail(
      new InvalidRecordSetConfiguration({
        message: "Specify exactly one of HostedZoneId and HostedZoneName.",
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          (HostedZoneId === undefined) === (HostedZoneName === undefined),
        ),
      ),
    );

    yield* Effect.fail(
      new InvalidRecordSetConfiguration({
        message:
          "An alias record uses AliasTarget in place of TTL and ResourceRecords.",
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          AliasTarget !== undefined &&
            (TTL !== undefined || ResourceRecords !== undefined),
        ),
      ),
    );

    const aliasRecord = Option.fromUndefinedOr(AliasTarget).pipe(
      Option.map((alias) => {
        const EvaluateTargetHealth = Option.fromUndefinedOr(
          alias.EvaluateTargetHealth,
        ).pipe(Option.getOrElse(() => false));

        const AliasTarget = normalizeTarget(
          Struct.assign(alias, { EvaluateTargetHealth }),
        );

        return { AliasTarget };
      }),
    );

    const content = yield* Option.match(aliasRecord, {
      onSome: Effect.succeed,
      onNone: () =>
        Effect.all({
          TTL: Schema.decodeUnknownEffect(ttl)(TTL),
          ResourceRecords: Schema.decodeUnknownEffect(
            Schema.NonEmptyArray(Schema.NonEmptyString),
          )(ResourceRecords).pipe(Effect.map(Arr.map((Value) => ({ Value })))),
        }),
    });

    const name = yield* Schema.decodeEffect(Schema.NonEmptyString)(Name);
    const routing = Struct.omit(props, [
      "AliasTarget",
      "Comment",
      "HostedZoneId",
      "HostedZoneName",
      "ResourceRecords",
      "TTL",
    ]);

    const desired = yield* decodeRecord(
      Struct.assign(
        routing,
        Struct.assign(content, { Name: recordName(name) }),
      ),
    );

    return { Host: { HostedZoneName, HostedZoneId }, desired, Comment };
  },
);
