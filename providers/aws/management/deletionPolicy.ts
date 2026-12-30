import { AwsRequestFilter } from "@nomoss/aws-sdk-core/http-transport";
import {
  Array as Arr,
  Equal,
  JsonPointer,
  Layer,
  Option,
  Record,
  Schema,
  String as Str,
  Struct,
} from "effect";
import {
  ResourceDeletionPolicy,
  type ResourceNode,
  type ResourceType,
} from "nomoss/core";
import { awsManagementCatalog } from "../generated/managementRegistry.js";
import { lambdaIdentifierKeys } from "./lambda/resourceIdentifiers.js";

const identifierKeys: Readonly<
  Record<string, Readonly<Record<string, string>>>
> = {
  lambda: lambdaIdentifierKeys,
};

// Smithy binds every identifier for a canonical delete, including the
// parent of a nested resource. Compare all of them with the same saved
// values the provider uses to construct its own request.
// See ../../../refs/smithy/docs/source-2.0/spec/service-types.rst (identifier bindings).
// See ../../../refs/effect/packages/effect/src/Struct.ts (renameKeys).
const matchesBinding = (
  node: ResourceNode,
  input: Readonly<Record<string, unknown>>,
  members: ReadonlyArray<string>,
) =>
  Option.liftPredicate(node.outputs, Schema.is(Schema.JsonObject)).pipe(
    Option.map((outputs) =>
      Struct.renameKeys(outputs, identifierKeys[node.schema.service] ?? {}),
    ),
    Option.exists(
      (saved) =>
        Arr.isReadonlyArrayNonEmpty(members) &&
        Arr.every(
          members,
          (member) =>
            Object.hasOwn(saved, member) &&
            Record.has(input, member) &&
            Equal.equals(saved[member], input[member]),
        ),
    ),
  );

const identifies = (
  input: Readonly<Record<string, unknown>>,
  node: ResourceNode,
) => {
  const identifiers = node.schema.primaryIdentifier ?? [];
  const outputs = node.outputs;

  return (
    Schema.is(Schema.JsonObject)(outputs) &&
    Arr.isReadonlyArrayNonEmpty(identifiers) &&
    Arr.every(identifiers, (path) => {
      const [root, field, ...rest] =
        JsonPointer.parseUriFragment(`#${path}`) ?? [];
      return (
        root === "properties" &&
        rest.length === 0 &&
        Object.hasOwn(outputs, field) &&
        Record.has(input, field) &&
        Equal.equals(outputs[field], input[field])
      );
    })
  );
};

/**
 * CloudFormation names IAM permissions by service and action. Some services
 * use the HTTP method for the action. Several resource types can share a
 * permission, so the saved primary identifier still has to select one instance.
 *
 * @see ../../../refs/cloudformation-resource-schema/README.md (handlers and primaryIdentifier)
 * @see ../../../refs/effect/packages/effect/src/Array.ts (groupBy)
 */
export const awsDeletionPolicyLayer = Layer.sync(AwsRequestFilter, () => {
  const entries: ReadonlyArray<{
    readonly resourceType: ResourceType;
    readonly deletePermissions: ReadonlyArray<string>;
  }> = Record.values(awsManagementCatalog);
  const permissions = Arr.groupBy(
    Arr.flatMap(entries, ({ resourceType, deletePermissions }) =>
      Arr.map(deletePermissions, (permission) => ({
        permission,
        resourceType,
      })),
    ),
    ({ permission }) => permission,
  );

  return ({ service, operation, input }) => {
    const candidates = Option.liftPredicate(
      service,
      (value) => "signingName" in value,
    ).pipe(
      Option.flatMap(({ signingName }) =>
        Record.get(permissions, `${signingName}:${operation.name}`).pipe(
          Option.orElse(() =>
            Record.get(permissions, `${signingName}:${operation.method}`),
          ),
        ),
      ),
      Option.getOrElse(() => []),
    );

    const modeled = Option.fromUndefinedOr(operation.resourceDelete).pipe(
      Option.map(
        ({ resource, members }) =>
          (node: ResourceNode) =>
            node.schema.provider === "aws" &&
            "signingName" in service &&
            node.schema.service === service.signingName &&
            node.schema.resource === Str.toLowerCase(resource) &&
            matchesBinding(node, input, members),
      ),
    );
    return ResourceDeletionPolicy.checkRequest(
      Option.orElse(modeled, () =>
        Option.liftPredicate(
          candidates,
          (types) =>
            operation.method === "DELETE" || Arr.isReadonlyArrayNonEmpty(types),
        ).pipe(
          Option.map(
            (types) => (node: ResourceNode) =>
              Arr.some(
                types,
                ({ resourceType }) =>
                  resourceType.provider === node.schema.provider &&
                  resourceType.service === node.schema.service &&
                  resourceType.resource === node.schema.resource,
              ) && identifies(input, node),
          ),
        ),
      ),
    );
  };
});
