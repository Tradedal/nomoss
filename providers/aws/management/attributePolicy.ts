import {
  Array as Arr,
  Boolean as Bool,
  Data,
  Effect,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import type { ResourceCommandFailure } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { policyDocument, policyEqual } from "./iam/policyDocument.js";
import { makeAwsResourceName } from "./resourceName.js";

const identity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("AwsAttributePolicyId")),
  TopicArn: Schema.optionalKey(Schema.NonEmptyString),
  original: Schema.Record(Schema.String, Schema.String),
});
const observation = identity.mapFields(
  Struct.assign({
    actual: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  }),
);
const decodeDocument = Schema.decodeUnknownEffect(
  Schema.Union([Schema.JsonObject, policyDocument]),
);
const parse = Schema.decodeOption(policyDocument);
const same = (left: string, right: string) =>
  left === right ||
  Option.exists(parse(left), (a) =>
    Option.exists(parse(right), (b) => policyEqual(a, b)),
  );

class PolicyConflict extends Data.TaggedError("PolicyConflict")<{
  readonly target: string;
}> {
  override get message() {
    return `The policy on ${this.target} changed outside this stack.`;
  }
}

/**
 * SQS and SNS store one policy per target. Nomoss saves the previous
 * attribute before the first write so removing a topic restores its
 * original permissions. An external edit blocks subsequent writes.
 *
 * @see ../../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (SetTopicAttributes)
 * @see ../../../refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (SetQueueAttributes)
 */
