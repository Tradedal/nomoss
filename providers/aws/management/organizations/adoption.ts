import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { OrganizationId } from "@nomoss/aws-sdk/organizations/schemas";
import { Data, Effect, Match, Schema } from "effect";
import { ResourceStackOperations } from "nomoss/core";
import { ResourceCommand } from "nomoss/core/resource/lifecycle";
import { ResourceNodeSchema } from "nomoss/core/resource/model";
import { ResourceCommandPolicy } from "nomoss/core/resource/resourceCommandPolicy";
import type { AWSAccountResource } from "../../generated/resources/organizations/account.js";
import {
  AWSAccountOutputsSchema,
  AWSAccountResourceSchema,
} from "../../generated/resources/organizations/account.js";
import type { AWSOrganizationResource } from "../../generated/resources/organizations/organization.js";
import {
  AWSOrganizationOutputsSchema,
  AWSOrganizationResourceSchema,
} from "../../generated/resources/organizations/organization.js";
import type { AWSOrganizationalUnitResource } from "../../generated/resources/organizations/organizationalunit.js";
import {
  AWSOrganizationalUnitOutputsSchema,
  AWSOrganizationalUnitResourceSchema,
} from "../../generated/resources/organizations/organizationalunit.js";
import type { AWSPolicyResource } from "../../generated/resources/organizations/policy.js";
import {
  AWSPolicyOutputsSchema,
  AWSPolicyResourceSchema,
} from "../../generated/resources/organizations/policy.js";
import type { AWSResourcePolicyResource } from "../../generated/resources/organizations/resourcepolicy.js";
import {
  AWSResourcePolicyOutputsSchema,
  AWSResourcePolicyResourceSchema,
} from "../../generated/resources/organizations/resourcepolicy.js";

type Declaration =
  | AWSOrganizationResource<unknown>
  | AWSAccountResource<unknown>
  | AWSOrganizationalUnitResource<unknown>
  | AWSPolicyResource<unknown>
  | AWSResourcePolicyResource<unknown>;

class OrganizationAdoptionRejected extends Data.TaggedError(
  "OrganizationAdoptionRejected",
)<{ readonly message: string }> {}

/**
 * The adoptOrganizationsResource operation binds an existing declaration to
 * an AWS ID within the selected organization. The stack reads the provider
 * outputs when it applies the claim and checks for another owner.
 *
 * @see ../../../../docs/development/effect-native-development.md (Add adoption support)
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (DescribeOrganization, DescribeAccount, DescribeOrganizationalUnit, DescribePolicy and DescribeResourcePolicy)
 */
export const adoptOrganizationsResource = Effect.fn(
  "adoptOrganizationsResource",
)(function* (
  resource: Declaration,
  selection: { readonly organizationId: string; readonly id: string },
) {
  const stacks = yield* ResourceStackOperations;
  const aws = yield* makeOrganizationsClient;

  const expected = yield* Schema.decodeEffect(OrganizationId)(
    selection.organizationId,
  );
  const Id = selection.id;
  const type = resource.resourceType.resource;

  const identified = yield* Match.value(type).pipe(
    Match.when("account", () =>
      Schema.decodeUnknownEffect(
        Schema.Struct({
          AccountId: Schema.requiredKey(
            AWSAccountOutputsSchema.fields.AccountId,
          ),
        }),
      )({ AccountId: Id }),
    ),
    Match.when("organization", () =>
      Schema.decodeUnknownEffect(
        Schema.Struct({
          Id: Schema.requiredKey(AWSOrganizationOutputsSchema.fields.Id),
        }),
      )({ Id }),
    ),
    Match.when("organizationalunit", () =>
      Schema.decodeUnknownEffect(
        Schema.Struct({
          Id: Schema.requiredKey(AWSOrganizationalUnitOutputsSchema.fields.Id),
        }),
      )({ Id }),
    ),
    Match.when("policy", () =>
      Schema.decodeUnknownEffect(
        Schema.Struct({
          Id: Schema.requiredKey(AWSPolicyOutputsSchema.fields.Id),
        }),
      )({ Id }),
    ),
    Match.when("resourcepolicy", () =>
      Schema.decodeUnknownEffect(
        Schema.Struct({
          Id: Schema.requiredKey(AWSResourcePolicyOutputsSchema.fields.Id),
        }),
      )({ Id }),
    ),
    Match.exhaustive,
  );

  const policy = yield* ResourceCommandPolicy;
  const annotations = {
    account: AWSAccountResourceSchema,
    organization: AWSOrganizationResourceSchema,
    organizationalunit: AWSOrganizationalUnitResourceSchema,
    policy: AWSPolicyResourceSchema,
    resourcepolicy: AWSResourcePolicyResourceSchema,
  };

  const node = yield* Schema.decodeUnknownEffect(ResourceNodeSchema)({
    key: resource.key,
    schema: annotations[type],
    props: resource.props,
    outputs: identified,
  });

  const read = Effect.fnUntraced(function* () {
    yield* aws.describeOrganization({}).pipe(
      Effect.filterOrFail(
        ({ Organization }) => Organization?.Id === expected,
        () =>
          new OrganizationAdoptionRejected({
            message:
              "The selected organization differs from the active AWS organization.",
          }),
      ),
    );

    const result = yield* policy.execute(ResourceCommand.Read({ node }));

    return yield* Match.value(result).pipe(
      Match.when(
        { _tag: "Observed", observation: { _tag: "Present" } },
        ({ observation }) =>
          Schema.decodeUnknownEffect(Schema.JsonObject)(
            observation.node.outputs,
          ),
      ),
      Match.orElse(() =>
        Effect.fail(
          new OrganizationAdoptionRejected({
            message: "AWS did not confirm the selected Organizations resource.",
          }),
        ),
      ),
    );
  });

  yield* stacks.requireAdoption(resource.key, identified, read());

  return resource;
});
