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
    "^arn:[a-z0-9-]+:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):browser\\/aws\\.browser\\.v1$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^aws\\.browser\\.v1$", "u"),
);

const ResourceInputProperties = Schema.Record(Schema.String, Schema.Never);

export type AWSBrowserProps = typeof AWSBrowserPropsSchema.Type;

export const AWSBrowserResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrockagentcore",
  resource: "browser",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/BrowserArn"],
});

export const AWSBrowserPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBrowserResourceSchema,
);

export type AWSBrowserOutputs = typeof AWSBrowserOutputsSchema.Type;

export const AWSBrowserOutputsSchema = Schema.Struct({
  BrowserArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the browser.",
    }).check(resourcePattern_1),
  ),
  BrowserId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the browser.",
    }).check(resourcePattern_2),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the browser." }),
  ),
  Status: Schema.optionalKey(
    Schema.Literal("READY").annotate({
      description: "The current status of the browser.",
    }),
  ),
});

export type AWSBrowserRequest = typeof AWSBrowserRequestSchema.Type;

export const AWSBrowserRequestSchema = ResourceInputProperties;

/**
 * The AWSBrowserResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBrowserResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("browser"),
});

/**
 * The AWSBrowserResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBrowserResource<
  Props = AWSBrowserProps,
> extends ResourceDeclaration<typeof AWSBrowserResourceTypeSchema.Type, Props> {
  /**
   * The BrowserArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BrowserArn() {
    return this.readOutput(
      "BrowserArn",
      Schema.requiredKey(AWSBrowserOutputsSchema.fields.BrowserArn),
    );
  }
  /**
   * The BrowserId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BrowserId() {
    return this.readOutput(
      "BrowserId",
      Schema.requiredKey(AWSBrowserOutputsSchema.fields.BrowserId),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSBrowserOutputsSchema.fields.Name),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSBrowserOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBrowserOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSBrowserOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBrowserDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBrowserDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBrowserResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBrowserResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBrowserResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBrowserResource(fields);
}

/**
 * The AWSBrowser function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBrowser = Effect.fn("AWSBrowser")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBrowserProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBrowserPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBrowserResourceTypeSchema,
    {
      propsSchema: AWSBrowserPropsSchema,
      requestSchema: AWSBrowserRequestSchema,
      outputsSchema: AWSBrowserOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBrowserResource = createAWSBrowserDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
