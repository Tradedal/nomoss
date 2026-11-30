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

export interface AWSApiDestinationProps {
  readonly Name?: string;
  readonly Description?: string;
  readonly ConnectionArn: string;
  readonly InvocationRateLimitPerSecond?: number;
  readonly InvocationEndpoint: string;
  readonly HttpMethod:
    | "GET"
    | "HEAD"
    | "POST"
    | "OPTIONS"
    | "PUT"
    | "DELETE"
    | "PATCH";
}

export const AWSApiDestinationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "events",
    resource: "apidestination",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSApiDestinationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "Name of the apiDestination." })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
          ).annotate({
            expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
          }),
        ),
    ),
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      ),
    ),
    ConnectionArn: Schema.String.annotate({
      description: "The arn of the connection.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
      }),
    ),
    InvocationRateLimitPerSecond: Schema.optionalKey(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    InvocationEndpoint: Schema.String.annotate({
      description: "Url endpoint to invoke.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
      }),
    ),
    HttpMethod: Schema.Literals([
      "GET",
      "HEAD",
      "POST",
      "OPTIONS",
      "PUT",
      "DELETE",
      "PATCH",
    ]),
  }),
  AWSApiDestinationResourceSchema,
);

export interface AWSApiDestinationOutputs {
  readonly Arn?: string;
  readonly ArnForPolicy?: string;
  readonly Name?: string;
}

export const AWSApiDestinationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The arn of the api destination.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
      }),
    ),
  ),
  ArnForPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The arn of the api destination to be used in IAM policies.",
    }).check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the apiDestination." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
        ).annotate({
          expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
        }),
      ),
  ),
});

export interface AWSApiDestinationRequest {
  readonly Name?: string;
  readonly Description?: string;
  readonly ConnectionArn: string;
  readonly InvocationRateLimitPerSecond?: number;
  readonly InvocationEndpoint: string;
  readonly HttpMethod:
    | "GET"
    | "HEAD"
    | "POST"
    | "OPTIONS"
    | "PUT"
    | "DELETE"
    | "PATCH";
}

export const AWSApiDestinationRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "Name of the apiDestination." })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("[\\.\\-_A-Za-z0-9]+", "u"),
        ).annotate({
          expected: "a string matching the RegExp [\\.\\-_A-Za-z0-9]+",
        }),
      ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  ConnectionArn: Schema.String.annotate({
    description: "The arn of the connection.",
  }).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
    }),
  ),
  InvocationRateLimitPerSecond: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
  InvocationEndpoint: Schema.String.annotate({
    description: "Url endpoint to invoke.",
  }).check(
    Schema.isPattern(
      new globalThis.RegExp(
        "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
        "u",
      ),
    ).annotate({
      expected:
        "a string matching the RegExp ^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
    }),
  ),
  HttpMethod: Schema.Literals([
    "GET",
    "HEAD",
    "POST",
    "OPTIONS",
    "PUT",
    "DELETE",
    "PATCH",
  ]),
});

/**
 * The AWSApiDestinationRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSApiDestinationRelationshipIssues = [];

export const AWSApiDestinationResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("events"),
  resource: Schema.Literal("apidestination"),
});

/**
 * The AWSApiDestinationResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSApiDestinationResource<
  Props = AWSApiDestinationProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "events";
  readonly resource: "apidestination";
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
        service: "events",
        resource: "apidestination",
      },
    });
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSApiDestinationOutputs>["Arn"] {
    const value: Required<AWSApiDestinationOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSApiDestinationOutputsSchema.fields.Arn),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ArnForPolicy(): Required<AWSApiDestinationOutputs>["ArnForPolicy"] {
    const value: Required<AWSApiDestinationOutputs>["ArnForPolicy"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ArnForPolicy",
        Schema.requiredKey(AWSApiDestinationOutputsSchema.fields.ArnForPolicy),
      );
    return value;
  }

  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Name(): Required<AWSApiDestinationOutputs>["Name"] {
    const value: Required<AWSApiDestinationOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSApiDestinationOutputsSchema.fields.Name),
      );
    return value;
  }
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSApiDestinationDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiDestinationResource<Props> {
  const resource: AWSApiDestinationResource<Props> =
    new AWSApiDestinationResource<Props>(key, props, binding);

  return resource;
}

/**
 * The AWSApiDestination resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSApiDestination = Effect.fn("AWSApiDestination")(
  function* (input: { logicalId: string; props: AWSApiDestinationProps }) {
    const graph = yield* ResourceGraphBuilder;

    const key: ResourceKey = { logicalId: input.logicalId };

    const declaration = yield* graph.resource(key);

    const props = yield* Schema.decodeEffect(AWSApiDestinationPropsSchema)(
      input.props,
    );

    yield* declaration.registerEntity(AWSApiDestinationResourceTypeSchema, {
      propsSchema: AWSApiDestinationPropsSchema,
      requestSchema: AWSApiDestinationRequestSchema,
      outputsSchema: AWSApiDestinationOutputsSchema,
      props,
    });

    const resource: AWSApiDestinationResource =
      createAWSApiDestinationDeclaration(key, props, declaration.outputs);

    return resource;
  },
);
