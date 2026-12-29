import {
  AttachPolicyRequest,
  CreatePolicyRequest,
  DescribeOrganizationalUnitRequest,
  DescribePolicyRequest,
  ListAccountsForParentRequest,
  ListOrganizationalUnitsForParentRequest,
  ListParentsRequest,
  ListPoliciesForTargetRequest,
  ListTargetsForPolicyRequest,
  MoveAccountRequest,
} from "@nomoss/aws-sdk/organizations/schemas";
import {
  Array as Arr,
  Boolean as Bool,
  Effect,
  Match,
  Option,
  Ref,
  Schema,
} from "effect";

const root = "r-abcd";
const parent = "ou-abcd-11111111";
const nested = "ou-abcd-22222222";
const account = "111122223333";
const id = "p-guard1234";

/**
 * The hierarchy fixture keeps account placement separate from direct policy
 * attachments. A move changes the policies inherited by the account without
 * attaching a policy to the account itself.
 *
 * @see ../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (ListOrganizationalUnitsForParent, MoveAccount, ListTargetsForPolicy and ListPoliciesForTarget)
 */
export const makeOrganizationsHierarchyFixture = Effect.gen(function* () {
  const placement = yield* Ref.make(root);
  const targets = yield* Ref.make<ReadonlyArray<string>>([]);
  const policy = yield* Ref.make<typeof CreatePolicyRequest.Type | undefined>(
    undefined,
  );

  const units = [
    { Id: parent, Name: "Engineering", ParentId: root },
    { Id: nested, Name: "Reports", ParentId: parent },
  ];

  const summary = () =>
    Ref.get(policy).pipe(
      Effect.flatMap((value) =>
        Effect.fromOption(Option.fromUndefinedOr(value)),
      ),
      Effect.map((props) => ({ ...props, Id: id, AwsManaged: false })),
      Effect.orDie,
    );

  return Effect.fnUntraced(function* (operation: string, body: Uint8Array) {
    const decode = <
      S extends Schema.Top & { readonly DecodingServices: never },
    >(
      schema: S,
    ) =>
      Schema.decodeUnknownEffect(Schema.fromJsonString(schema))(
        new TextDecoder().decode(body),
      ).pipe(Effect.orDie);

    const scoped = (valid: boolean) =>
      Effect.die(
        new Error("Unexpected Organizations request: " + operation),
      ).pipe(Effect.when(Effect.succeed(!valid)));

    const unit = (id: string) =>
      Effect.fromOption(Arr.findFirst(units, ({ Id }) => Id === id)).pipe(
        Effect.orDie,
      );

    const DescribeOrganizationalUnit = () =>
      decode(DescribeOrganizationalUnitRequest).pipe(
        Effect.flatMap(({ OrganizationalUnitId }) =>
          unit(OrganizationalUnitId),
        ),
        Effect.map(({ Id, Name }) => ({ OrganizationalUnit: { Id, Name } })),
      );

    const ListParents = () =>
      decode(ListParentsRequest).pipe(
        Effect.flatMap(({ ChildId }) =>
          Bool.match(ChildId === account, {
            onTrue: () => Ref.get(placement),
            onFalse: () => unit(ChildId).pipe(Effect.map((ou) => ou.ParentId)),
          }),
        ),
        Effect.map((Id) => ({ Parents: [{ Id }] })),
      );

    const MoveAccount = () =>
      decode(MoveAccountRequest).pipe(
        Effect.flatMap(({ AccountId, SourceParentId, DestinationParentId }) =>
          Ref.get(placement).pipe(
            Effect.flatMap((current) =>
              scoped(
                AccountId === account &&
                  SourceParentId === current &&
                  [root, parent, nested].includes(DestinationParentId),
              ),
            ),
            Effect.andThen(Ref.set(placement, DestinationParentId)),
          ),
        ),
        Effect.map(() => ({})),
      );

    const ListOrganizationalUnitsForParent = () =>
      decode(ListOrganizationalUnitsForParentRequest).pipe(
        Effect.map(({ ParentId, NextToken }) =>
          Bool.match(ParentId === root && NextToken === undefined, {
            onTrue: () => ({ OrganizationalUnits: [], NextToken: "more" }),
            onFalse: () => ({
              OrganizationalUnits: units.filter(
                (unit) => unit.ParentId === ParentId,
              ),
            }),
          }),
        ),
      );

    const ListAccountsForParent = () =>
      decode(ListAccountsForParentRequest).pipe(
        Effect.flatMap(({ ParentId }) =>
          Ref.get(placement).pipe(
            Effect.map((current) => ({
              Accounts: Bool.match(current === ParentId, {
                onTrue: () => [{ Id: account, Name: "Reports" }],
                onFalse: () => [],
              }),
            })),
          ),
        ),
      );

    const CreatePolicy = () =>
      decode(CreatePolicyRequest).pipe(
        Effect.tap((request) => Ref.set(policy, request)),
        Effect.andThen(summary()),
        Effect.map((PolicySummary) => ({ Policy: { PolicySummary } })),
      );

    const DescribePolicy = () =>
      decode(DescribePolicyRequest).pipe(
        Effect.flatMap(({ PolicyId }) => scoped(PolicyId === id)),
        Effect.andThen(summary()),
        Effect.map((PolicySummary) => ({
          Policy: { PolicySummary, Content: PolicySummary.Content },
        })),
      );

    const ListTargetsForPolicy = () =>
      decode(ListTargetsForPolicyRequest).pipe(
        Effect.flatMap(({ PolicyId }) => scoped(PolicyId === id)),
        Effect.andThen(Ref.get(targets)),
        Effect.map((items) => ({
          Targets: items.map((TargetId) => ({ TargetId })),
        })),
      );

    const ListPoliciesForTarget = () =>
      decode(ListPoliciesForTargetRequest).pipe(
        Effect.flatMap(({ TargetId, Filter }) =>
          Ref.get(targets).pipe(
            Effect.map((items) => ({
              Policies: Bool.match(
                Filter === "SERVICE_CONTROL_POLICY" && items.includes(TargetId),
                {
                  onTrue: () => [{ Id: id, Type: Filter }],
                  onFalse: () => [],
                },
              ),
            })),
          ),
        ),
      );

    const AttachPolicy = () =>
      decode(AttachPolicyRequest).pipe(
        Effect.flatMap(({ PolicyId, TargetId }) =>
          scoped(PolicyId === id).pipe(
            Effect.andThen(
              Ref.update(targets, (items) =>
                Bool.match(operation === "AttachPolicy", {
                  onTrue: () => [...items, TargetId],
                  onFalse: () => items.filter((value) => value !== TargetId),
                }),
              ),
            ),
          ),
        ),
        Effect.map(() => ({})),
      );

    const result = yield* Match.value(operation).pipe(
      Match.when("DescribeOrganization", () =>
        Effect.succeed({
          Organization: {
            Id: "o-1234567890",
            Arn: "arn:aws:organizations::111100002222:organization/o-1234567890",
            MasterAccountArn:
              "arn:aws:organizations::111100002222:account/o-1234567890/111100002222",
            MasterAccountId: "111100002222",
            MasterAccountEmail: "management@example.com",
            FeatureSet: "ALL",
          },
        }),
      ),
      Match.when("DescribeOrganizationalUnit", DescribeOrganizationalUnit),
      Match.when("ListRoots", () =>
        Effect.succeed({
          Roots: [
            {
              Id: root,
              Name: "Root",
              PolicyTypes: [
                { Type: "SERVICE_CONTROL_POLICY", Status: "ENABLED" },
              ],
            },
          ],
        }),
      ),
      Match.when("ListParents", ListParents),
      Match.when("MoveAccount", MoveAccount),
      Match.when(
        "ListOrganizationalUnitsForParent",
        ListOrganizationalUnitsForParent,
      ),
      Match.when("ListAccountsForParent", ListAccountsForParent),
      Match.when("CreatePolicy", CreatePolicy),
      Match.when("DescribePolicy", DescribePolicy),
      Match.when("ListTargetsForPolicy", ListTargetsForPolicy),
      Match.when("ListPoliciesForTarget", ListPoliciesForTarget),
      Match.when(Match.is("AttachPolicy", "DetachPolicy"), AttachPolicy),
      Match.orElse(() =>
        Effect.die(
          new Error("Unexpected Organizations operation: " + operation),
        ),
      ),
    );

    return Response.json(result);
  });
});
