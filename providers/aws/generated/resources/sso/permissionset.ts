// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\w+=,.@-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[a-z]{1,5}){0,3}:sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(-?)P(?=\\d|T\\d)(?:(\\d+)Y)?(?:(\\d+)M)?(?:(\\d+)([DW]))?(?:T(?:(\\d+)H)?(?:(\\d+)M)?(?:(\\d+(?:\\.\\d+)?)S)?)?$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "[a-zA-Z0-9&amp;$@#\\/%?=~\\-_'&quot;|!:,.;*+\\[\\] \\(\\)\\{\\}]+",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:aws(-[a-z]{1,5}){0,3}:sso:::permissionSet\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/ps-[a-zA-Z0-9-./]{16}",
    "u",
  ),
);

const ManagedPolicyArn = Schema.String.annotate({
  description: "The managed policy to attach.",
}).check(
  Schema.isMinCodePoints(20),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "ManagedPolicyArn",
  }),
);

const ResourceInputItems = Schema.Array(ManagedPolicyArn).check(
  Schema.isMaxLength(25),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description:
    "The metadata that you apply to the permission set to help you categorize and organize them.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag).check(Schema.isMaxLength(50));

const CustomerManagedPolicyReference = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Path: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_2,
    ),
  ),
}).annotate({ identifier: "CustomerManagedPolicyReference" });

const ResourceInputItems_2 = Schema.Array(CustomerManagedPolicyReference).check(
  Schema.isMaxLength(25),
);

const PermissionsBoundary = Schema.Struct({
  CustomerManagedPolicyReference: Schema.optionalKey(
    CustomerManagedPolicyReference,
  ),
  ManagedPolicyArn: Schema.optionalKey(ManagedPolicyArn),
}).annotate({ identifier: "PermissionsBoundary" });

export type AWSPermissionSetProps = typeof AWSPermissionSetPropsSchema.Type;

export const AWSPermissionSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sso",
    resource: "permissionset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceArn"], ["Name"]],
    },
    primaryIdentifier: [
      "/properties/InstanceArn",
      "/properties/PermissionSetArn",
    ],
  });

export const AWSPermissionSetPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name you want to assign to this permission set.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(32),
      resourcePattern_1,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The permission set description.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(700),
        resourcePattern_3,
      ),
    ),
    InstanceArn: Schema.String.annotate({
      description: "The sso instance arn that the permission set is owned.",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_4,
    ),
    SessionDuration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The length of time that a user can be signed in to an AWS account.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(100),
        resourcePattern_5,
      ),
    ),
    RelayStateType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The relay state URL that redirect links to any service in the AWS Management Console.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(240),
        resourcePattern_6,
      ),
    ),
    ManagedPolicies: Schema.optionalKey(ResourceInputItems),
    InlinePolicy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description: "The inline policy to put in permission set.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    CustomerManagedPolicyReferences: Schema.optionalKey(ResourceInputItems_2),
    PermissionsBoundary: Schema.optionalKey(PermissionsBoundary),
  }),
  AWSPermissionSetResourceSchema,
);

export type AWSPermissionSetOutputs = typeof AWSPermissionSetOutputsSchema.Type;

export const AWSPermissionSetOutputsSchema = Schema.Struct({
  PermissionSetArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The permission set that the policy will be attached to",
    }).check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_7,
    ),
  ),
  InstanceArn: Schema.String.annotate({
    description: "The sso instance arn that the permission set is owned.",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_4,
  ),
});

export type AWSPermissionSetRequest = typeof AWSPermissionSetRequestSchema.Type;

export const AWSPermissionSetRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name you want to assign to this permission set.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(32),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The permission set description.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(700),
      resourcePattern_3,
    ),
  ),
  InstanceArn: Schema.String.annotate({
    description: "The sso instance arn that the permission set is owned.",
  }).check(
    Schema.isMinCodePoints(10),
    Schema.isMaxCodePoints(1224),
    resourcePattern_4,
  ),
  SessionDuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The length of time that a user can be signed in to an AWS account.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_5,
    ),
  ),
  RelayStateType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The relay state URL that redirect links to any service in the AWS Management Console.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(240),
      resourcePattern_6,
    ),
  ),
  ManagedPolicies: Schema.optionalKey(ResourceInputItems),
  InlinePolicy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({ description: "The inline policy to put in permission set." }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  CustomerManagedPolicyReferences: Schema.optionalKey(ResourceInputItems_2),
  PermissionsBoundary: Schema.optionalKey(PermissionsBoundary),
});

/**
 * The AWSPermissionSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPermissionSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sso"),
  resource: Schema.tag("permissionset"),
});

/**
 * The AWSPermissionSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPermissionSetResource<
  Props = AWSPermissionSetProps,
> extends ResourceDeclaration<
  typeof AWSPermissionSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The PermissionSetArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PermissionSetArn() {
    return this.readOutput(
      "PermissionSetArn",
      Schema.requiredKey(AWSPermissionSetOutputsSchema.fields.PermissionSetArn),
    );
  }
  /**
   * The InstanceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceArn() {
    return this.readOutput(
      "InstanceArn",
      AWSPermissionSetOutputsSchema.fields.InstanceArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPermissionSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPermissionSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPermissionSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPermissionSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPermissionSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPermissionSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPermissionSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPermissionSetResource(fields);
}

/**
 * The AWSPermissionSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPermissionSet = Effect.fn("AWSPermissionSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPermissionSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPermissionSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPermissionSetResourceTypeSchema,
      {
        propsSchema: AWSPermissionSetPropsSchema,
        requestSchema: AWSPermissionSetRequestSchema,
        outputsSchema: AWSPermissionSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPermissionSetResource =
      createAWSPermissionSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
