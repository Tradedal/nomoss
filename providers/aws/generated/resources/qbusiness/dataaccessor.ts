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
  new globalThis.RegExp("^[a-zA-Z0-9_][a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^qbusiness:[a-zA-Z]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:sso::[0-9]{12}:trustedTokenIssuer\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/tti-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9-]{35}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:iam::[0-9]{12}:role\\/[a-zA-Z0-9_/+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
    "u",
  ),
);

const DocumentAttributeValue = Schema.Union(
  [
    Schema.Struct({
      StringValue: Schema.String.check(Schema.isMaxCodePoints(2048)),
    }).annotate({ title: "StringValue" }),
    Schema.Struct({
      StringListValue: Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(2048),
        ),
      ),
    }).annotate({ title: "StringListValue" }),
    Schema.Struct({ LongValue: Schema.Finite }).annotate({
      title: "LongValue",
    }),
    Schema.Struct({
      DateValue: Schema.String.annotate({ format: "date-time" }),
    }).annotate({ title: "DateValue" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DocumentAttributeValue" });

const DocumentAttribute = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_1,
  ),
  Value: DocumentAttributeValue,
}).annotate({ identifier: "DocumentAttribute" });

const AttributeFilter = Schema.Struct({
  AndAllFilters: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<AttributeFilter> => AttributeFilter),
    ),
  ),
  OrAllFilters: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<AttributeFilter> => AttributeFilter),
    ),
  ),
  NotFilter: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<AttributeFilter> => AttributeFilter),
  ),
  EqualsTo: Schema.optionalKey(DocumentAttribute),
  ContainsAll: Schema.optionalKey(DocumentAttribute),
  ContainsAny: Schema.optionalKey(DocumentAttribute),
  GreaterThan: Schema.optionalKey(DocumentAttribute),
  GreaterThanOrEquals: Schema.optionalKey(DocumentAttribute),
  LessThan: Schema.optionalKey(DocumentAttribute),
  LessThanOrEquals: Schema.optionalKey(DocumentAttribute),
}).annotate({ identifier: "AttributeFilter" });

const ActionFilterConfiguration = Schema.Struct({
  DocumentAttributeFilter: AttributeFilter,
}).annotate({ identifier: "ActionFilterConfiguration" });

const ActionConfiguration = Schema.Struct({
  Action: Schema.String.check(resourcePattern_2),
  FilterConfiguration: Schema.optionalKey(ActionFilterConfiguration),
}).annotate({ identifier: "ActionConfiguration" });

const DataAccessorAuthenticationType = Schema.Literals([
  "AWS_IAM_IDC_TTI",
  "AWS_IAM_IDC_AUTH_CODE",
]).annotate({ identifier: "DataAccessorAuthenticationType" });

const DataAccessorIdcTrustedTokenIssuerConfiguration = Schema.Struct({
  IdcTrustedTokenIssuerArn: Schema.String.check(
    Schema.isMaxCodePoints(1284),
    resourcePattern_3,
  ),
}).annotate({ identifier: "DataAccessorIdcTrustedTokenIssuerConfiguration" });

