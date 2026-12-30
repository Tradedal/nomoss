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
  new globalThis.RegExp("[A-Za-z0-9][A-Za-z0-9\\-_]{3,39}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[\\w]+)*:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[0-9]{12}:(\\w|\\/|-){1,1011}",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9*.-]{1,255}", "u"),
);

const IngressVpcConfiguration = Schema.Struct({
  VpcId: Schema.String.annotate({
    description: "The ID of the VPC that the VPC endpoint is used in.",
  }),
  VpcEndpointId: Schema.String.annotate({
    description:
      "The ID of the VPC endpoint that your App Runner service connects to.",
  }),
}).annotate({
  description: "The configuration of customer’s VPC and related VPC endpoint",
  identifier: "IngressVpcConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  VpcIngressConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer-provided Vpc Ingress Connection name.",
    }).check(
      Schema.isMinCodePoints(4),
      Schema.isMaxCodePoints(40),
      resourcePattern_1,
    ),
  ),
  ServiceArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the service.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1011),
    resourcePattern_2,
  ),
  IngressVpcConfiguration: IngressVpcConfiguration,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSVpcIngressConnectionProps =
  typeof AWSVpcIngressConnectionPropsSchema.Type;

export const AWSVpcIngressConnectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apprunner",
    resource: "vpcingressconnection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["VpcIngressConnectionName"], ["ServiceArn"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/VpcIngressConnectionArn"],
  });

export const AWSVpcIngressConnectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVpcIngressConnectionResourceSchema,
);

export type AWSVpcIngressConnectionOutputs =
  typeof AWSVpcIngressConnectionOutputsSchema.Type;

export const AWSVpcIngressConnectionOutputsSchema = Schema.Struct({
  VpcIngressConnectionArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the VpcIngressConnection.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_2,
    ),
  ),
  DomainName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Domain name associated with the VPC Ingress Connection.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "AVAILABLE",
      "PENDING_CREATION",
      "PENDING_UPDATE",
      "PENDING_DELETION",
      "FAILED_CREATION",
      "FAILED_UPDATE",
      "FAILED_DELETION",
      "DELETED",
    ]).annotate({
      description: "The current status of the VpcIngressConnection.",
    }),
  ),
});

export type AWSVpcIngressConnectionRequest =
  typeof AWSVpcIngressConnectionRequestSchema.Type;

export const AWSVpcIngressConnectionRequestSchema = ResourceInputProperties;

/**
 * The AWSVpcIngressConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVpcIngressConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apprunner"),
  resource: Schema.tag("vpcingressconnection"),
});

/**
 * The AWSVpcIngressConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVpcIngressConnectionResource<
  Props = AWSVpcIngressConnectionProps,
> extends ResourceDeclaration<
  typeof AWSVpcIngressConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The VpcIngressConnectionArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcIngressConnectionArn() {
    return this.readOutput(
      "VpcIngressConnectionArn",
      Schema.requiredKey(
        AWSVpcIngressConnectionOutputsSchema.fields.VpcIngressConnectionArn,
      ),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      Schema.requiredKey(
        AWSVpcIngressConnectionOutputsSchema.fields.DomainName,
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
      Schema.requiredKey(AWSVpcIngressConnectionOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVpcIngressConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSVpcIngressConnectionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVpcIngressConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVpcIngressConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVpcIngressConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcIngressConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVpcIngressConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVpcIngressConnectionResource(fields);
}

/**
 * The AWSVpcIngressConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVpcIngressConnection = Effect.fn("AWSVpcIngressConnection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVpcIngressConnectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSVpcIngressConnectionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVpcIngressConnectionResourceTypeSchema,
      {
        propsSchema: AWSVpcIngressConnectionPropsSchema,
        requestSchema: AWSVpcIngressConnectionRequestSchema,
        outputsSchema: AWSVpcIngressConnectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVpcIngressConnectionResource =
      createAWSVpcIngressConnectionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
