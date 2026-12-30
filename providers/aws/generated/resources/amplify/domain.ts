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
  new globalThis.RegExp("[\\s\\S]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:acm:[a-z0-9-]+:\\d{12}:certificate\\/.+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("d[a-z0-9]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^$|^arn:.+:iam::\\d{12}:role.+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(((?!-)[A-Za-z0-9-]{0,62}[A-Za-z0-9])\\.)+((?!-)[A-Za-z0-9-]{1,62}[A-Za-z0-9])(\\.)?$",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
);

const CertificateSettings = Schema.Struct({
  CertificateType: Schema.optionalKey(
    Schema.Literals(["AMPLIFY_MANAGED", "CUSTOM"]),
  ),
  CustomCertificateArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_2),
  ),
}).annotate({ identifier: "CertificateSettings" });

const SubDomainSetting = Schema.Struct({
  Prefix: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
  BranchName: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("amplify"),
          resource: Schema.Literal("branch"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["BranchName"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_1,
    ),
  ]),
}).annotate({ identifier: "SubDomainSetting" });

const Certificate = Schema.Struct({
  CertificateType: Schema.optionalKey(
    Schema.Literals(["AMPLIFY_MANAGED", "CUSTOM"]),
  ),
  CertificateArn: Schema.optionalKey(Schema.String.check(resourcePattern_2)),
  CertificateVerificationDNSRecord: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
}).annotate({ identifier: "Certificate" });

const SubDomainSetting_1 = Schema.Struct({
  Prefix: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_3),
  BranchName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
}).annotate({ identifier: "SubDomainSetting_1" });

export type AWSDomainProps = typeof AWSDomainPropsSchema.Type;

export const AWSDomainResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "amplify",
  resource: "domain",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AppId"], ["DomainName"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSDomainPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AppId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("amplify"),
            resource: Schema.Literal("app"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AppId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(20),
        resourcePattern_4,
      ),
    ]),
    AutoSubDomainCreationPatterns: Schema.optionalKey(ResourceInputItems),
    AutoSubDomainIAMRole: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_5),
      ]),
    ),
    CertificateSettings: Schema.optionalKey(CertificateSettings),
    DomainName: Schema.String.check(
      Schema.isMaxCodePoints(255),
      resourcePattern_6,
    ),
    EnableAutoSubDomain: Schema.optionalKey(Schema.Boolean),
    SubDomainSettings: Schema.Array(SubDomainSetting).check(
      Schema.isMaxLength(255),
    ),
  }),
  AWSDomainResourceSchema,
);

export type AWSDomainOutputs = typeof AWSDomainOutputsSchema.Type;

export const AWSDomainOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_3),
  ),
  DomainStatus: Schema.optionalKey(Schema.String),
  StatusReason: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  CertificateRecord: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000)),
  ),
  Certificate: Schema.optionalKey(Certificate),
  UpdateStatus: Schema.optionalKey(Schema.String),
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_4,
  ),
  DomainName: Schema.String.check(
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
});

export type AWSDomainRequest = typeof AWSDomainRequestSchema.Type;

export const AWSDomainRequestSchema = Schema.Struct({
  AppId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(20),
    resourcePattern_4,
  ),
  AutoSubDomainCreationPatterns: Schema.optionalKey(ResourceInputItems),
  AutoSubDomainIAMRole: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1000), resourcePattern_5),
  ),
  CertificateSettings: Schema.optionalKey(CertificateSettings),
  DomainName: Schema.String.check(
    Schema.isMaxCodePoints(255),
    resourcePattern_6,
  ),
  EnableAutoSubDomain: Schema.optionalKey(Schema.Boolean),
  SubDomainSettings: Schema.Array(SubDomainSetting_1).check(
    Schema.isMaxLength(255),
  ),
});

/**
 * The AWSDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("amplify"),
  resource: Schema.tag("domain"),
});

/**
 * The AWSDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainResource<
  Props = AWSDomainProps,
> extends ResourceDeclaration<typeof AWSDomainResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Arn),
    );
  }
  /**
   * The DomainStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainStatus() {
    return this.readOutput(
      "DomainStatus",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.DomainStatus),
    );
  }
  /**
   * The StatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReason() {
    return this.readOutput(
      "StatusReason",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.StatusReason),
    );
  }
  /**
   * The CertificateRecord getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateRecord() {
    return this.readOutput(
      "CertificateRecord",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.CertificateRecord),
    );
  }
  /**
   * The Certificate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Certificate() {
    return this.readOutput(
      "Certificate",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Certificate),
    );
  }
  /**
   * The UpdateStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateStatus() {
    return this.readOutput(
      "UpdateStatus",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.UpdateStatus),
    );
  }
  /**
   * The AppId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AppId() {
    return this.readOutput("AppId", AWSDomainOutputsSchema.fields.AppId);
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSDomainOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainResource(fields);
}

/**
 * The AWSDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomain = Effect.fn("AWSDomain")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainResourceTypeSchema,
    {
      propsSchema: AWSDomainPropsSchema,
      requestSchema: AWSDomainRequestSchema,
      outputsSchema: AWSDomainOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainResource = createAWSDomainDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