const DataAccessorAuthenticationConfiguration = Schema.Union(
  [
    Schema.Struct({
      IdcTrustedTokenIssuerConfiguration:
        DataAccessorIdcTrustedTokenIssuerConfiguration,
    }).annotate({ title: "IdcTrustedTokenIssuerConfiguration" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DataAccessorAuthenticationConfiguration" });

const DataAccessorAuthenticationDetail = Schema.Struct({
  AuthenticationType: DataAccessorAuthenticationType,
  AuthenticationConfiguration: Schema.optionalKey(
    DataAccessorAuthenticationConfiguration,
  ),
  ExternalIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1000),
        resourcePattern_4,
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(1)),
  ),
}).annotate({ identifier: "DataAccessorAuthenticationDetail" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(200),
);

const AttributeFilter_1 = Schema.Struct({
  AndAllFilters: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<AttributeFilter_1> => AttributeFilter_1),
    ),
  ),
  OrAllFilters: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<AttributeFilter_1> => AttributeFilter_1),
    ),
  ),
  NotFilter: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<AttributeFilter_1> => AttributeFilter_1),
  ),
  EqualsTo: Schema.optionalKey(DocumentAttribute),
  ContainsAll: Schema.optionalKey(DocumentAttribute),
  ContainsAny: Schema.optionalKey(DocumentAttribute),
  GreaterThan: Schema.optionalKey(DocumentAttribute),
  GreaterThanOrEquals: Schema.optionalKey(DocumentAttribute),
  LessThan: Schema.optionalKey(DocumentAttribute),
  LessThanOrEquals: Schema.optionalKey(DocumentAttribute),
}).annotate({ identifier: "AttributeFilter_1" });

const ActionFilterConfiguration_1 = Schema.Struct({
  DocumentAttributeFilter: AttributeFilter_1,
}).annotate({ identifier: "ActionFilterConfiguration_1" });

const ActionConfiguration_1 = Schema.Struct({
  Action: Schema.String.check(resourcePattern_2),
  FilterConfiguration: Schema.optionalKey(ActionFilterConfiguration_1),
}).annotate({ identifier: "ActionConfiguration_1" });

export type AWSDataAccessorProps = typeof AWSDataAccessorPropsSchema.Type;

export const AWSDataAccessorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "qbusiness",
    resource: "dataaccessor",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApplicationId"], ["Principal"]],
    },
    primaryIdentifier: [
      "/properties/ApplicationId",
      "/properties/DataAccessorId",
    ],
  });

export const AWSDataAccessorPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ActionConfigurations: Schema.Array(ActionConfiguration).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(10),
    ),
    ApplicationId: Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_5,
    ),
    AuthenticationDetail: Schema.optionalKey(DataAccessorAuthenticationDetail),
    DisplayName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_4,
    ),
    Principal: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1284),
      resourcePattern_6,
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSDataAccessorResourceSchema,
);

export type AWSDataAccessorOutputs = typeof AWSDataAccessorOutputsSchema.Type;

export const AWSDataAccessorOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DataAccessorArn: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(1284), resourcePattern_7),
  ),
  DataAccessorId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_5,
    ),
  ),
  IdcApplicationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(10),
      Schema.isMaxCodePoints(1224),
      resourcePattern_8,
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_5,
  ),
});

export type AWSDataAccessorRequest = typeof AWSDataAccessorRequestSchema.Type;

export const AWSDataAccessorRequestSchema = Schema.Struct({
  ActionConfigurations: Schema.Array(ActionConfiguration_1).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10),
  ),
  ApplicationId: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(36),
    resourcePattern_5,
  ),
  AuthenticationDetail: Schema.optionalKey(DataAccessorAuthenticationDetail),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_4,
  ),
  Principal: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1284),
    resourcePattern_6,
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSDataAccessorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDataAccessorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("qbusiness"),
  resource: Schema.tag("dataaccessor"),
});

