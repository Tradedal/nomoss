// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9/_\\+=\\.:@\\-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AddressListName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(Schema.isMinLength(0), Schema.isMaxLength(200)),
  ),
});

export type AWSMailManagerAddressListProps =
  typeof AWSMailManagerAddressListPropsSchema.Type;

export const AWSMailManagerAddressListResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "mailmanageraddresslist",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["AddressListName"]],
    },
    primaryIdentifier: ["/properties/AddressListId"],
  });

export const AWSMailManagerAddressListPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMailManagerAddressListResourceSchema,
);

export type AWSMailManagerAddressListOutputs =
  typeof AWSMailManagerAddressListOutputsSchema.Type;

export const AWSMailManagerAddressListOutputsSchema = Schema.Struct({
  AddressListId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_4,
    ),
  ),
  AddressListArn: Schema.optionalKey(Schema.String),
});

export type AWSMailManagerAddressListRequest =
  typeof AWSMailManagerAddressListRequestSchema.Type;

export const AWSMailManagerAddressListRequestSchema = ResourceInputProperties;

/**
 * The AWSMailManagerAddressListResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMailManagerAddressListResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ses"),
  resource: Schema.tag("mailmanageraddresslist"),
});

/**
 * The AWSMailManagerAddressListResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMailManagerAddressListResource<
  Props = AWSMailManagerAddressListProps,
> extends ResourceDeclaration<
  typeof AWSMailManagerAddressListResourceTypeSchema.Type,
  Props
> {
  /**
   * The AddressListId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AddressListId() {
    return this.readOutput(
      "AddressListId",
      Schema.requiredKey(
        AWSMailManagerAddressListOutputsSchema.fields.AddressListId,
      ),
    );
  }
  /**
   * The AddressListArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AddressListArn() {
    return this.readOutput(
      "AddressListArn",
      Schema.requiredKey(
        AWSMailManagerAddressListOutputsSchema.fields.AddressListArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSMailManagerAddressListOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMailManagerAddressListOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMailManagerAddressListDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMailManagerAddressListDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMailManagerAddressListResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMailManagerAddressListResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMailManagerAddressListResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMailManagerAddressListResource(fields);
}

/**
 * The AWSMailManagerAddressList function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMailManagerAddressList = Effect.fn("AWSMailManagerAddressList")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSMailManagerAddressListProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSMailManagerAddressListPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSMailManagerAddressListResourceTypeSchema,
      {
        propsSchema: AWSMailManagerAddressListPropsSchema,
        requestSchema: AWSMailManagerAddressListRequestSchema,
        outputsSchema: AWSMailManagerAddressListOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSMailManagerAddressListResource =
      createAWSMailManagerAddressListDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
