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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\u0020-\\u007E]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[^\\s@]+@[^\\s@]+\\.[^\\s@]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[\\w+=,.@-]{1,64}", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(r-[0-9a-z]{4,32})|(ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^\\d{12}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws.*:organizations::\\d{12}:account\\/o-[a-z0-9]{10,32}\\/\\d{12}",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^(o-[a-z0-9]{10,32}\\/r-[0-9a-z]{4,32}(\\/ou-[0-9a-z]{4,32}-[a-z0-9]{8,32})*(\\/\\d{12})*)\\/",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key identifier, or name, of the tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The string value that's associated with the key of the tag. You can set the value of a tag to an empty string, but you can't set the value of a tag to null.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
}).annotate({
  description:
    "A custom key-value pair associated with a resource within your organization.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({
    description:
      "A list of tags that you want to attach to the newly created account. For each tag in the list, you must specify both a tag key and a value.",
  })
  .check(Schema.isUnique());

export type AWSAccountProps = typeof AWSAccountPropsSchema.Type;

export const AWSAccountResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "organizations",
  resource: "account",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/AccountId"],
});

export const AWSAccountPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AccountName: Schema.String.annotate({
      description: "The friendly name of the member account.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(50),
      resourcePattern_2,
    ),
    Email: Schema.String.annotate({
      description:
        "The email address of the owner to assign to the new member account.",
    }).check(
      Schema.isMinCodePoints(6),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
    RoleName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of an IAM role that AWS Organizations automatically preconfigures in the new member account. Default name is OrganizationAccountAccessRole if not specified.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_4,
      ),
    ),
    ParentIds: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Union([
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("organizations"),
                resource: Schema.Literal("organization"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["RootId"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
            ResourceReferenceSchema(
              Schema.Struct({
                provider: Schema.Literal("aws"),
                service: Schema.Literal("organizations"),
                resource: Schema.Literal("organizationalunit"),
              }),
              {
                value: null,
                outputs: [
                  {
                    source: ["Id"],
                    target: [],
                  },
                ],
              },
            ).annotate({ expected: "ResourceEntity" }),
          ]),
          Schema.String.check(resourcePattern_5),
        ]),
      )
        .annotate({
          description:
            "List of parent nodes for the member account. Currently only one parent at a time is supported. Default is root.",
        })
        .check(Schema.isUnique()),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSAccountResourceSchema,
);

export type AWSAccountOutputs = typeof AWSAccountOutputsSchema.Type;

export const AWSAccountOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If the account was created successfully, the unique identifier (ID) of the new account.",
    }).check(Schema.isMaxCodePoints(12), resourcePattern_6),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["ACTIVE", "SUSPENDED", "PENDING_CLOSURE"]).annotate({
      description: "The status of the account in the organization.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.Literals([
      "PENDING_ACTIVATION",
      "ACTIVE",
      "SUSPENDED",
      "PENDING_CLOSURE",
      "CLOSED",
    ]).annotate({
      description: "The state of the account in the organization.",
    }),
  ),
  JoinedTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date the account became a part of the organization.",
    }),
  ),
  JoinedMethod: Schema.optionalKey(
    Schema.Literals(["INVITED", "CREATED"]).annotate({
      description: "The method by which the account joined the organization.",
    }),
  ),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the account.",
    }).check(resourcePattern_7),
  ),
  Paths: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_8)).annotate({
      description: "The paths in the organization where the account exists.",
    }),
  ),
});

export type AWSAccountRequest = typeof AWSAccountRequestSchema.Type;

export const AWSAccountRequestSchema = Schema.Struct({
  AccountName: Schema.String.annotate({
    description: "The friendly name of the member account.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_2,
  ),
  Email: Schema.String.annotate({
    description:
      "The email address of the owner to assign to the new member account.",
  }).check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
  RoleName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an IAM role that AWS Organizations automatically preconfigures in the new member account. Default name is OrganizationAccountAccessRole if not specified.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_4,
    ),
  ),
  ParentIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_5))
      .annotate({
        description:
          "List of parent nodes for the member account. Currently only one parent at a time is supported. Default is root.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSAccountResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAccountResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("organizations"),
  resource: Schema.tag("account"),
});

/**
 * The AWSAccountResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAccountResource<
  Props = AWSAccountProps,
> extends ResourceDeclaration<typeof AWSAccountResourceTypeSchema.Type, Props> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSAccountOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSAccountOutputsSchema.fields.Status),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSAccountOutputsSchema.fields.State),
    );
  }
  /**
   * The JoinedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get JoinedTimestamp() {
    return this.readOutput(
      "JoinedTimestamp",
      Schema.requiredKey(AWSAccountOutputsSchema.fields.JoinedTimestamp),
    );
  }
  /**
   * The JoinedMethod getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get JoinedMethod() {
    return this.readOutput(
      "JoinedMethod",
      Schema.requiredKey(AWSAccountOutputsSchema.fields.JoinedMethod),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSAccountOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Paths getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Paths() {
    return this.readOutput(
      "Paths",
      Schema.requiredKey(AWSAccountOutputsSchema.fields.Paths),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAccountOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAccountOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAccountDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAccountDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAccountResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAccountResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAccountResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAccountResource(fields);
}

/**
 * The AWSAccount function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAccount = Effect.fn("AWSAccount")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAccountProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAccountPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAccountResourceTypeSchema,
    {
      propsSchema: AWSAccountPropsSchema,
      requestSchema: AWSAccountRequestSchema,
      outputsSchema: AWSAccountOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAccountResource = createAWSAccountDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
