import type { makeEC2Client } from "@nomoss/aws/ec2";
import type { ResourceType, TagSpecification } from "@nomoss/aws/ec2/schemas";
import { Array as Arr, Effect, Record, Schema } from "effect";
import {
  prepareResourceEntries,
  reconcileResourceEntries,
} from "../../../../src/core/resource/resourceEntries.js";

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
 * EC2 tag keys are unique within a resource. The caller supplies its
 * Registry tag schema and a read for that resource. Reconciliation removes
 * only keys the previous declaration owned and confirms the resulting tags
 * through the same read.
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

  const prepare = Effect.fn("Ec2ResourceTags.prepare")(function* (
    tags: ReadonlyArray<Tag>,
  ) {
    return yield* prepareResourceEntries("Tags", tags, key, equivalent);
  });

  const reconcile = <E, R>(
    id: string,
    read: Effect.Effect<unknown, E, R>,
    desired: Tags,
    previous: Tags = {},
  ) =>
    reconcileResourceEntries(desired, previous, {
      key,
      equivalent,
      read: read.pipe(
        Effect.flatMap(Schema.decodeUnknownEffect(Schema.Array(tag))),
      ),
      write: Effect.fnUntraced(function* (changed, removed) {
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

  return { prepare, reconcile };
};