export const attributePolicy = Effect.fn("attributePolicy")(function* <
  Props extends { readonly PolicyDocument: Schema.Json },
>(binding: {
  readonly declaration: Schema.Schema<Props>;
  readonly targets: (props: Props) => ReadonlyArray<string>;
  readonly canAttach: (current: string) => boolean;
  readonly read: (
    target: string,
  ) => Effect.Effect<string, ResourceCommandFailure>;
  readonly write: (
    target: string,
    value: string,
  ) => Effect.Effect<unknown, ResourceCommandFailure>;
  readonly missing: (failure: unknown) => boolean;
}) {
  const model = yield* ResourceModel;
  const resources = yield* ResourceLifecycle;
  const stabilization = yield* ResourceStabilization;
  const name = yield* makeAwsResourceName;

  const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
    const props = yield* model.decodeProps(node, binding.declaration);
    const targets = yield* Schema.decodeUnknownEffect(
      Schema.NonEmptyArray(Schema.NonEmptyString),
    )(Arr.dedupe(binding.targets(props)));
    const document = yield* decodeDocument(props.PolicyDocument);
    const value = yield* Schema.encodeEffect(policyDocument)(document);

    return { targets, value };
  });

  const read = (target: string) =>
    binding.read(target).pipe(
      Effect.asSome,
      Effect.catchIf(binding.missing, () =>
        Effect.succeed(Option.none<string>()),
      ),
    );

  const lookup = Effect.fnUntraced(function* (saved: typeof identity.Type) {
    const values = yield* Effect.forEach(
      Record.keys(saved.original),
      (target) =>
        read(target).pipe(
          Effect.map(Option.map((value) => [target, value] as const)),
        ),
    );
    const actual = Record.fromEntries(Arr.getSomes(values));

    return Option.some<typeof observation.Type>({ ...saved, actual });
  });

  const lifecycle = resources.forResource(
    {
      identity,
      lookup,
      projectOutputs: (seen) => Struct.omit(seen, ["actual"]),
    },
    "2 minutes",
  );

  const snapshot = Effect.fnUntraced(function* (targets: readonly string[]) {
    const entries = yield* Effect.forEach(
      targets,
      Effect.fnUntraced(function* (target) {
        const original = yield* binding.read(target);

        yield* Effect.fail(new PolicyConflict({ target })).pipe(
          Effect.when(Effect.succeed(!binding.canAttach(original))),
        );

        return [target, original] as const;
      }),
    );

    return Record.fromEntries(entries);
  });

  const reconcile = Effect.fnUntraced(function* (
    saved: typeof identity.Type,
    targets: readonly string[],
    owned: readonly string[],
    value: string,
  ) {
    const changes = yield* Effect.forEach(
      Record.keys(saved.original),
      Effect.fnUntraced(function* (target) {
        const actual = yield* read(target);
        const keep = Arr.contains(targets, target);
        const original = saved.original[target];
        const expected = Bool.match(keep, {
          onTrue: () => value,
          onFalse: () => original,
        });
        const current = yield* Effect.fromOption(
          Option.orElse(actual, () =>
            Option.liftPredicate(original, () => !keep),
          ),
        );

        yield* Effect.fail(new PolicyConflict({ target })).pipe(
          Effect.when(
            Effect.succeed(
              !same(current, expected) &&
                !same(current, original) &&
                !Arr.some(owned, (old) => same(current, old)),
            ),
          ),
        );

        return Option.liftPredicate(
          { target, expected, keep },
          () => !same(current, expected),
        );
      }),
    );

    yield* Effect.forEach(
      Arr.getSomes(changes),
      ({ target, expected, keep }) =>
        binding.write(target, expected).pipe(
          Effect.andThen(
            read(target).pipe(
              stabilization.waitFor(
                (result: Option.Option<string>) =>
                  Option.match(result, {
                    onNone: () => !keep,
                    onSome: (current) => same(current, expected),
                  }),
                "2 minutes",
              ),
            ),
          ),
        ),
      { discard: true },
    );
  });

  const confirmed =
    (targets: readonly string[], value: string) =>
    ({ actual }: typeof observation.Type) =>
      actual !== undefined &&
      Arr.every(
        targets,
        (target) => Record.has(actual, target) && same(actual[target], value),
      );

  const create = Effect.fn("attributePolicy.create")(function* ({
    node,
  }: {
    readonly node: ResourceNode;
  }) {
    const { targets, value } = yield* prepare(node);
    const { observed, afterConfiguration } = yield* lifecycle.create(
      node,
      Effect.gen(function* () {
        const original = yield* snapshot(targets);

        const Id = yield* name(node);

        return yield* Schema.decodeEffect(identity)(
          Bool.match(node.schema.resource === "topicinlinepolicy", {
            onTrue: () => ({ Id, original, TopicArn: targets[0] }),
            onFalse: () => ({ Id, original }),
          }),
        );
      }),
      { checkpoint: identity },
    );

    yield* reconcile(observed.outputs, targets, [], value);

    const matches = confirmed(targets, value);

    return yield* afterConfiguration.pipe(
      Stream.filter(({ outputs }) => matches(outputs)),
      lifecycle.confirmCreated,
    );
  });

  const update = Effect.fn("attributePolicy.update")(function* ({
    node,
    current,
  }: ResourceUpdate) {
    const previous = yield* prepare(current);
    const { targets, value } = yield* prepare(node);

    const saved = yield* model.decodeOutputs(current, identity);
    const added = yield* snapshot(Arr.difference(targets, previous.targets));
    const original = { ...saved.original, ...added };

    yield* reconcile({ ...saved, original }, targets, [previous.value], value);

    const observations = yield* lifecycle.observeUpdate(node, {
      ...saved,
      original: Record.filter(original, (_, target) =>
        Arr.contains(targets, target),
      ),
    });

    const matches = confirmed(targets, value);

    return yield* observations.pipe(
      Stream.filter(({ outputs }) => matches(outputs)),
      lifecycle.confirmUpdate,
    );
  });

  const destroy = lifecycle.remove(
    Effect.fnUntraced(function* ({ identity: saved, node, pendingUpdate }) {
      const previous = yield* prepare(node);
      const pending = yield* Option.fromUndefinedOr(pendingUpdate).pipe(
        Option.map(prepare),
        Effect.transposeOption,
      );

      yield* reconcile(
        saved,
        [],
        [previous.value, ...Arr.map(Option.toArray(pending), (p) => p.value)],
        "",
      );
    }),
    (saved) =>
      saved.actual !== undefined &&
      Record.every(saved.actual, (value, target) =>
        same(value, saved.original[target]),
      ),
  );

  return {
    execute: Effect.fn("ResourceLifecycle.execute")(
      ResourceLifecycle.commandAction,
      Effect.flatMap(
        ResourceLifecycle.commands({
          Create: create,
          Read: lifecycle.observe,
          Update: update,
          Destroy: destroy,
        }),
      ),
    ),
  };
});
