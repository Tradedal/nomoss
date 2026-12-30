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
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?! )[\\p{L}\\p{N}\\p{Z}\\-_]*(?<! )$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\S\\s]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
    "u",
  ),
);

const InvoiceReceiver = Schema.String.check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(12),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^\\d{12}$",
    identifier: "InvoiceReceiver",
  }),
);

const Name = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^(?! )[\\p{L}\\p{N}\\p{Z}\\-_]*(?<! )$",
    identifier: "Name",
  }),
);

const Description = Schema.String.check(
  Schema.isMaxCodePoints(500),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[\\S\\s]*$",
    identifier: "Description",
  }),
);

const TaxInheritanceDisabled = Schema.Boolean.annotate({
  identifier: "TaxInheritanceDisabled",
});

const Rule = Schema.Struct({
  LinkedAccounts: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(12),
      resourcePattern_1,
    ),
  ),
}).annotate({ identifier: "Rule" });

const ResourceTag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Value: Schema.String.check(Schema.isMaxCodePoints(200)),
}).annotate({ identifier: "ResourceTag" });

const ResourceTags = Schema.Array(ResourceTag).annotate({
  identifier: "ResourceTags",
});

const ResourceInputProperties = Schema.Struct({
  InvoiceReceiver: InvoiceReceiver,
  Name: Name,
  Description: Schema.optionalKey(Description),
  TaxInheritanceDisabled: Schema.optionalKey(TaxInheritanceDisabled),
  Rule: Rule,
  ResourceTags: Schema.optionalKey(ResourceTags),
});

const InvoiceUnitArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:[a-z0-9]+:[-a-z0-9]*:[0-9]{12}:[-a-zA-Z0-9/:_]+$",
    identifier: "InvoiceUnitArn",
  }),
);

const LastModified = Schema.Number.check(
  Schema.isFinite().annotate({
    expected: "a finite number",
    identifier: "LastModified",
  }),
);

export type AWSInvoiceUnitProps = typeof AWSInvoiceUnitPropsSchema.Type;

export const AWSInvoiceUnitResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "invoicing",
    resource: "invoiceunit",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InvoiceReceiver"], ["Name"]],
    },
    primaryIdentifier: ["/properties/InvoiceUnitArn"],
  },
);

export const AWSInvoiceUnitPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInvoiceUnitResourceSchema,
);

export type AWSInvoiceUnitOutputs = typeof AWSInvoiceUnitOutputsSchema.Type;

export const AWSInvoiceUnitOutputsSchema = Schema.Struct({
  InvoiceUnitArn: Schema.optionalKey(InvoiceUnitArn),
  LastModified: Schema.optionalKey(LastModified),
});

export type AWSInvoiceUnitRequest = typeof AWSInvoiceUnitRequestSchema.Type;

export const AWSInvoiceUnitRequestSchema = ResourceInputProperties;

/**
 * The AWSInvoiceUnitResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInvoiceUnitResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("invoicing"),
  resource: Schema.tag("invoiceunit"),
});

/**
 * The AWSInvoiceUnitResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInvoiceUnitResource<
  Props = AWSInvoiceUnitProps,
> extends ResourceDeclaration<
  typeof AWSInvoiceUnitResourceTypeSchema.Type,
  Props
> {
  /**
   * The InvoiceUnitArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InvoiceUnitArn() {
    return this.readOutput(
      "InvoiceUnitArn",
      Schema.requiredKey(AWSInvoiceUnitOutputsSchema.fields.InvoiceUnitArn),
    );
  }
  /**
   * The LastModified getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModified() {
    return this.readOutput(
      "LastModified",
      Schema.requiredKey(AWSInvoiceUnitOutputsSchema.fields.LastModified),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInvoiceUnitOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInvoiceUnitOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInvoiceUnitDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInvoiceUnitDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInvoiceUnitResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInvoiceUnitResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInvoiceUnitResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInvoiceUnitResource(fields);
}

/**
 * The AWSInvoiceUnit function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInvoiceUnit = Effect.fn("AWSInvoiceUnit")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInvoiceUnitProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSInvoiceUnitPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSInvoiceUnitResourceTypeSchema,
    {
      propsSchema: AWSInvoiceUnitPropsSchema,
      requestSchema: AWSInvoiceUnitRequestSchema,
      outputsSchema: AWSInvoiceUnitOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSInvoiceUnitResource = createAWSInvoiceUnitDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
