import { makeSSOAdminClient } from "@nomoss/aws-sdk/sso-admin";
import {
  CreatePermissionSetRequest,
  CustomerManagedPolicyReference,
  type DescribePermissionSetResponse,
  InstanceArn,
  ManagedPolicyArn,
  PermissionSetArn,
  PermissionSetPolicyDocument,
  PermissionsBoundary,
  Tag,
} from "@nomoss/aws-sdk/sso-admin/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Effect,
  Equal,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { AWSPermissionSetRequestSchema } from "../../generated/resources/sso/permissionset.js";
import { policyDocument, policyEqual } from "../iam/policyDocument.js";
import { IdentityCenterMismatch } from "./operations.js";

export const permissionIdentity = Schema.Struct({
  InstanceArn: InstanceArn.pipe(Schema.brand("IdentityCenterInstanceArn")),
  PermissionSetArn: PermissionSetArn.pipe(Schema.brand("PermissionSetArn")),
});

const settings = Schema.Struct({
  request: CreatePermissionSetRequest,
  managed: Schema.Array(ManagedPolicyArn),
  customer: Schema.Array(CustomerManagedPolicyReference),
  limit: Schema.optionalKey(PermissionsBoundary),
  inline: Schema.optionalKey(Schema.JsonObject),
  tags: Schema.Array(Tag),
});
type Settings = typeof settings.Type;
export const observation = permissionIdentity.mapFields(
  Struct.assign({ settings: Schema.optionalKey(settings) }),
);
export const customerDifference =
  Arr.differenceWith<CustomerManagedPolicyReference>(
    (a, b) => a.Name === b.Name && (a.Path ?? "/") === (b.Path ?? "/"),
  );
export const tagDifference = Arr.differenceWith(Schema.toEquivalence(Tag));
export const sameInline = (a: Settings["inline"], b: Settings["inline"]) =>
  a === b || (a !== undefined && b !== undefined && policyEqual(a, b));
export const sameLimit = Schema.toEquivalence(
  Schema.UndefinedOr(PermissionsBoundary),
);

export const matchesPermission = (
  desired: Settings,
  observed: typeof observation.Type,
) => {
  const live = observed.settings;
  return (
    live !== undefined &&
    Equal.equals(desired.request, live.request) &&
    desired.managed.length === live.managed.length &&
    Arr.difference(desired.managed, live.managed).length === 0 &&
    desired.customer.length === live.customer.length &&
    customerDifference(desired.customer, live.customer).length === 0 &&
    sameLimit(desired.limit, live.limit) &&
    sameInline(desired.inline, live.inline) &&
    desired.tags.length === live.tags.length &&
    tagDifference(desired.tags, live.tags).length === 0
  );
};

export const makePreparePermission = Effect.gen(function* () {
  const model = yield* ResourceModel;
  return Effect.fn("IdentityCenter.preparePermission")(function* (
    node: ResourceNode,
  ) {
    const props = yield* model.decodeProps(node, AWSPermissionSetRequestSchema);
    const inline = yield* Match.value(props.InlinePolicy).pipe(
      Match.when(Match.string, Schema.decodeEffect(policyDocument)),
      Match.orElse((value) =>
        Schema.decodeEffect(Schema.UndefinedOr(Schema.JsonObject))(value),
      ),
    );
    const limit = props.PermissionsBoundary;
    yield* Effect.fail(
      new IdentityCenterMismatch({
        message:
          "Select exactly one managed policy for the permission set limit.",
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          limit !== undefined &&
            (limit.ManagedPolicyArn === undefined) ===
              (limit.CustomerManagedPolicyReference === undefined),
        ),
      ),
    );
    const policies = Record.filter({ limit, inline }, Predicate.isNotUndefined);
    const base = Struct.renameKeys(
      Struct.pick(props, [
        "Name",
        "Description",
        "InstanceArn",
        "RelayStateType",
      ]),
      { RelayStateType: "RelayState" },
    );
    const desired = yield* Schema.decodeEffect(settings)({
      request: {
        ...base,
        SessionDuration: props.SessionDuration ?? "PT1H",
      },
      managed: props.ManagedPolicies ?? [],
      customer: props.CustomerManagedPolicyReferences ?? [],
      ...policies,
      tags: props.Tags ?? [],
    });
    const document = yield* Option.fromUndefinedOr(desired.inline).pipe(
      Option.map((value) =>
        Schema.encodeEffect(policyDocument)(value).pipe(
          Effect.flatMap(Schema.decodeEffect(PermissionSetPolicyDocument)),
        ),
      ),
      Effect.transposeOption,
    );
    return { ...desired, document };
  });
});

