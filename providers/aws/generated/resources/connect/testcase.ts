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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/test-case\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-z]{2}(-[a-z]+){1,2}(-[0-9])?", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const EntryPoint = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.Literals(["VOICE_CALL", "CHAT"]).annotate({
      description: "The type of the Entry Point",
    }),
  ),
  VoiceCallEntryPointParameters: Schema.optionalKey(
    Schema.Struct({
      DestinationPhoneNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: "The destination phonenumber of the EntryPoint",
        }),
      ),
      FlowId: Schema.optionalKey(
        Schema.String.annotate({
          description: "The flow id used for the TestCase",
        }),
      ),
      SourcePhoneNumber: Schema.optionalKey(
        Schema.String.annotate({
          description: "The source phonenumber of the EntryPoint",
        }),
      ),
    }).annotate({
      description: "The voice call entry point parameters for the test case",
    }),
  ),
  ChatEntryPointParameters: Schema.optionalKey(
    Schema.Struct({
      FlowId: Schema.optionalKey(
        Schema.String.annotate({
          description: "The flow id used for the TestCase",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
      ),
    }).annotate({
      description: "The chat entry point parameters for the test case",
    }),
  ),
}).annotate({
  description: "The Entry Point associated with the test case",
  identifier: "EntryPoint",
});

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  Name: Schema.String.annotate({
    description: "The name of the test case.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_3,
  ),
  Content: Schema.String.annotate({
    description: "The content of the test case.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256000)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the test case.",
    }).check(Schema.isMaxCodePoints(500), resourcePattern_3),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["SAVED", "PUBLISHED"]).annotate({
      description: "The status of the test case.",
    }),
  ),
  InitializationData: Schema.optionalKey(
    Schema.String.annotate({
      description: "The initialization data of the test case.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256000)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "One or more tags." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  EntryPoint: Schema.optionalKey(EntryPoint),
});

const Timestamp = Schema.Number.annotate({
  description: "A epoch time stamp field used for test case operations.",
}).check(
  Schema.isFinite().annotate({
    expected: "a finite number",
    identifier: "Timestamp",
  }),
);

export type AWSTestCaseProps = typeof AWSTestCasePropsSchema.Type;

export const AWSTestCaseResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connect",
  resource: "testcase",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/TestCaseArn"],
});

export const AWSTestCasePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTestCaseResourceSchema,
);

export type AWSTestCaseOutputs = typeof AWSTestCaseOutputsSchema.Type;

export const AWSTestCaseOutputsSchema = Schema.Struct({
  TestCaseArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the test case.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(500),
      resourcePattern_4,
    ),
  ),
  LastModifiedRegion: Schema.optionalKey(
    Schema.String.annotate({ description: "Last modified region." }).check(
      resourcePattern_5,
    ),
  ),
  LastModifiedTime: Schema.optionalKey(Timestamp),
});

export type AWSTestCaseRequest = typeof AWSTestCaseRequestSchema.Type;

export const AWSTestCaseRequestSchema = ResourceInputProperties;

/**
 * The AWSTestCaseResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTestCaseResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("testcase"),
});

/**
 * The AWSTestCaseResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTestCaseResource<
  Props = AWSTestCaseProps,
> extends ResourceDeclaration<
  typeof AWSTestCaseResourceTypeSchema.Type,
  Props
> {
  /**
   * The TestCaseArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TestCaseArn() {
    return this.readOutput(
      "TestCaseArn",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.TestCaseArn),
    );
  }
  /**
   * The LastModifiedRegion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedRegion() {
    return this.readOutput(
      "LastModifiedRegion",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.LastModifiedRegion),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSTestCaseOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTestCaseOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTestCaseOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTestCaseDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTestCaseDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTestCaseResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTestCaseResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTestCaseResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTestCaseResource(fields);
}

/**
 * The AWSTestCase function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTestCase = Effect.fn("AWSTestCase")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTestCaseProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTestCasePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTestCaseResourceTypeSchema,
    {
      propsSchema: AWSTestCasePropsSchema,
      requestSchema: AWSTestCaseRequestSchema,
      outputsSchema: AWSTestCaseOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTestCaseResource = createAWSTestCaseDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
