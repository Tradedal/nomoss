import { makeElasticLoadBalancingV2Client } from "@nomoss/aws-sdk/elastic-load-balancing-v2";
import { Tag } from "@nomoss/aws-sdk/elastic-load-balancing-v2/schemas";
import { Data, Effect, Match, Option, Record, Schema, Stream } from "effect";
import { AwsResourceEntries } from "../resourceEntries.js";
import { AwsResourceTags } from "../resourceTags.js";

export const tagList = Schema.Array(Tag);

export const tagObservation = Schema.Struct({
  Tags: tagList.pipe(Schema.withDecodingDefaultKey(Effect.succeed([]))),
});

/** @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (AddTags and RemoveTags) */
export const makeElbTags = Effect.fnUntraced(function* () {
  const sdk = yield* makeElasticLoadBalancingV2Client;
  const service = yield* AwsResourceTags;

  const tags = service.forResource({
    declared: tagList,
    observed: tagList,
    key: ({ Key }) => Key,
    equivalent: ({ Value: expected = "" }, { Value: actual = "" }) =>
      expected === actual,
  });

  const read = (arn: string) =>
    sdk.describeTags({ ResourceArns: [arn] }).pipe(
      Effect.flatMap(({ TagDescriptions }) =>
        Effect.fromNullishOr(
          TagDescriptions?.find(({ ResourceArn }) => ResourceArn === arn),
        ),
      ),
      Effect.flatMap(Schema.decodeUnknownEffect(tagObservation)),
      Effect.map(({ Tags }) => Tags),
    );

  const prepare = Effect.fnUntraced(function* (
    desired: typeof tagObservation.Encoded,
    previous: Option.Option<typeof tagObservation.Encoded>,
  ) {
    const owned = yield* tags.prepare(desired.Tags ?? []);

    const prior = yield* tags.prepare(
      Option.getOrUndefined(previous)?.Tags ?? [],
    );

    const comparison = tags.reconcile(owned, prior);

    const apply = (arn: string, live: ReadonlyArray<Tag>) => {
      const ResourceArns = [arn];
      const writes = comparison.planWrites.incremental(Effect.succeed(live));

      return Stream.runForEach(writes, (change) =>
        Match.value(change).pipe(
          Match.tagsExhaustive({
            RemoveTags: ({ tags }) =>
              sdk.removeTags({
                ResourceArns,
                TagKeys: tags.map(({ Key }) => Key),
              }),
            UpsertTags: ({ tags }) => sdk.addTags({ ResourceArns, Tags: tags }),
          }),
        ),
      );
    };

    const Tags = Record.values(owned);

    const request = Match.value(Tags.length).pipe(
      Match.when(0, () => ({})),
      Match.orElse(() => ({ Tags })),
    );

    return { request, apply, matches: comparison.matches };
  });

  return { read, prepare };
});

export class ElbSettingRequiresValue extends Data.TaggedError(
  "ElbSettingRequiresValue",
)<{
  readonly property: string;
}> {
  override get message() {
    return `AWS retains ${this.property} when omitted. Supply the replacement value explicitly.`;
  }
}

export const requiredAttribute = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
});

/** @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (ModifyListenerAttributes and ModifyTargetGroupAttributes) */
export const makeElbAttributes = Effect.fnUntraced(function* () {
  const entries = yield* AwsResourceEntries;

  const attributes = entries.forEntries(
    "Attributes",
    ({ Key }: typeof requiredAttribute.Type) => Key,
    Schema.toEquivalence(requiredAttribute),
  );

  const prepare = Effect.fnUntraced(function* (
    desired: unknown,
    previous: unknown,
  ) {
    const parse = Schema.decodeUnknownEffect(Schema.Array(requiredAttribute));

    const owned = yield* parse(desired ?? []).pipe(
      Effect.flatMap(attributes.prepare),
    );

    const prior = yield* parse(previous ?? []).pipe(
      Effect.flatMap(attributes.prepare),
    );

    const comparison = attributes.compare(owned, prior);

    yield* Effect.forEach(comparison.withdrawn, ({ Key }) =>
      Effect.fail(new ElbSettingRequiresValue({ property: Key })),
    );

    return comparison;
  });

  return { prepare };
});

const sameJson = Schema.toEquivalence(Schema.Json);
const isArray = Schema.is(Schema.Array(Schema.Json));
const isObject = Schema.is(Schema.JsonObject);

/**
 * ELB adds defaults to nested action settings and omits OIDC secrets from
 * reads. Confirm every observable field supplied by the declaration.
 *
 * @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (Action and AuthenticateOidcActionConfig)
 */
export function matchesDeclared(
  expected: Schema.Json,
  observed: Schema.Json | undefined,
): boolean {
  return Match.value(expected).pipe(
    Match.when(
      isArray,
      (expected) =>
        isArray(observed) &&
        expected.length === observed.length &&
        expected.every((item, index) => matchesDeclared(item, observed[index])),
    ),
    Match.when(
      isObject,
      (expected) =>
        isObject(observed) &&
        Record.toEntries(expected).every(
          ([key, value]) =>
            key === "ClientSecret" ||
            key === "UseExistingClientSecret" ||
            matchesDeclared(value, observed[key]),
        ),
    ),
    Match.orElse(
      (expected) => observed !== undefined && sameJson(expected, observed),
    ),
  );
}
