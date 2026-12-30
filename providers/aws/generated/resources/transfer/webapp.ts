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
  new globalThis.RegExp(
    "^arn:[\\w-]+:sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[\\w-]+:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:[a-z-]+:iam::[0-9]{12}:role[:/]\\S+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-f]{8,17}$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^vpc-[0-9a-f]{8,17}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-f]{8,17}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("arn:.*", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^webapp-([0-9a-f]{17})$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^vpce-[0-9a-f]{8,17}$", "u"),
);

const IdentityProviderDetails = Schema.Struct({
  ApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_1,
    ),
  ),
  InstanceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the IAM Identity Center used for the web app.",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_2,
    ),
  ),
  Role: Schema.optionalKey(
    Schema.String.annotate({
      description: "The IAM role in IAM Identity Center used for the web app.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_3,
    ),
  ),
}).annotate({
  description:
    "You can provide a structure that contains the details for the identity provider to use with your web app.",
  identifier: "IdentityProviderDetails",
});

const Vpc = Schema.Struct({
  SubnetIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(15),
        Schema.isMaxCodePoints(24),
        resourcePattern_4,
      ),
    ).check(Schema.isMaxLength(10)),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12),
      Schema.isMaxCodePoints(21),
      resourcePattern_5,
    ),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(11),
        Schema.isMaxCodePoints(20),
        resourcePattern_6,
      ),
    ).check(Schema.isMaxLength(10)),
  ),
  IpAddressType: Schema.optionalKey(
    Schema.Literals(["IPV4", "DUALSTACK"]).annotate({
      description:
        "The IP address type for the VPC endpoint used by the web app.",
    }),
  ),
}).annotate({
  description:
    "You can provide a structure that contains the details for the VPC endpoint to use with your web app.",
  identifier: "Vpc",
});

const EndpointDetails = Schema.Struct({
  Vpc: Schema.optionalKey(Vpc),
}).annotate({ identifier: "EndpointDetails" });

const WebAppUnits = Schema.Union(
  [
    Schema.Struct({
      Provisioned: Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
    }).annotate({
      title: "Provisioned",
      description:
        "A union that contains the value for number of concurrent connections or the user sessions on your web app.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "WebAppUnits" });

const WebAppCustomization = Schema.Struct({
  Title: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies a title to display on the web app.",
    }).check(Schema.isMaxCodePoints(100)),
  ),
  LogoFile: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies a logo to display on the web app.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(51200)),
  ),
  FaviconFile: Schema.optionalKey(
    Schema.String.annotate({
      description: "Specifies a favicon to display in the browser tab.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(20960)),
  ),
}).annotate({ identifier: "WebAppCustomization" });

const WebAppEndpointPolicy = Schema.Literals(["STANDARD", "FIPS"]).annotate({
  identifier: "WebAppEndpointPolicy",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "Key-value pair that can be used to group and search for web apps.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  IdentityProviderDetails: IdentityProviderDetails,
  EndpointDetails: Schema.optionalKey(EndpointDetails),
  AccessEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AccessEndpoint is the URL that you provide to your users for them to interact with the Transfer Family web app. You can specify a custom URL or use the default value.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  WebAppUnits: Schema.optionalKey(WebAppUnits),
  WebAppCustomization: Schema.optionalKey(WebAppCustomization),
  WebAppEndpointPolicy: Schema.optionalKey(WebAppEndpointPolicy),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Key-value pairs that can be used to group and search for web apps.",
      })
      .check(Schema.isMaxLength(50)),
  ),
});

export type AWSWebAppProps = typeof AWSWebAppPropsSchema.Type;

export const AWSWebAppResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "transfer",
  resource: "webapp",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["WebAppEndpointPolicy"],
      ["IdentityProviderDetails", "InstanceArn"],
      ["EndpointDetails", "Vpc", "VpcId"],
      ["EndpointDetails", "Vpc", "SecurityGroupIds"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSWebAppPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSWebAppResourceSchema,
);

export type AWSWebAppOutputs = typeof AWSWebAppOutputsSchema.Type;

export const AWSWebAppOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the unique Amazon Resource Name (ARN) for the web app.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(1600),
      resourcePattern_7,
    ),
  ),
  WebAppId: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the web app.",
    }).check(
      Schema.isMinCodePoints(24),
      Schema.isMaxCodePoints(24),
      resourcePattern_8,
    ),
  ),
  VpcEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(13),
      Schema.isMaxCodePoints(22),
      resourcePattern_9,
    ),
  ),
});

export type AWSWebAppRequest = typeof AWSWebAppRequestSchema.Type;

export const AWSWebAppRequestSchema = ResourceInputProperties;

/**
 * The AWSWebAppResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWebAppResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("transfer"),
  resource: Schema.tag("webapp"),
});

/**
 * The AWSWebAppResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWebAppResource<
  Props = AWSWebAppProps,
> extends ResourceDeclaration<typeof AWSWebAppResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSWebAppOutputsSchema.fields.Arn),
    );
  }
  /**
   * The WebAppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WebAppId() {
    return this.readOutput(
      "WebAppId",
      Schema.requiredKey(AWSWebAppOutputsSchema.fields.WebAppId),
    );
  }
  /**
   * The VpcEndpointId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcEndpointId() {
    return this.readOutput(
      "VpcEndpointId",
      Schema.requiredKey(AWSWebAppOutputsSchema.fields.VpcEndpointId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWebAppOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSWebAppOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWebAppDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWebAppDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSWebAppResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWebAppResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWebAppResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWebAppResource(fields);
}

/**
 * The AWSWebApp function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWebApp = Effect.fn("AWSWebApp")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWebAppProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWebAppPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWebAppResourceTypeSchema,
    {
      propsSchema: AWSWebAppPropsSchema,
      requestSchema: AWSWebAppRequestSchema,
      outputsSchema: AWSWebAppOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWebAppResource = createAWSWebAppDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
