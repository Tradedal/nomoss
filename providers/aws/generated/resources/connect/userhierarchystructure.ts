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
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent-group-level\\/[-0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/user-hierarchy-structure",
    "u",
  ),
);

const HierarchyLevelArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the hierarchy level.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent-group-level\\/[-0-9]*$",
    identifier: "HierarchyLevelArn",
  }),
);

const HierarchyLevelId = Schema.String.annotate({
  description: "The identifier of the hierarchy level.",
  identifier: "HierarchyLevelId",
});

const Name = Schema.String.annotate({
  description: "The name of the hierarchy level.",
  identifier: "Name",
});

const LevelOne = Schema.Struct({
  HierarchyLevelArn: Schema.optionalKey(HierarchyLevelArn),
  HierarchyLevelId: Schema.optionalKey(HierarchyLevelId),
  Name: Name,
}).annotate({
  description: "Information about level one.",
  identifier: "LevelOne",
});

const LevelTwo = Schema.Struct({
  HierarchyLevelArn: Schema.optionalKey(HierarchyLevelArn),
  HierarchyLevelId: Schema.optionalKey(HierarchyLevelId),
  Name: Name,
}).annotate({
  description: "Information about level two.",
  identifier: "LevelTwo",
});

const LevelThree = Schema.Struct({
  HierarchyLevelArn: Schema.optionalKey(HierarchyLevelArn),
  HierarchyLevelId: Schema.optionalKey(HierarchyLevelId),
  Name: Name,
}).annotate({
  description: "Information about level three.",
  identifier: "LevelThree",
});

const LevelFour = Schema.Struct({
  HierarchyLevelArn: Schema.optionalKey(HierarchyLevelArn),
  HierarchyLevelId: Schema.optionalKey(HierarchyLevelId),
  Name: Name,
}).annotate({
  description: "Information about level four.",
  identifier: "LevelFour",
});

const LevelFive = Schema.Struct({
  HierarchyLevelArn: Schema.optionalKey(HierarchyLevelArn),
  HierarchyLevelId: Schema.optionalKey(HierarchyLevelId),
  Name: Name,
}).annotate({
  description: "Information about level five.",
  identifier: "LevelFive",
});

const ResourceInputProperties = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_2),
  UserHierarchyStructure: Schema.optionalKey(
    Schema.Struct({
      LevelOne: Schema.optionalKey(LevelOne),
      LevelTwo: Schema.optionalKey(LevelTwo),
      LevelThree: Schema.optionalKey(LevelThree),
      LevelFour: Schema.optionalKey(LevelFour),
      LevelFive: Schema.optionalKey(LevelFive),
    }).annotate({ description: "Information about the hierarchy structure." }),
  ),
});

export type AWSUserHierarchyStructureProps =
  typeof AWSUserHierarchyStructurePropsSchema.Type;

export const AWSUserHierarchyStructureResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "userhierarchystructure",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["InstanceArn"]],
    },
    primaryIdentifier: ["/properties/UserHierarchyStructureArn"],
  });

export const AWSUserHierarchyStructurePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSUserHierarchyStructureResourceSchema,
);

export type AWSUserHierarchyStructureOutputs =
  typeof AWSUserHierarchyStructureOutputsSchema.Type;

export const AWSUserHierarchyStructureOutputsSchema = Schema.Struct({
  UserHierarchyStructureArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier of the User Hierarchy Structure.",
    }).check(resourcePattern_3),
  ),
});

export type AWSUserHierarchyStructureRequest =
  typeof AWSUserHierarchyStructureRequestSchema.Type;

export const AWSUserHierarchyStructureRequestSchema = ResourceInputProperties;

/**
 * The AWSUserHierarchyStructureResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserHierarchyStructureResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("userhierarchystructure"),
});

/**
 * The AWSUserHierarchyStructureResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserHierarchyStructureResource<
  Props = AWSUserHierarchyStructureProps,
> extends ResourceDeclaration<
  typeof AWSUserHierarchyStructureResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserHierarchyStructureArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserHierarchyStructureArn() {
    return this.readOutput(
      "UserHierarchyStructureArn",
      Schema.requiredKey(
        AWSUserHierarchyStructureOutputsSchema.fields.UserHierarchyStructureArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSUserHierarchyStructureOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSUserHierarchyStructureOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserHierarchyStructureDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserHierarchyStructureDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSUserHierarchyStructureResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserHierarchyStructureResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserHierarchyStructureResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserHierarchyStructureResource(fields);
}

/**
 * The AWSUserHierarchyStructure function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserHierarchyStructure = Effect.fn("AWSUserHierarchyStructure")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSUserHierarchyStructureProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSUserHierarchyStructurePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSUserHierarchyStructureResourceTypeSchema,
      {
        propsSchema: AWSUserHierarchyStructurePropsSchema,
        requestSchema: AWSUserHierarchyStructureRequestSchema,
        outputsSchema: AWSUserHierarchyStructureOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSUserHierarchyStructureResource =
      createAWSUserHierarchyStructureDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
