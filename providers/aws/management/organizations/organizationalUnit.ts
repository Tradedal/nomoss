import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { Tag } from "@nomoss/aws-sdk/organizations/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Data, Effect, Layer, Option, Schema, Struct } from "effect";
import { ResourceModel, resourceGeneration } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSOrganizationalUnitOutputsSchema,
  AWSOrganizationalUnitRequestSchema,
} from "../../generated/resources/organizations/organizationalunit.js";
import { OrganizationHierarchy, organizationUnitId } from "./hierarchy.js";
import { organizationTags } from "./tags.js";

const fields = AWSOrganizationalUnitOutputsSchema.fields;
const identity = Schema.Struct({ Id: organizationUnitId, Path: fields.Path });

const snapshot = identity.mapFields(
  Struct.assign({
    Arn: fields.Arn,
    Name: Schema.optionalKey(Schema.String),
    ParentId: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

class OrganizationalUnitChangeRejected extends Data.TaggedError(
  "OrganizationalUnitChangeRejected",
)<{ readonly message: string }> {}

/**
 * OrganizationalUnitManagement keeps the OU's AWS identity when the stack
 * changes its name or tags. AWS requires an empty OU for deletion. The
 * diagnostic identifies the member accounts and OUs that still occupy it.
 *
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (DescribeOrganizationalUnit, UpdateOrganizationalUnit, and DeleteOrganizationalUnit)
 */
export class OrganizationalUnitManagement extends Context.Service<OrganizationalUnitManagement>()(
  "@nomoss/aws-provider/management/organizations/organizationalUnit/OrganizationalUnitManagement",
  {
    make: Effect.gen(function* () {
      const aws = yield* makeOrganizationsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const hierarchy = yield* OrganizationHierarchy;
      const tags = yield* organizationTags();

      const missing = AwsServiceError.hasCode(
        "OrganizationalUnitNotFoundException",
      );
      const decode = Schema.decodeUnknownEffect(snapshot);

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Id }) =>
            aws.describeOrganizationalUnit({ OrganizationalUnitId: Id }).pipe(
              Effect.flatMap(({ OrganizationalUnit }) =>
                Effect.all({
                  ParentId: hierarchy.currentParent(Id),
                  Tags: tags.list(Id),
                }).pipe(
                  Effect.flatMap((extra) =>
                    decode({ ...OrganizationalUnit, ...extra }),
                  ),
                ),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) => Struct.pick(seen, ["Id", "Arn", "Path"]),

          ownership: {
            matches: (saved, seen) =>
              saved.Id === seen.Id &&
              (saved.Path === undefined || saved.Path === seen.Path),
            onMismatch: ({ Id }) =>
              new OrganizationalUnitChangeRejected({
                message: `The ID or organization path of OU ${Id} has changed.`,
              }),
          },
        },
        "3 minutes",
      );

      return lifecycle.direct({
        checkpoint: snapshot,
        verifyRead: true,

        prepare: (node, update) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSOrganizationalUnitRequestSchema,
            );

            const previous = yield* update.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSOrganizationalUnitRequestSchema),
              ),
              Effect.transposeOption,
            );

            const change = yield* tags.reconcile(
              props.Tags,
              Option.getOrUndefined(previous)?.Tags,
            );

            return { props, change, generation: resourceGeneration(node) };
          }),

        create: ({ props, generation }) =>
          Effect.succeed(generation).pipe(
            Effect.filterOrFail(
              (value) => value === 0,
              () =>
                new OrganizationalUnitChangeRejected({
                  message: "AWS does not support changing an OU's parent.",
                }),
            ),
            Effect.andThen(aws.createOrganizationalUnit(props)),
            Effect.flatMap(({ OrganizationalUnit }) =>
              decode(OrganizationalUnit),
            ),
          ),

        matches: ({ props, change }, seen) =>
          seen.Name === props.Name &&
          seen.ParentId === props.ParentId &&
          change.matches(seen.Tags ?? []),

        update: ({ props, change }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              ({ ParentId }) => ParentId === props.ParentId,
              () =>
                new OrganizationalUnitChangeRejected({
                  message:
                    "The current OU parent differs from the declared parent.",
                }),
            ),
            Effect.andThen(
              aws
                .updateOrganizationalUnit({
                  Name: props.Name,
                  OrganizationalUnitId: seen.Id,
                })
                .pipe(Effect.when(Effect.succeed(seen.Name !== props.Name))),
            ),
            Effect.andThen(change.apply(seen.Id, seen.Tags ?? [])),
          ),

        destroy: ({ Id }) =>
          hierarchy.children(Id).pipe(
            Effect.filterOrFail(
              ({ units, accounts }) => units.length + accounts.length === 0,
              ({ units, accounts }) =>
                new OrganizationalUnitChangeRejected({
                  message:
                    "OU " +
                    Id +
                    " still contains " +
                    [...units, ...accounts].map(({ Id }) => Id).join(", "),
                }),
            ),
            Effect.andThen(
              aws.deleteOrganizationalUnit({ OrganizationalUnitId: Id }),
            ),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    OrganizationalUnitManagement,
    OrganizationalUnitManagement.make,
  ).pipe(Layer.provide(OrganizationHierarchy.layer));
}
