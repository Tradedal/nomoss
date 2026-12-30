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
  new globalThis.RegExp("\\d+.\\d+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[0-9a-zA-Z_\\-:\\/]+$", "u"),
);

const RemediationTypes = Schema.Array(
  Schema.Literal("INHERITANCE_DRIFT"),
).annotate({ identifier: "RemediationTypes" });

const Tag = Schema.Struct({
  Key: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  Value: Schema.optionalKey(Schema.String.check(Schema.isMaxCodePoints(256))),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Manifest: Schema.Json.annotate({ expected: "JSON value" }),
  Version: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(10),
    resourcePattern_1,
  ),
  RemediationTypes: Schema.optionalKey(RemediationTypes),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

const LandingZoneStatus = Schema.Literals([
  "ACTIVE",
  "PROCESSING",
  "FAILED",
]).annotate({ identifier: "LandingZoneStatus" });

const LandingZoneDriftStatus = Schema.Literals(["DRIFTED", "IN_SYNC"]).annotate(
  { identifier: "LandingZoneDriftStatus" },
);

export type AWSLandingZoneProps = typeof AWSLandingZonePropsSchema.Type;

export const AWSLandingZoneResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "controltower",
    resource: "landingzone",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/LandingZoneIdentifier"],
  },
);

export const AWSLandingZonePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLandingZoneResourceSchema,
);

export type AWSLandingZoneOutputs = typeof AWSLandingZoneOutputsSchema.Type;

export const AWSLandingZoneOutputsSchema = Schema.Struct({
  LandingZoneIdentifier: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  Status: Schema.optionalKey(LandingZoneStatus),
  LatestAvailableVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(10),
      resourcePattern_1,
    ),
  ),
  DriftStatus: Schema.optionalKey(LandingZoneDriftStatus),
});

export type AWSLandingZoneRequest = typeof AWSLandingZoneRequestSchema.Type;

export const AWSLandingZoneRequestSchema = ResourceInputProperties;

/**
 * The AWSLandingZoneResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLandingZoneResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("controltower"),
  resource: Schema.tag("landingzone"),
});

/**
 * The AWSLandingZoneResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLandingZoneResource<
  Props = AWSLandingZoneProps,
> extends ResourceDeclaration<
  typeof AWSLandingZoneResourceTypeSchema.Type,
  Props
> {
  /**
   * The LandingZoneIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LandingZoneIdentifier() {
    return this.readOutput(
      "LandingZoneIdentifier",
      Schema.requiredKey(
        AWSLandingZoneOutputsSchema.fields.LandingZoneIdentifier,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLandingZoneOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSLandingZoneOutputsSchema.fields.Status),
    );
  }
  /**
   * The LatestAvailableVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestAvailableVersion() {
    return this.readOutput(
      "LatestAvailableVersion",
      Schema.requiredKey(
        AWSLandingZoneOutputsSchema.fields.LatestAvailableVersion,
      ),
    );
  }
  /**
   * The DriftStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DriftStatus() {
    return this.readOutput(
      "DriftStatus",
      Schema.requiredKey(AWSLandingZoneOutputsSchema.fields.DriftStatus),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLandingZoneOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLandingZoneOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLandingZoneDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLandingZoneDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLandingZoneResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLandingZoneResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLandingZoneResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLandingZoneResource(fields);
}

/**
 * The AWSLandingZone function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLandingZone = Effect.fn("AWSLandingZone")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLandingZoneProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLandingZonePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLandingZoneResourceTypeSchema,
    {
      propsSchema: AWSLandingZonePropsSchema,
      requestSchema: AWSLandingZoneRequestSchema,
      outputsSchema: AWSLandingZoneOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLandingZoneResource = createAWSLandingZoneDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
