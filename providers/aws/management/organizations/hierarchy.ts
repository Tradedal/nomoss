import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import {
  OrganizationalUnitId,
  PolicyId,
  PolicyType,
  RootId,
} from "@nomoss/aws-sdk/organizations/schemas";
import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
} from "effect";

export const organizationUnitId = OrganizationalUnitId.pipe(
  Schema.brand("AwsOrganizationalUnitId"),
);

const root = Schema.Struct({
  Id: RootId.pipe(Schema.brand("AwsOrganizationsRootId")),
  Name: Schema.NonEmptyString,
});

const unit = Schema.Struct({
  Id: organizationUnitId,
  Name: Schema.NonEmptyString,
});

const account = Schema.Struct({
  Id: AwsAccountId,
  Name: Schema.NonEmptyString,
});

const attachment = Schema.Struct({ Id: PolicyId, Type: PolicyType });
const parent = Schema.Union([root.fields.Id, organizationUnitId]);

type Parent = typeof parent.Type;
type Location = { readonly Id: Parent; readonly Name: string };
type Branch = ReadonlyArray<Location>;

class OrganizationHierarchyConflict extends Data.TaggedError(
  "OrganizationHierarchyConflict",
)<{ readonly message: string }> {}

/**
 * OrganizationHierarchy retains every parent ID in an account or OU path.
 * AWS permits the same OU name under different parents. A caller can display
 * the names while using the IDs to identify each policy attachment.
 *
 * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (ListRoots, ListAccountsForParent, ListOrganizationalUnitsForParent, ListParents, and ListPoliciesForTarget)
 */
export class OrganizationHierarchy extends Context.Service<OrganizationHierarchy>()(
  "@nomoss/aws-provider/management/organizations/hierarchy/OrganizationHierarchy",
  {
    make: Effect.gen(function* () {
      const aws = yield* makeOrganizationsClient;

      const currentParent = (
        id: typeof AwsAccountId.Type | typeof organizationUnitId.Type,
      ) =>
        aws.listParentsPages({ ChildId: id }).pipe(
          Stream.flatMap(({ Parents }) => Stream.fromIterable(Parents ?? [])),
          Stream.mapEffect(({ Id }) => Schema.decodeUnknownEffect(parent)(Id)),
          Stream.runCollect,
          Effect.flatMap((parents) =>
            Schema.decodeUnknownEffect(Schema.Tuple([parent]))(parents),
          ),
          Effect.map(([identified]) => identified),
        );

      const children = (ParentId: Parent) =>
        Effect.all({
          units: aws.listOrganizationalUnitsForParentPages({ ParentId }).pipe(
            Stream.flatMap(({ OrganizationalUnits }) =>
              Stream.fromIterable(OrganizationalUnits ?? []),
            ),
            Stream.mapEffect((value) =>
              Schema.decodeUnknownEffect(unit)(value),
            ),
            Stream.runCollect,
          ),
          accounts: aws.listAccountsForParentPages({ ParentId }).pipe(
            Stream.flatMap(({ Accounts }) =>
              Stream.fromIterable(Accounts ?? []),
            ),
            Stream.mapEffect((value) =>
              Schema.decodeUnknownEffect(account)(value),
            ),
            Stream.runCollect,
          ),
        });

      const tree = Effect.fn("OrganizationHierarchy.tree")(function* () {
        const roots = yield* aws.listRootsPages({}).pipe(
          Stream.flatMap(({ Roots }) => Stream.fromIterable(Roots ?? [])),
          Stream.mapEffect((value) => Schema.decodeUnknownEffect(root)(value)),
          Stream.runCollect,
        );

        const branches: Array<{ location: Location; ancestors: Branch }> =
          roots.map((location) => ({
            location,
            ancestors: [],
          }));

        return yield* Stream.paginate(branches, (level) =>
          Effect.forEach(level, ({ location, ancestors }) =>
            children(location.Id).pipe(
              Effect.map(({ units, accounts }) => ({
                location,
                path: [...ancestors, location],
                accounts,
                units,
              })),
            ),
          ).pipe(
            Effect.map(
              (seen) =>
                [
                  seen,
                  Option.liftPredicate(
                    seen.flatMap(({ path, units }) =>
                      units.map((location) => ({ location, ancestors: path })),
                    ),
                    Arr.isReadonlyArrayNonEmpty,
                  ),
                ] as const,
            ),
          ),
        ).pipe(Stream.runCollect);
      });

      /**
       * Compare the policies attached to each ancestor before and after a
       * proposed account move. Direct account attachments stay with the account.
       * Evaluating effective permissions also requires the policy documents.
       *
       * @see ../../../../refs/aws-api-models/models/organizations/service/2016-11-28/organizations-2016-11-28.json (ListPoliciesForTarget)
       */
      const previewMove = Effect.fn("OrganizationHierarchy.previewMove")(
        function* (memberId: string, destinationId: string) {
          const accountId =
            yield* Schema.decodeUnknownEffect(AwsAccountId)(memberId);
          const destination =
            yield* Schema.decodeUnknownEffect(parent)(destinationId);

          const hierarchy = yield* tree();

          const find = Effect.fnUntraced(function* (
            predicate: (branch: (typeof hierarchy)[number]) => boolean,
          ) {
            return yield* Effect.fromOption(
              Arr.findFirst(hierarchy, predicate),
              () =>
                new OrganizationHierarchyConflict({
                  message:
                    "The account or requested destination is absent from the current organization.",
                }),
            );
          });

          const source = yield* find(({ accounts }) =>
            accounts.some(({ Id }) => Id === accountId),
          );
          const target = yield* find(
            ({ location }) => location.Id === destination,
          );

          const enabled = yield* aws.listRootsPages({}).pipe(
            Stream.flatMap(({ Roots }) => Stream.fromIterable(Roots ?? [])),
            Stream.flatMap(({ PolicyTypes }) =>
              Stream.fromIterable(PolicyTypes ?? []),
            ),
            Stream.filter(({ Status }) => Status === "ENABLED"),
            Stream.mapEffect(({ Type }) =>
              Schema.decodeUnknownEffect(PolicyType)(Type),
            ),
            Stream.runCollect,
          );

          const inherited = Effect.fnUntraced(function* (path: Branch) {
            return yield* Effect.forEach(path, ({ Id }) =>
              Effect.forEach(enabled, (Filter) =>
                aws.listPoliciesForTargetPages({ TargetId: Id, Filter }).pipe(
                  Stream.flatMap(({ Policies }) =>
                    Stream.fromIterable(Policies ?? []),
                  ),
                  Stream.mapEffect((value) =>
                    Schema.decodeUnknownEffect(attachment)(value),
                  ),
                  Stream.runCollect,
                ),
              ).pipe(
                Effect.map((policies) => ({
                  targetId: Id,
                  policies: policies.flat(),
                })),
              ),
            );
          });

          const before = yield* inherited(source.path);
          const after = yield* inherited(target.path);

          return {
            accountId,
            source: source.path,
            destination: target.path,
            before,
            after,
          };
        },
      );

      return { tree, currentParent, children, previewMove };
    }),
  },
) {
  static readonly layer = Layer.effect(
    OrganizationHierarchy,
    OrganizationHierarchy.make,
  );
}
