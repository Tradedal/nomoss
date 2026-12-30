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
  new globalThis.RegExp("^(?=.{1,100}$).*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^i-[\\w\\d]{8}$|^i-[\\w\\d]{17}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[A-Z][A-Z0-9]{2}", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[\\w\\d\\.-]{1,60}", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[0-9]{2}", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^arn:(.+:){2,4}.+$|^arn:(.+:){1,3}.+\\/.+$", "u"),
);

const ResourceInputAlternatives = Schema.Literals(["HANA", "SAP_ABAP"]);

const Credential = Schema.Struct({
  DatabaseName: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
  CredentialType: Schema.optionalKey(Schema.Literal("ADMIN")),
  SecretId: Schema.optionalKey(Schema.String.check(resourcePattern_1)),
}).annotate({ identifier: "Credential" });

const ResourceInputItems = Schema.Array(Credential).check(
  Schema.isMinLength(1),
);

const Instance = Schema.String.check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^i-[\\w\\d]{8}$|^i-[\\w\\d]{17}$",
    identifier: "Instance",
  }),
);

const ResourceInputItems_1 = Schema.Array(Instance).check(
  Schema.isMinLength(1),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag).annotate({
  description: "The tags of a SystemsManagerSAP application.",
});

const ResourceInputAlternatives_1 = Schema.Literals([
  "HANA",
  "HANA_NODE",
  "ABAP",
  "ASCS",
  "DIALOG",
  "WEBDISP",
  "WD",
  "ERS",
]);

const ComponentInfo = Schema.StructWithRest(
  Schema.Struct({
    ComponentType: Schema.optionalKey(ResourceInputAlternatives_1),
    Ec2InstanceId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
    Sid: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ identifier: "ComponentInfo" });

const ComponentInfo_1 = Schema.StructWithRest(
  Schema.Struct({
    ComponentType: Schema.optionalKey(ResourceInputAlternatives_1),
    Ec2InstanceId: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
    Sid: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ identifier: "ComponentInfo_1" });

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "systemsmanagersap",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Credentials"],
        ["Instances"],
        ["SapInstanceNumber"],
        ["Sid"],
        ["DatabaseArn"],
        ["ComponentsInfo"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApplicationId: Schema.String.check(resourcePattern_4),
    ApplicationType: ResourceInputAlternatives,
    Credentials: Schema.optionalKey(ResourceInputItems),
    Instances: Schema.optionalKey(ResourceInputItems_1),
    SapInstanceNumber: Schema.optionalKey(
      Schema.String.check(resourcePattern_5),
    ),
    Sid: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    DatabaseArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ARN of the SAP HANA database",
      }).check(resourcePattern_6),
    ),
    ComponentsInfo: Schema.optionalKey(
      Schema.Array(ComponentInfo)
        .annotate({
          description:
            "This is an optional parameter for component details to which the SAP ABAP application is attached, such as Web Dispatcher.",
        })
        .check(Schema.isMinLength(1)),
    ),
  }),
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the SSM-SAP application",
    }).check(resourcePattern_6),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = Schema.Struct({
  ApplicationId: Schema.String.check(resourcePattern_4),
  ApplicationType: ResourceInputAlternatives,
  Credentials: Schema.optionalKey(ResourceInputItems),
  Instances: Schema.optionalKey(ResourceInputItems_1),
  SapInstanceNumber: Schema.optionalKey(Schema.String.check(resourcePattern_5)),
  Sid: Schema.optionalKey(Schema.String.check(resourcePattern_3)),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  DatabaseArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the SAP HANA database",
    }).check(resourcePattern_6),
  ),
  ComponentsInfo: Schema.optionalKey(
    Schema.Array(ComponentInfo_1)
      .annotate({
        description:
          "This is an optional parameter for component details to which the SAP ABAP application is attached, such as Web Dispatcher.",
      })
      .check(Schema.isMinLength(1)),
  ),
});

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("systemsmanagersap"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