/**
 * DescribePermissionSet omits attachments and tags. The separate reads also
 * distinguish a permission set with no inline policy from a missing set.
 *
 * @see ../../../../refs/aws-api-models/models/sso-admin/service/2020-07-20/sso-admin-2020-07-20.json (DescribePermissionSet, ListManagedPoliciesInPermissionSet, ListCustomerManagedPolicyReferencesInPermissionSet, GetInlinePolicyForPermissionSet, GetPermissionsBoundaryForPermissionSet and ListTagsForResource)
 */
export const makePermissionLookup = Effect.gen(function* () {
  const sso = yield* makeSSOAdminClient;
  const missing = AwsServiceError.hasCode("ResourceNotFoundException");
  return Effect.fn("IdentityCenter.lookupPermission")(function* (
    key: typeof permissionIdentity.Type,
  ) {
    const current = yield* sso.describePermissionSet(key).pipe(
      Effect.asSome,
      Effect.catchIf(missing, () =>
        Effect.succeed(Option.none<DescribePermissionSetResponse>()),
      ),
    );
    return yield* current.pipe(
      Option.map(
        Effect.fnUntraced(function* ({ PermissionSet: actual }) {
          const managed = yield* sso
            .listManagedPoliciesInPermissionSetPages(key)
            .pipe(
              Stream.runCollect,
              Effect.map(
                Arr.flatMap((page) =>
                  Arr.map(page.AttachedManagedPolicies ?? [], (p) => p.Arn),
                ),
              ),
            );
          const customer = yield* sso
            .listCustomerManagedPolicyReferencesInPermissionSetPages(key)
            .pipe(
              Stream.runCollect,
              Effect.map(
                Arr.flatMap(
                  (page) => page.CustomerManagedPolicyReferences ?? [],
                ),
              ),
            );
          const limit = yield* sso
            .getPermissionsBoundaryForPermissionSet(key)
            .pipe(
              Effect.map((r) => r.PermissionsBoundary),
              Effect.catchIf(missing, () => Effect.undefined),
            );
          const { InlinePolicy } =
            yield* sso.getInlinePolicyForPermissionSet(key);
          const inline = yield* Option.fromUndefinedOr(InlinePolicy).pipe(
            Option.filter((v) => v !== ""),
            Option.map(Schema.decodeEffect(policyDocument)),
            Effect.transposeOption,
            Effect.map(Option.getOrUndefined),
          );
          const tags = yield* sso
            .listTagsForResourcePages({
              InstanceArn: key.InstanceArn,
              ResourceArn: key.PermissionSetArn,
            })
            .pipe(
              Stream.runCollect,
              Effect.map(
                Arr.flatMap((page) =>
                  Arr.filter(
                    page.Tags ?? [],
                    (tag) => !tag.Key.startsWith("aws:"),
                  ),
                ),
              ),
            );
          const policies = Record.filter(
            { inline, limit },
            Predicate.isNotUndefined,
          );
          return yield* Schema.decodeUnknownEffect(observation)({
            InstanceArn: key.InstanceArn,
            PermissionSetArn: actual?.PermissionSetArn,
            settings: {
              request: {
                ...actual,
                InstanceArn: key.InstanceArn,
                SessionDuration: actual?.SessionDuration ?? "PT1H",
              },
              managed,
              customer,
              ...policies,
              tags,
            },
          });
        }),
      ),
      Effect.transposeOption,
    );
  });
});
