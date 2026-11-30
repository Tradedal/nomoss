// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface Tag {
  readonly Key: string;
  readonly Value: string;
}

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string used to identify this tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(?!aws:)[ a-zA-Z+-=._:/]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(?!aws:)[ a-zA-Z+-=._:/]+$",
      }),
    ),
  Value: Schema.String.annotate({
    description:
      "A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.",
  })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\s\\w+-=\\.:/@]*$",
      }),
    ),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this Domain Name.",
  identifier: "Tag",
});

type Tags = ReadonlyArray<Tag>;

const Tags = Schema.Array(Tag)
  .annotate({
    description:
      "An arbitrary set of tags (key-value pairs) for this Domain Name.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

export interface AWSDomainNameProps {
  readonly DomainName: string;
  readonly Description?: string;
  readonly CertificateArn: string;
  readonly Tags?: Tags;
}

export const AWSDomainNameResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "domainname",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"], ["CertificateArn"]],
  },
  primaryIdentifier: ["/properties/DomainName"],
});

export const AWSDomainNamePropsSchema = annotateResourceSchema(
  Schema.Struct({
    DomainName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(253).annotate({
          expected: "a string with at most 253 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$",
        }),
      ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
    CertificateArn: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:[a-z-]*:acm:[a-z0-9-]*:\\d{12}:certificate\\/[0-9A-Za-z_/-]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:[a-z-]*:acm:[a-z0-9-]*:\\d{12}:certificate\\/[0-9A-Za-z_/-]*$",
        }),
      ),
    Tags: Schema.optionalKey(Tags),
  }),
  AWSDomainNameResourceSchema,
);

export interface AWSDomainNameOutputs {
  readonly AppSyncDomainName?: string;
  readonly HostedZoneId?: string;
  readonly DomainNameArn?: string;
  readonly DomainName: string;
}

export const AWSDomainNameOutputsSchema = Schema.Struct({
  AppSyncDomainName: Schema.optionalKey(Schema.String),
  HostedZoneId: Schema.optionalKey(Schema.String),
  DomainNameArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the Domain Name.",
    }),
  ),
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$",
      }),
    ),
});

export interface AWSDomainNameRequest {
  readonly DomainName: string;
  readonly Description?: string;
  readonly CertificateArn: string;
  readonly Tags?: Tags;
}

export const AWSDomainNameRequestSchema = Schema.Struct({
  DomainName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(253).annotate({
        expected: "a string with at most 253 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(\\*[a-z\\d-]*\\.)?([a-z\\d-]+\\.)+[a-z\\d-]+$",
      }),
    ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CertificateArn: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:[a-z-]*:acm:[a-z0-9-]*:\\d{12}:certificate\\/[0-9A-Za-z_/-]*$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:[a-z-]*:acm:[a-z0-9-]*:\\d{12}:certificate\\/[0-9A-Za-z_/-]*$",
      }),
    ),
  Tags: Schema.optionalKey(Tags),
});

/**
 * The AWSDomainNameRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDomainNameRelationshipIssues = [];

export const AWSDomainNameResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("domainname"),
});

/**
 * The AWSDomainNameResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSDomainNameResource<
  Props = AWSDomainNameProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "domainname";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "appsync",
        resource: "domainname",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get AppSyncDomainName(): Required<AWSDomainNameOutputs>["AppSyncDomainName"] {
    const value: Required<AWSDomainNameOutputs>["AppSyncDomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "AppSyncDomainName",
        Schema.requiredKey(AWSDomainNameOutputsSchema.fields.AppSyncDomainName),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get HostedZoneId(): Required<AWSDomainNameOutputs>["HostedZoneId"] {
    const value: Required<AWSDomainNameOutputs>["HostedZoneId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "HostedZoneId",
        Schema.requiredKey(AWSDomainNameOutputsSchema.fields.HostedZoneId),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DomainNameArn(): Required<AWSDomainNameOutputs>["DomainNameArn"] {
    const value: Required<AWSDomainNameOutputs>["DomainNameArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainNameArn",
        Schema.requiredKey(AWSDomainNameOutputsSchema.fields.DomainNameArn),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DomainName(): Required<AWSDomainNameOutputs>["DomainName"] {
    const value: Required<AWSDomainNameOutputs>["DomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainName",
        AWSDomainNameOutputsSchema.fields.DomainName,
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSDomainNameDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainNameResource<Props> {
  const resource: AWSDomainNameResource<Props> =
    new AWSDomainNameResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSDomainName resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDomainName = Effect.fn("AWSDomainName")(function* (input: {
  logicalId: string;
  props: AWSDomainNameProps;
}) {
  const graph = yield* ResourceGraphBuilder;

  const key: ResourceKey = { logicalId: input.logicalId };

  const declaration = yield* graph.resource(key);

  const props = yield* Schema.decodeEffect(AWSDomainNamePropsSchema)(
    input.props,
  );

  yield* declaration.registerEntity(AWSDomainNameResourceTypeSchema, {
    propsSchema: AWSDomainNamePropsSchema,
    requestSchema: AWSDomainNameRequestSchema,
    outputsSchema: AWSDomainNameOutputsSchema,
    props,
  });

  const resource: AWSDomainNameResource = createAWSDomainNameDeclaration(
    key,
    props,
    declaration.outputs,
  );

  return resource;
});