/**
 * The AWSDataAccessorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDataAccessorResource<
  Props = AWSDataAccessorProps,
> extends ResourceDeclaration<
  typeof AWSDataAccessorResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDataAccessorOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DataAccessorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataAccessorArn() {
    return this.readOutput(
      "DataAccessorArn",
      Schema.requiredKey(AWSDataAccessorOutputsSchema.fields.DataAccessorArn),
    );
  }
  /**
   * The DataAccessorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DataAccessorId() {
    return this.readOutput(
      "DataAccessorId",
      Schema.requiredKey(AWSDataAccessorOutputsSchema.fields.DataAccessorId),
    );
  }
  /**
   * The IdcApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IdcApplicationArn() {
    return this.readOutput(
      "IdcApplicationArn",
      Schema.requiredKey(AWSDataAccessorOutputsSchema.fields.IdcApplicationArn),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSDataAccessorOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSDataAccessorOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDataAccessorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDataAccessorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDataAccessorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDataAccessorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDataAccessorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDataAccessorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDataAccessorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDataAccessorResource(fields);
}

/**
 * The AWSDataAccessor function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDataAccessor = Effect.fn("AWSDataAccessor")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDataAccessorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDataAccessorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDataAccessorResourceTypeSchema,
    {
      propsSchema: AWSDataAccessorPropsSchema,
      requestSchema: AWSDataAccessorRequestSchema,
      outputsSchema: AWSDataAccessorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDataAccessorResource = createAWSDataAccessorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});

type DocumentAttributeValue =
  | {
      readonly StringValue: string;
    }
  | {
      readonly StringListValue: globalThis.ReadonlyArray<string>;
    }
  | {
      readonly LongValue: number;
    }
  | {
      readonly DateValue: string;
    };

type DocumentAttribute = {
  readonly Name: string;
  readonly Value: DocumentAttributeValue;
};

type AttributeFilter = {
  readonly AndAllFilters?: globalThis.ReadonlyArray<AttributeFilter>;
  readonly OrAllFilters?: globalThis.ReadonlyArray<AttributeFilter>;
  readonly NotFilter?: AttributeFilter;
  readonly EqualsTo?: DocumentAttribute;
  readonly ContainsAll?: DocumentAttribute;
  readonly ContainsAny?: DocumentAttribute;
  readonly GreaterThan?: DocumentAttribute;
  readonly GreaterThanOrEquals?: DocumentAttribute;
  readonly LessThan?: DocumentAttribute;
  readonly LessThanOrEquals?: DocumentAttribute;
};

type ActionFilterConfiguration = {
  readonly DocumentAttributeFilter: AttributeFilter;
};

type ActionConfiguration = {
  readonly Action: string;
  readonly FilterConfiguration?: ActionFilterConfiguration;
};

type DataAccessorAuthenticationType =
  | "AWS_IAM_IDC_TTI"
  | "AWS_IAM_IDC_AUTH_CODE";

type DataAccessorIdcTrustedTokenIssuerConfiguration = {
  readonly IdcTrustedTokenIssuerArn: string;
};

type DataAccessorAuthenticationConfiguration = {
  readonly IdcTrustedTokenIssuerConfiguration: DataAccessorIdcTrustedTokenIssuerConfiguration;
};

type DataAccessorAuthenticationDetail = {
  readonly AuthenticationType: DataAccessorAuthenticationType;
  readonly AuthenticationConfiguration?: DataAccessorAuthenticationConfiguration;
  readonly ExternalIds?: globalThis.ReadonlyArray<string>;
};

type Tag = {
  readonly Key: string;
  readonly Value: string;
};

type ResourceInputItems = globalThis.ReadonlyArray<Tag>;

type AttributeFilter_1 = {
  readonly AndAllFilters?: globalThis.ReadonlyArray<AttributeFilter_1>;
  readonly OrAllFilters?: globalThis.ReadonlyArray<AttributeFilter_1>;
  readonly NotFilter?: AttributeFilter_1;
  readonly EqualsTo?: DocumentAttribute;
  readonly ContainsAll?: DocumentAttribute;
  readonly ContainsAny?: DocumentAttribute;
  readonly GreaterThan?: DocumentAttribute;
  readonly GreaterThanOrEquals?: DocumentAttribute;
  readonly LessThan?: DocumentAttribute;
  readonly LessThanOrEquals?: DocumentAttribute;
};

type ActionFilterConfiguration_1 = {
  readonly DocumentAttributeFilter: AttributeFilter_1;
};

type ActionConfiguration_1 = {
  readonly Action: string;
  readonly FilterConfiguration?: ActionFilterConfiguration_1;
};
