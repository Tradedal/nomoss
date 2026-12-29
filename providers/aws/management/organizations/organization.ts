import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { OrganizationFeatureSet } from "@nomoss/aws-sdk/organizations/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSOrganizationOutputsSchema,
  AWSOrganizationRequestSchema,
} from "../../generated/resources/organizations/organization.js";

const fields = AWSOrganizationOutputsSchema.fields;
const identity = Schema.Struct({
  Id: Schema.requiredKey(fields.Id).pipe(Schema.brand("AwsOrganizationId")),
});

const observation = identity.mapFields(
  Struct.assign({
    Arn: fields.Arn,
    ManagementAccountArn: fields.ManagementAccountArn,
    ManagementAccountEmail: fields.ManagementAccountEmail,
    ManagementAccountId: fields.ManagementAccountId,
    RootId: fields.RootId,
    FeatureSet: Schema.optionalKey(OrganizationFeatureSet),
  }),
);

class OrganizationChangeRejected extends Data.TaggedError(
  "OrganizationChangeRejected",
)<{
  readonly message: string;
}> {}

/**
 * OrganizationManagement keeps the organization when a declaration disappears.
 * Member accounts can accept an all-features request independently. The stack
 * can resume the update after those approvals and the final handshake.
 *
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (EnableAllFeatures and ListHandshakesForOrganization)
 */
export class OrganizationManagement extends Context.Service<OrganizationManagement>()(
  "@nomoss/aws-provider/management/organizations/organization/OrganizationManagement",
  {
    make: Effect.gen(function* () {
      const aws = yield* makeOrganizationsClient;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;

      const decode = Schema.decodeUnknownEffect(observation);

      const required = Schema.decodeUnknownEffect(
        Schema.Struct({
          Id: identity.fields.Id,
          Arn: Schema.requiredKey(fields.Arn),
          ManagementAccountArn: Schema.requiredKey(fields.ManagementAccountArn),
          ManagementAccountEmail: Schema.requiredKey(
            fields.ManagementAccountEmail,
          ),
          ManagementAccountId: Schema.requiredKey(fields.ManagementAccountId),
          RootId: Schema.requiredKey(fields.RootId),
          FeatureSet: OrganizationFeatureSet,
        }),
      );

      const lookup = () =>
        aws.describeOrganization({}).pipe(
          Effect.flatMap(({ Organization }) =>
            aws.listRootsPages({}).pipe(
              Stream.flatMap(({ Roots }) => Stream.fromIterable(Roots ?? [])),
              Stream.runHead,
              Effect.flatMap((root) =>
                required({
                  Id: Organization?.Id,
                  Arn: Organization?.Arn,
                  ManagementAccountArn: Organization?.MasterAccountArn,
                  ManagementAccountId: Organization?.MasterAccountId,
                  ManagementAccountEmail: Organization?.MasterAccountEmail,
                  RootId: Option.getOrUndefined(root)?.Id,
                  FeatureSet: Organization?.FeatureSet,
                }),
              ),
              Effect.map((seen): typeof observation.Type => seen),
            ),
          ),
          Effect.asSome,
          Effect.catchIf(
            AwsServiceError.hasCode("AWSOrganizationsNotInUseException"),
            () => Effect.succeedNone,
          ),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["FeatureSet"]),
          ownership: {
            matches: (saved, seen) => saved.Id === seen.Id,
            onMismatch: (saved) =>
              new OrganizationChangeRejected({
                message: `The active AWS organization differs from the saved organization ${saved.Id}.`,
              }),
          },
        },
        "3 minutes",
      );

      const pending = () =>
        aws.listHandshakesForOrganizationPages({}).pipe(
          Stream.flatMap(({ Handshakes }) =>
            Stream.fromIterable(Handshakes ?? []),
          ),
          Stream.filter(
            (handshake) =>
              (handshake.Action === "ENABLE_ALL_FEATURES" ||
                handshake.Action === "APPROVE_ALL_FEATURES" ||
                handshake.Action === "ADD_ORGANIZATIONS_SERVICE_LINKED_ROLE") &&
              (handshake.State === "OPEN" || handshake.State === "REQUESTED"),
          ),
          Stream.map(({ Id, State }) => `${Id} (${State})`),
          Stream.runCollect,
        );

      const upgrade = () =>
        pending().pipe(
          Effect.filterOrFail(
            Arr.isReadonlyArrayEmpty,
            (outstanding) =>
              new OrganizationChangeRejected({
                message:
                  "Outstanding Organizations handshakes: " +
                  outstanding.join(", "),
              }),
          ),
          Effect.andThen(aws.enableAllFeatures({})),
          Effect.filterOrFail(
            ({ Handshake }) =>
              Handshake?.State !== "OPEN" && Handshake?.State !== "REQUESTED",
            ({ Handshake }) =>
              new OrganizationChangeRejected({
                message:
                  "Organizations handshake " +
                  Handshake?.Id +
                  " is " +
                  Handshake?.State +
                  ".",
              }),
          ),
          Effect.asVoid,
        );

      return lifecycle.direct({
        checkpoint: observation,
        verifyRead: true,

        prepare: (node) =>
          model
            .decodeProps(node, AWSOrganizationRequestSchema)
            .pipe(Effect.map(({ FeatureSet }) => FeatureSet)),

        create: (FeatureSet) =>
          aws
            .createOrganization({ FeatureSet: FeatureSet ?? "ALL" })
            .pipe(
              Effect.flatMap(({ Organization }) =>
                decode({ Id: Organization?.Id }),
              ),
            ),

        update: (desired, seen) =>
          Match.value(desired).pipe(
            Match.when(
              (value) => value === undefined || value === seen.FeatureSet,
              () => Effect.void,
            ),
            Match.when("ALL", upgrade),
            Match.orElse(() =>
              Effect.fail(
                new OrganizationChangeRejected({
                  message:
                    "AWS does not support switching an organization back to consolidated billing.",
                }),
              ),
            ),
          ),

        matches: (desired, seen) =>
          desired === undefined || desired === seen.FeatureSet,

        destroy: () =>
          Effect.fail(
            new OrganizationChangeRejected({
              message:
                "Retain the organization to release it from the stack. Stack teardown cannot delete an AWS organization.",
            }),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    OrganizationManagement,
    OrganizationManagement.make,
  );
}
