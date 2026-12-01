import type { makeEC2Client } from "@nomoss/aws/ec2";
import type {
  Tag as ObservedTag,
  ResourceType,
  TagSpecification,
} from "@nomoss/aws/ec2/schemas";
import { Array as Arr, Effect, type Option, Record, Schema } from "effect";
import { prepareResourceEntries } from "../../../../src/core/resource/resourceEntries.js";

type Ec2Client = Effect.Success<typeof makeEC2Client>;
type Tag = { readonly Key: string; readonly Value: string };
type Tags = Readonly<Record<string, Tag>>;

/**
 * The ec2TagSpecifications helper lets a create request submit tags for the
 * resource type EC2 is assigning an ID to. An empty declaration leaves the
 * optional tag specification absent.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (TagSpecification)
 */
export const ec2TagSpecifications = (
  ResourceType: ResourceType,
  tags: Tags,
): { readonly TagSpecifications?: ReadonlyArray<TagSpecification> } =>
  Arr.match(Record.values(tags), {
    onEmpty: () => ({}),
    onNonEmpty: (Tags) => ({ TagSpecifications: [{ ResourceType, Tags }] }),
  });

/**
 * The ec2ResourceTags helper lets EC2 policies share tag validation and writes.
 * Pass the policy's native read and the tag operations for the same resource
 * ID to reconcileResourceEntries. The reconciler removes only tags the prior
 * declaration owned and reads the resource again to confirm the changes.
 *
 * @see ../../../../src/core/resource/resourceEntries.ts (prepareResourceEntries and reconcileResourceEntries)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateTags and DeleteTags)
 */
export const ec2ResourceTags = (
  ec2: Pick<Ec2Client, "createTags" | "deleteTags">,
  tag: Schema.Codec<Tag, Tag>,
) => {
  const key = ({ Key }: Tag) => Key;
  const equivalent = Schema.toEquivalence(tag);
  const decodeTags = Schema.decodeUnknownEffect(Schema.Array(tag));

  const prepare = Effect.fn("Ec2ResourceTags.prepare")(function* (
    tags: ReadonlyArray<Tag>,
  ) {
    return yield* prepareResourceEntries("Tags", tags, key, equivalent);
  });

  /**
   * The readTags helper validates the tags returned by a native EC2 read.
   * An omitted tag list on an existing resource counts as empty. A missing
   * resource fails the read so the reconciler cannot confirm a change.
   *
   * @see ../../../../refs/effect/packages/effect/src/Effect.ts (flatMap and fromOption)
   */
  const readTags = Effect.flatMap(
    (resource: Option.Option<{ readonly Tags?: ReadonlyArray<ObservedTag> }>) =>
      Effect.fromOption(resource).pipe(
        Effect.flatMap(({ Tags }) => decodeTags(Tags ?? [])),
      ),
  );

  const forResource = (id: string) => ({
    key,
    equivalent,
    write: Effect.fnUntraced(function* (
      changed: ReadonlyArray<Tag>,
      removed: ReadonlyArray<Tag>,
    ) {
      yield* ec2
        .deleteTags({ Resources: [id], Tags: removed })
        .pipe(
          Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(removed))),
        );

      yield* ec2
        .createTags({ Resources: [id], Tags: changed })
        .pipe(
          Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(changed))),
        );
    }),
  });

  return { prepare, readTags, forResource };
};
