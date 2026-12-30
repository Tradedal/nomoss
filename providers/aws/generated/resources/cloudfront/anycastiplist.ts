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
  new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
);

const IpAddressType = Schema.Literals(["ipv4", "dualstack"]).annotate({
  identifier: "IpAddressType",
});

const IpamCidrConfig = Schema.Struct({
  Cidr: Schema.String.annotate({
    description:
      "The CIDR that specifies the IP address range for this IPAM configuration.",
  }),
  IpamPoolArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the IPAM pool that the CIDR block is assigned to.",
  }),
}).annotate({
  description:
    "Configuration for an IPAM CIDR that defines a specific IP address range, IPAM pool, and associated Anycast IP address.",
  identifier: "IpamCidrConfig",
});

const IpamCidrConfigs = Schema.Array(IpamCidrConfig).annotate({
  identifier: "IpamCidrConfigs",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string that contains ``Tag`` key.\n The string length should be between 1 and 128 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string that contains an optional ``Tag`` value.\n The string length should be between 0 and 256 characters. Valid characters include ``a-z``, ``A-Z``, ``0-9``, space, and the special characters ``_ - . : / = + @``.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
}).annotate({
  description: "A complex type that contains ``Tag`` key and ``Tag`` value.",
  identifier: "Tag",
});

const Tags = Schema.Struct({
  Items: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "A complex type that contains ``Tag`` elements.",
    }),
  ),
}).annotate({
  description: "A complex type that contains zero or more ``Tag`` elements.",
  identifier: "Tags",
});

const ResourceInputProperties = Schema.Struct({
  IpCount: Schema.Number.annotate({
    description: "The number of IP addresses in the Anycast static IP list.",
  }).check(Schema.isInt()),
  IpAddressType: Schema.optionalKey(IpAddressType),
  IpamCidrConfigs: Schema.optionalKey(IpamCidrConfigs),
  Name: Schema.String.annotate({
    description: "The name of the Anycast static IP list.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  Tags: Schema.optionalKey(Tags),
});

const IpamCidrConfigResult = Schema.Struct({
  Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CIDR that specifies the IP address range for this IPAM configuration.",
    }),
  ),
  IpamPoolArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the IPAM pool that the CIDR block is assigned to.",
    }),
  ),
  AnycastIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The specified Anycast IP address allocated from the IPAM pool for this CIDR configuration.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current status of the IPAM CIDR configuration.",
    }),
  ),
}).annotate({
  description:
    "The result for the IPAM CIDR that defines a specific IP address range, IPAM pool, and associated Anycast IP address.",
  identifier: "IpamCidrConfigResult",
});

const IpamCidrConfigResults = Schema.Array(IpamCidrConfigResult).annotate({
  identifier: "IpamCidrConfigResults",
});

const AnycastIpList = Schema.Struct({
  AnycastIps: Schema.Array(Schema.String).annotate({
    description:
      "The static IP addresses that are allocated to the Anycast static IP list.",
  }),
  Arn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the Anycast static IP list.",
  }),
  Id: Schema.String.annotate({
    description: "The ID of the Anycast static IP list.",
  }),
  IpCount: Schema.Number.annotate({
    description: "The number of IP addresses in the Anycast static IP list.",
  }).check(Schema.isInt()),
  IpAddressType: Schema.optionalKey(IpAddressType),
  IpamCidrConfigResults: Schema.optionalKey(IpamCidrConfigResults),
  LastModifiedTime: Schema.String.annotate({
    description: "The last time the Anycast static IP list was modified.",
    format: "date-time",
  }),
  Name: Schema.String.annotate({
    description: "The name of the Anycast static IP list.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
  Status: Schema.String.annotate({
    description:
      "The status of the Anycast static IP list. Valid values: ``Deployed``, ``Deploying``, or ``Failed``.",
  }),
}).annotate({
  description:
    "An Anycast static IP list. For more information, see [Request Anycast static IPs to use for allowlisting](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/request-static-ips.html) in the *Amazon CloudFront Developer Guide*.",
  identifier: "AnycastIpList",
});

export type AWSAnycastIpListProps = typeof AWSAnycastIpListPropsSchema.Type;

export const AWSAnycastIpListResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudfront",
    resource: "anycastiplist",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IpCount"], ["Name"], ["Tags"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSAnycastIpListPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAnycastIpListResourceSchema,
);

export type AWSAnycastIpListOutputs = typeof AWSAnycastIpListOutputsSchema.Type;

export const AWSAnycastIpListOutputsSchema = Schema.Struct({
  AnycastIpList: Schema.optionalKey(AnycastIpList),
  ETag: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  IpamCidrConfigResults: Schema.optionalKey(IpamCidrConfigResults),
});

export type AWSAnycastIpListRequest = typeof AWSAnycastIpListRequestSchema.Type;

export const AWSAnycastIpListRequestSchema = ResourceInputProperties;

/**
 * The AWSAnycastIpListResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAnycastIpListResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudfront"),
  resource: Schema.tag("anycastiplist"),
});

/**
 * The AWSAnycastIpListResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAnycastIpListResource<
  Props = AWSAnycastIpListProps,
> extends ResourceDeclaration<
  typeof AWSAnycastIpListResourceTypeSchema.Type,
  Props
> {
  /**
   * The AnycastIpList getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AnycastIpList() {
    return this.readOutput(
      "AnycastIpList",
      Schema.requiredKey(AWSAnycastIpListOutputsSchema.fields.AnycastIpList),
    );
  }
  /**
   * The ETag getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ETag() {
    return this.readOutput(
      "ETag",
      Schema.requiredKey(AWSAnycastIpListOutputsSchema.fields.ETag),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAnycastIpListOutputsSchema.fields.Id),
    );
  }
  /**
   * The IpamCidrConfigResults getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamCidrConfigResults() {
    return this.readOutput(
      "IpamCidrConfigResults",
      Schema.requiredKey(
        AWSAnycastIpListOutputsSchema.fields.IpamCidrConfigResults,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAnycastIpListOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAnycastIpListOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAnycastIpListDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAnycastIpListDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAnycastIpListResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAnycastIpListResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAnycastIpListResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAnycastIpListResource(fields);
}

/**
 * The AWSAnycastIpList function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAnycastIpList = Effect.fn("AWSAnycastIpList")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAnycastIpListProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAnycastIpListPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAnycastIpListResourceTypeSchema,
      {
        propsSchema: AWSAnycastIpListPropsSchema,
        requestSchema: AWSAnycastIpListRequestSchema,
        outputsSchema: AWSAnycastIpListOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAnycastIpListResource =
      createAWSAnycastIpListDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
