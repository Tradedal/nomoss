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
  new globalThis.RegExp("(?!^[0-9]+$)([a-zA-Z0-9-_' ']+)", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[-.a-z0-9]{1,63}:[-.a-z0-9]{1,63}:[-.a-z0-9]{0,63}:[-.a-z0-9]{0,63}:[^/].{0,1023}",
    "u",
  ),
);

const ResourceName = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp (?!^[0-9]+$)([a-zA-Z0-9-_' ']+)",
    identifier: "ResourceName",
  }),
);

const HostedZoneId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(32).annotate({
    expected: "a string with at most 32 code points",
    identifier: "HostedZoneId",
  }),
);

const ResourceArn = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp arn:[-.a-z0-9]{1,63}:[-.a-z0-9]{1,63}:[-.a-z0-9]{0,63}:[-.a-z0-9]{0,63}:[^/].{0,1023}",
    identifier: "ResourceArn",
  }),
);

const ResourceInputProperties = Schema.Struct({
  Name: ResourceName,
  HostedZoneId: HostedZoneId,
  ResourceArn: ResourceArn,
});

const HostedZoneAssociationStatus = Schema.Literals([
  "CREATING",
  "OPERATIONAL",
  "DELETING",
]).annotate({ identifier: "HostedZoneAssociationStatus" });

export type AWSHostedZoneAssociationProps =
  typeof AWSHostedZoneAssociationPropsSchema.Type;

export const AWSHostedZoneAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "route53globalresolver",
    resource: "hostedzoneassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["HostedZoneId"], ["ResourceArn"]],
    },
    primaryIdentifier: ["/properties/HostedZoneAssociationId"],
  });

export const AWSHostedZoneAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSHostedZoneAssociationResourceSchema,
);

export type AWSHostedZoneAssociationOutputs =
  typeof AWSHostedZoneAssociationOutputsSchema.Type;

export const AWSHostedZoneAssociationOutputsSchema = Schema.Struct({
  HostedZoneAssociationId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
  ),
  HostedZoneName: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  UpdatedAt: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(HostedZoneAssociationStatus),
});

export type AWSHostedZoneAssociationRequest =
  typeof AWSHostedZoneAssociationRequestSchema.Type;

export const AWSHostedZoneAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSHostedZoneAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHostedZoneAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53globalresolver"),
  resource: Schema.tag("hostedzoneassociation"),
});

/**
 * The AWSHostedZoneAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHostedZoneAssociationResource<
  Props = AWSHostedZoneAssociationProps,
> extends ResourceDeclaration<
  typeof AWSHostedZoneAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The HostedZoneAssociationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HostedZoneAssociationId() {
    return this.readOutput(
      "HostedZoneAssociationId",
      Schema.requiredKey(
        AWSHostedZoneAssociationOutputsSchema.fields.HostedZoneAssociationId,
      ),
    );
  }
  /**
   * The HostedZoneName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HostedZoneName() {
    return this.readOutput(
      "HostedZoneName",
      Schema.requiredKey(
        AWSHostedZoneAssociationOutputsSchema.fields.HostedZoneName,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSHostedZoneAssociationOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSHostedZoneAssociationOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSHostedZoneAssociationOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSHostedZoneAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSHostedZoneAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSHostedZoneAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHostedZoneAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSHostedZoneAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHostedZoneAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHostedZoneAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHostedZoneAssociationResource(fields);
}

/**
 * The AWSHostedZoneAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHostedZoneAssociation = Effect.fn("AWSHostedZoneAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSHostedZoneAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSHostedZoneAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSHostedZoneAssociationResourceTypeSchema,
      {
        propsSchema: AWSHostedZoneAssociationPropsSchema,
        requestSchema: AWSHostedZoneAssociationRequestSchema,
        outputsSchema: AWSHostedZoneAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSHostedZoneAssociationResource =
      createAWSHostedZoneAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
