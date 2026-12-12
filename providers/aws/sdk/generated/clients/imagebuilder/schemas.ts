// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):image\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^lce-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+\\.[0-9]+\\.[0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?|third-party):component\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?:[0-9]+|x)\\.(?:[0-9]+|x)\\.(?:[0-9]+|x)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\\/[a-z0-9-_]+\\/(?:[0-9]+|x)\\.(?:[0-9]+|x)\\.(?:[0-9]+|x)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\\/[a-z0-9-_]+\\/(?:[0-9]+|x)\\.(?:[0-9]+|x)\\.(?:[0-9]+|x)$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:arn:aws(?:-[a-z]+)*:iam::[0-9]{12}:role\\/)?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9()\\[\\]./'@_\\-][A-Za-z0-9 ()\\[\\]./'@_\\-]{1,126}[A-Za-z0-9()\\[\\]./'@_\\-]$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws):lifecycle-policy\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):workflow\\/(build|test|distribution)\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?|third-party):component\\/[a-z0-9-_]+\\/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):image\\/[a-z0-9-_]+\\/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?|third-party):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|lifecycle-policy|workflow\\/(?:build|test|distribution))\\/[a-z0-9-_]+(?:\\/(?:(?:x|[0-9]+)\\.(?:x|[0-9]+)\\.(?:x|[0-9]+))(?:\\/[0-9]+)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^s3:\\/\\/[^/]+\\/.+[^/]$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):workflow\\/(build|test|distribution)\\/[a-z0-9-_]+\\/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9-_+#]{0,99}$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9-_]{1,99}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?|third-party):component\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):image\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):workflow\\/(build|test|distribution)\\/[a-z0-9-_]+\\/(?:[0-9]+|x)\\.(?:[0-9]+|x)\\.(?:[0-9]+|x)$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9\\s_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:license-manager:[^:]+:[0-9]{12}:license-configuration:lic-[a-z0-9-_]{32}$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_/\\.]{1,512}$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]{2,}(?:\\/[a-zA-Z0-9-_+]+)*$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^optional|required$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9]+\\.[0-9]+\\.[0-9]+(?:\\/[0-9]+)?$", "u"),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]{1,1024}$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp('^[0-9a-zA-Z./_ :,{}"-]{1,1024}$', "u"),
  ),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00]*$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[-_A-Za-z0-9{][-_A-Za-z0-9\\s:{}\\.]+[-_A-Za-z0-9}]$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^lt-[a-z0-9-_]{17}$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.\\-\\/]+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^String|Integer|Boolean|StringList$", "u"),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]{1,25}$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^string|integer|boolean|stringList$", "u"),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:organizations::[0-9]{12}:organization\\/o-[a-z0-9]{10,32}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:organizations::[0-9]{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$",
      "u",
    ),
  ),
);

export const CancelImageCreationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageBuildVersionArn: Schema_String.check(schemaPattern),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type CancelImageCreationRequest = typeof CancelImageCreationRequest.Type;

export const CancelImageCreationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      imageBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CancelImageCreationResponseContent =
  typeof CancelImageCreationResponseContent.Type;

export const CallRateLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CallRateLimitExceededException =
  typeof CallRateLimitExceededException.Type;

export const ClientException = CallRateLimitExceededException;

export type ClientException = typeof ClientException.Type;

export const ForbiddenException = CallRateLimitExceededException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const IdempotentParameterMismatchException =
  CallRateLimitExceededException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const InvalidRequestException = CallRateLimitExceededException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceInUseException = CallRateLimitExceededException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ServiceException = CallRateLimitExceededException;

export type ServiceException = typeof ServiceException.Type;

export const ServiceUnavailableException = CallRateLimitExceededException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const CancelLifecycleExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lifecycleExecutionId: Schema_String.check(schemaPattern_2),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
);

export type CancelLifecycleExecutionRequest =
  typeof CancelLifecycleExecutionRequest.Type;

export const CancelLifecycleExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecycleExecutionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
    }),
  );

export type CancelLifecycleExecutionResponseContent =
  typeof CancelLifecycleExecutionResponseContent.Type;

export const DryRunOperationException = CallRateLimitExceededException;

export type DryRunOperationException = typeof DryRunOperationException.Type;

export const InvalidParameterCombinationException =
  CallRateLimitExceededException;

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationException.Type;

export const InvalidVersionNumberException = CallRateLimitExceededException;

export type InvalidVersionNumberException =
  typeof InvalidVersionNumberException.Type;

export const ServiceQuotaExceededException = CallRateLimitExceededException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ResourceAlreadyExistsException = CallRateLimitExceededException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const CreateDistributionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      distributionConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type CreateDistributionConfigurationResponseContent =
  typeof CreateDistributionConfigurationResponseContent.Type;

export const CreateImagePipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      imagePipelineArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }),
  );

export type CreateImagePipelineResponseContent =
  typeof CreateImagePipelineResponseContent.Type;

export const CreateInfrastructureConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      infrastructureConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type CreateInfrastructureConfigurationResponseContent =
  typeof CreateInfrastructureConfigurationResponseContent.Type;

export const CreateLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      lifecyclePolicyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type CreateLifecyclePolicyResponseContent =
  typeof CreateLifecyclePolicyResponseContent.Type;

export const DeleteComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentBuildVersionArn: Schema_String.check(schemaPattern_6),
  }),
);

export type DeleteComponentRequest = typeof DeleteComponentRequest.Type;

export const DeleteComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      componentBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
);

export type DeleteComponentResponseContent =
  typeof DeleteComponentResponseContent.Type;

export const ResourceDependencyException = CallRateLimitExceededException;

export type ResourceDependencyException =
  typeof ResourceDependencyException.Type;

export const DeleteContainerRecipeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      containerRecipeArn: Schema_String.check(schemaPattern_8),
    }),
);

export type DeleteContainerRecipeRequest =
  typeof DeleteContainerRecipeRequest.Type;

export const DeleteContainerRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      containerRecipeArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
    }),
  );

export type DeleteContainerRecipeResponseContent =
  typeof DeleteContainerRecipeResponseContent.Type;

export const DeleteDistributionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      distributionConfigurationArn: Schema_String.check(schemaPattern_9),
    }),
  );

export type DeleteDistributionConfigurationRequest =
  typeof DeleteDistributionConfigurationRequest.Type;

export const DeleteDistributionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      distributionConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type DeleteDistributionConfigurationResponseContent =
  typeof DeleteDistributionConfigurationResponseContent.Type;

export const DeleteImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageBuildVersionArn: Schema_String.check(schemaPattern),
  }),
);

export type DeleteImageRequest = typeof DeleteImageRequest.Type;

export const DeleteImageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    imageBuildVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type DeleteImageResponseContent = typeof DeleteImageResponseContent.Type;

export const DeleteImagePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imagePipelineArn: Schema_String.check(schemaPattern_13),
  }),
);

export type DeleteImagePipelineRequest = typeof DeleteImagePipelineRequest.Type;

export const DeleteImagePipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imagePipelineArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }),
  );

export type DeleteImagePipelineResponseContent =
  typeof DeleteImagePipelineResponseContent.Type;

export const DeleteImageRecipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageRecipeArn: Schema_String.check(schemaPattern_10),
  }),
);

export type DeleteImageRecipeRequest = typeof DeleteImageRecipeRequest.Type;

export const DeleteImageRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imageRecipeArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type DeleteImageRecipeResponseContent =
  typeof DeleteImageRecipeResponseContent.Type;

export const DeleteInfrastructureConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    }),
  );

export type DeleteInfrastructureConfigurationRequest =
  typeof DeleteInfrastructureConfigurationRequest.Type;

export const DeleteInfrastructureConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      infrastructureConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type DeleteInfrastructureConfigurationResponseContent =
  typeof DeleteInfrastructureConfigurationResponseContent.Type;

export const DeleteLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lifecyclePolicyArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_17,
      ),
    }),
);

export type DeleteLifecyclePolicyRequest =
  typeof DeleteLifecyclePolicyRequest.Type;

export const DeleteLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecyclePolicyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type DeleteLifecyclePolicyResponseContent =
  typeof DeleteLifecyclePolicyResponseContent.Type;

export const DeleteWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowBuildVersionArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_18,
    ),
  }),
);

export type DeleteWorkflowRequest = typeof DeleteWorkflowRequest.Type;

export const DeleteWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
    }),
);

export type DeleteWorkflowResponseContent =
  typeof DeleteWorkflowResponseContent.Type;

export const DistributeImageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      imageBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type DistributeImageResponseContent =
  typeof DistributeImageResponseContent.Type;

export const AccessDeniedException = CallRateLimitExceededException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = CallRateLimitExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TooManyRequestsException = CallRateLimitExceededException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const GetComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentBuildVersionArn: Schema_String.check(schemaPattern_19),
  }),
);

export type GetComponentRequest = typeof GetComponentRequest.Type;

export const GetComponentPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentArn: Schema_String.check(schemaPattern_6),
  }),
);

export type GetComponentPolicyRequest = typeof GetComponentPolicyRequest.Type;

export const GetComponentPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      policy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(30000),
          ),
        ),
      ),
    }),
  );

export type GetComponentPolicyResponseContent =
  typeof GetComponentPolicyResponseContent.Type;

export const GetContainerRecipeRequest = DeleteContainerRecipeRequest;

export type GetContainerRecipeRequest = typeof GetContainerRecipeRequest.Type;

export const GetContainerRecipePolicyRequest = DeleteContainerRecipeRequest;

export type GetContainerRecipePolicyRequest =
  typeof GetContainerRecipePolicyRequest.Type;

export const GetContainerRecipePolicyResponseContent =
  GetComponentPolicyResponseContent;

export type GetContainerRecipePolicyResponseContent =
  typeof GetContainerRecipePolicyResponseContent.Type;

export const GetDistributionConfigurationRequest =
  DeleteDistributionConfigurationRequest;

export type GetDistributionConfigurationRequest =
  typeof GetDistributionConfigurationRequest.Type;

export const GetImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageBuildVersionArn: Schema_String.check(schemaPattern_20),
  }),
);

export type GetImageRequest = typeof GetImageRequest.Type;

export const GetImagePipelineRequest = DeleteImagePipelineRequest;

export type GetImagePipelineRequest = typeof GetImagePipelineRequest.Type;

export const GetImagePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageArn: Schema_String.check(schemaPattern),
  }),
);

export type GetImagePolicyRequest = typeof GetImagePolicyRequest.Type;

export const GetImagePolicyResponseContent = GetComponentPolicyResponseContent;

export type GetImagePolicyResponseContent =
  typeof GetImagePolicyResponseContent.Type;

export const GetImageRecipeRequest = DeleteImageRecipeRequest;

export type GetImageRecipeRequest = typeof GetImageRecipeRequest.Type;

export const GetImageRecipePolicyRequest = DeleteImageRecipeRequest;

export type GetImageRecipePolicyRequest =
  typeof GetImageRecipePolicyRequest.Type;

export const GetImageRecipePolicyResponseContent =
  GetComponentPolicyResponseContent;

export type GetImageRecipePolicyResponseContent =
  typeof GetImageRecipePolicyResponseContent.Type;

export const GetInfrastructureConfigurationRequest =
  DeleteInfrastructureConfigurationRequest;

export type GetInfrastructureConfigurationRequest =
  typeof GetInfrastructureConfigurationRequest.Type;

export const GetLifecycleExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lifecycleExecutionId: Schema_String.check(schemaPattern_2),
    }),
);

export type GetLifecycleExecutionRequest =
  typeof GetLifecycleExecutionRequest.Type;

export const GetLifecyclePolicyRequest = DeleteLifecyclePolicyRequest;

export type GetLifecyclePolicyRequest = typeof GetLifecyclePolicyRequest.Type;

export const GetMarketplaceResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      url: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      data: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type GetMarketplaceResourceResponseContent =
  typeof GetMarketplaceResourceResponseContent.Type;

export const GetWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowBuildVersionArn: Schema_String.check(schemaPattern_23),
  }),
);

export type GetWorkflowRequest = typeof GetWorkflowRequest.Type;

export const GetWorkflowExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowExecutionId: Schema_String.check(schemaPattern_24),
    }),
);

export type GetWorkflowExecutionRequest =
  typeof GetWorkflowExecutionRequest.Type;

export const GetWorkflowStepExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      stepExecutionId: Schema_String.check(schemaPattern_26),
    }),
);

export type GetWorkflowStepExecutionRequest =
  typeof GetWorkflowStepExecutionRequest.Type;

export const ImportComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      componentBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
);

export type ImportComponentResponseContent =
  typeof ImportComponentResponseContent.Type;

export const ImportDiskImageResponseContent = DistributeImageResponseContent;

export type ImportDiskImageResponseContent =
  typeof ImportDiskImageResponseContent.Type;

export const ImportVmImageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imageArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
);

export type ImportVmImageResponseContent =
  typeof ImportVmImageResponseContent.Type;

export const ListComponentBuildVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      componentVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListComponentBuildVersionsRequest =
  typeof ListComponentBuildVersionsRequest.Type;

export const InvalidPaginationTokenException = CallRateLimitExceededException;

export type InvalidPaginationTokenException =
  typeof InvalidPaginationTokenException.Type;

export const ListImagePackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageBuildVersionArn: Schema_String.check(schemaPattern),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
        ),
      ),
    ),
  }),
);

export type ListImagePackagesRequest = typeof ListImagePackagesRequest.Type;

export const ListLifecycleExecutionResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecycleExecutionId: Schema_String.check(schemaPattern_2),
      parentResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListLifecycleExecutionResourcesRequest =
  typeof ListLifecycleExecutionResourcesRequest.Type;

export const ListLifecycleExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
      resourceArn: Schema_String.check(schemaPattern_21),
    }),
);

export type ListLifecycleExecutionsRequest =
  typeof ListLifecycleExecutionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_21),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const InvalidParameterException = CallRateLimitExceededException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const ListWaitingWorkflowStepsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListWaitingWorkflowStepsRequest =
  typeof ListWaitingWorkflowStepsRequest.Type;

export const ListWorkflowBuildVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListWorkflowBuildVersionsRequest =
  typeof ListWorkflowBuildVersionsRequest.Type;

export const ListWorkflowExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
      imageBuildVersionArn: Schema_String.check(schemaPattern),
    }),
);

export type ListWorkflowExecutionsRequest =
  typeof ListWorkflowExecutionsRequest.Type;

export const ListWorkflowStepExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
      workflowExecutionId: Schema_String.check(schemaPattern_24),
    }),
  );

export type ListWorkflowStepExecutionsRequest =
  typeof ListWorkflowStepExecutionsRequest.Type;

export const PutComponentPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentArn: Schema_String.check(schemaPattern_6),
    policy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30000),
    ),
  }),
);

export type PutComponentPolicyRequest = typeof PutComponentPolicyRequest.Type;

export const PutComponentPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      componentArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }),
  );

export type PutComponentPolicyResponseContent =
  typeof PutComponentPolicyResponseContent.Type;

export const InvalidParameterValueException = CallRateLimitExceededException;

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const PutContainerRecipePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      containerRecipeArn: Schema_String.check(schemaPattern_8),
      policy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
    }),
);

export type PutContainerRecipePolicyRequest =
  typeof PutContainerRecipePolicyRequest.Type;

export const PutContainerRecipePolicyResponseContent =
  DeleteContainerRecipeResponseContent;

export type PutContainerRecipePolicyResponseContent =
  typeof PutContainerRecipePolicyResponseContent.Type;

export const PutImagePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageArn: Schema_String.check(schemaPattern),
    policy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30000),
    ),
  }),
);

export type PutImagePolicyRequest = typeof PutImagePolicyRequest.Type;

export const PutImagePolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imageArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type PutImagePolicyResponseContent =
  typeof PutImagePolicyResponseContent.Type;

export const PutImageRecipePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imageRecipeArn: Schema_String.check(schemaPattern_10),
      policy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(30000),
      ),
    }),
);

export type PutImageRecipePolicyRequest =
  typeof PutImageRecipePolicyRequest.Type;

export const PutImageRecipePolicyResponseContent =
  DeleteImageRecipeResponseContent;

export type PutImageRecipePolicyResponseContent =
  typeof PutImageRecipePolicyResponseContent.Type;

export const RetryImageRequest = CancelImageCreationRequest;

export type RetryImageRequest = typeof RetryImageRequest.Type;

export const RetryImageResponseContent = DistributeImageResponseContent;

export type RetryImageResponseContent = typeof RetryImageResponseContent.Type;

export const SendWorkflowStepActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      stepExecutionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
      ),
      imageBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type SendWorkflowStepActionResponseContent =
  typeof SendWorkflowStepActionResponseContent.Type;

export const StartImagePipelineExecutionResponseContent =
  CancelImageCreationResponseContent;

export type StartImagePipelineExecutionResponseContent =
  typeof StartImagePipelineExecutionResponseContent.Type;

export const StartResourceStateUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecycleExecutionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      resourceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type StartResourceStateUpdateResponseContent =
  typeof StartResourceStateUpdateResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_21),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_31,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateDistributionConfigurationResponseContent =
  CreateDistributionConfigurationResponseContent;

export type UpdateDistributionConfigurationResponseContent =
  typeof UpdateDistributionConfigurationResponseContent.Type;

export const UpdateImagePipelineResponseContent =
  CreateImagePipelineResponseContent;

export type UpdateImagePipelineResponseContent =
  typeof UpdateImagePipelineResponseContent.Type;

export const UpdateInfrastructureConfigurationResponseContent =
  CreateInfrastructureConfigurationResponseContent;

export type UpdateInfrastructureConfigurationResponseContent =
  typeof UpdateInfrastructureConfigurationResponseContent.Type;

export const UpdateLifecyclePolicyResponseContent =
  DeleteLifecyclePolicyResponseContent;

export type UpdateLifecyclePolicyResponseContent =
  typeof UpdateLifecyclePolicyResponseContent.Type;

export const Platform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Platform" }),
);

export type Platform = typeof Platform.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_31,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const LatestVersionReferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    latestVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    latestMajorVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    latestMinorVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    latestPatchVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
  }).annotate({ identifier: "LatestVersionReferences" }),
);

export type LatestVersionReferences = typeof LatestVersionReferences.Type;

export const ContainerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerType" }),
);

export type ContainerType = typeof ContainerType.Type;

export const ImageTestsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageTestsEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    timeoutMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageTestsConfiguration" }),
);

export type ImageTestsConfiguration = typeof ImageTestsConfiguration.Type;

export const ImageLoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_33,
        ),
      ),
    ),
  }).annotate({ identifier: "ImageLoggingConfiguration" }),
);

export type ImageLoggingConfiguration = typeof ImageLoggingConfiguration.Type;

export const PipelineStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipelineStatus" }),
);

export type PipelineStatus = typeof PipelineStatus.Type;

export const PipelineLoggingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imageLogGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_33,
          ),
        ),
      ),
      pipelineLogGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_33,
          ),
        ),
      ),
    }).annotate({ identifier: "PipelineLoggingConfiguration" }),
);

export type PipelineLoggingConfiguration =
  typeof PipelineLoggingConfiguration.Type;

export const ResourceTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(30).annotate({
      expected: "a value with at most 30 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_31,
      ),
    ).annotate({
      identifier: "ResourceTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceTagMap = typeof ResourceTagMap.Type;

export const InstanceMetadataOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    httpTokens: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_36)),
    ),
    httpPutResponseHopLimit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(64).annotate({
            expected: "a value less than or equal to 64",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "InstanceMetadataOptions" }),
);

export type InstanceMetadataOptions = typeof InstanceMetadataOptions.Type;

export const LifecyclePolicyStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LifecyclePolicyStatus" }),
);

export type LifecyclePolicyStatus = typeof LifecyclePolicyStatus.Type;

export const LifecyclePolicyResourceType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "LifecyclePolicyResourceType" }),
);

export type LifecyclePolicyResourceType =
  typeof LifecyclePolicyResourceType.Type;

export const WorkflowType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowType" }),
);

export type WorkflowType = typeof WorkflowType.Type;

export const MarketplaceResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MarketplaceResourceType" }),
);

export type MarketplaceResourceType = typeof MarketplaceResourceType.Type;

export const WorkflowExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowExecutionStatus" }),
);

export type WorkflowExecutionStatus = typeof WorkflowExecutionStatus.Type;

export const WorkflowStepExecutionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "WorkflowStepExecutionStatus" }),
);

export type WorkflowStepExecutionStatus =
  typeof WorkflowStepExecutionStatus.Type;

export const WorkflowStepExecutionRollbackStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "WorkflowStepExecutionRollbackStatus",
    }),
  );

export type WorkflowStepExecutionRollbackStatus =
  typeof WorkflowStepExecutionRollbackStatus.Type;

export const ComponentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComponentType" }),
);

export type ComponentType = typeof ComponentType.Type;

export const ComponentFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComponentFormat" }),
);

export type ComponentFormat = typeof ComponentFormat.Type;

export const RegisterImageOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    secureBootEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    uefiData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64000),
        ),
      ),
    ),
  }).annotate({ identifier: "RegisterImageOptions" }),
);

export type RegisterImageOptions = typeof RegisterImageOptions.Type;

export const WindowsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageIndex: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(4294967295).annotate({
        expected: "a value less than or equal to 4294967295",
      }),
    ),
  }).annotate({ identifier: "WindowsConfiguration" }),
);

export type WindowsConfiguration = typeof WindowsConfiguration.Type;

export const Ownership = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ownership" }),
);

export type Ownership = typeof Ownership.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
    ),
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_39)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const ImagePackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    packageVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ImagePackage" }),
);

export type ImagePackage = typeof ImagePackage.Type;

export const ImageScanFindingsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
    ),
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_39)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageScanFindingsFilter" }),
);

export type ImageScanFindingsFilter = typeof ImageScanFindingsFilter.Type;

export const WorkflowStepExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepExecutionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    imageBuildVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    workflowExecutionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    workflowBuildVersionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    action: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    startTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WorkflowStepExecution" }),
);

export type WorkflowStepExecution = typeof WorkflowStepExecution.Type;

export const WorkflowStepActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowStepActionType" }),
);

export type WorkflowStepActionType = typeof WorkflowStepActionType.Type;

export const ResourceStateUpdateIncludeResources =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      amis: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      snapshots: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      containers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "ResourceStateUpdateIncludeResources" }),
  );

export type ResourceStateUpdateIncludeResources =
  typeof ResourceStateUpdateIncludeResources.Type;

export const ComponentParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
    value: Schema_Array(
      Schema_String.check(Schema_isMinCodePoints(0), schemaPattern_40),
    ),
  }).annotate({ identifier: "ComponentParameter" }),
);

export type ComponentParameter = typeof ComponentParameter.Type;

export const ContainerRepositoryService = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerRepositoryService" }),
);

export type ContainerRepositoryService = typeof ContainerRepositoryService.Type;

export const LaunchTemplateConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      launchTemplateId: Schema_String.check(schemaPattern_43),
      accountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
      ),
      setDefaultVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "LaunchTemplateConfiguration" }),
);

export type LaunchTemplateConfiguration =
  typeof LaunchTemplateConfiguration.Type;

export const EcrConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    containerTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "EcrConfiguration" }),
);

export type EcrConfiguration = typeof EcrConfiguration.Type;

export const ImageScanningType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageScanningType" }),
);

export type ImageScanningType = typeof ImageScanningType.Type;

export const WorkflowParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    value: Schema_Array(
      Schema_String.check(Schema_isMinCodePoints(0), schemaPattern_40),
    ),
  }).annotate({ identifier: "WorkflowParameter" }),
);

export type WorkflowParameter = typeof WorkflowParameter.Type;

export const OnWorkflowFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OnWorkflowFailure" }),
);

export type OnWorkflowFailure = typeof OnWorkflowFailure.Type;

export const PipelineExecutionStartCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "PipelineExecutionStartCondition" }),
);

export type PipelineExecutionStartCondition =
  typeof PipelineExecutionStartCondition.Type;

export const AutoDisablePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failureCount: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "AutoDisablePolicy" }),
);

export type AutoDisablePolicy = typeof AutoDisablePolicy.Type;

export const SystemsManagerAgent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    uninstallAfterBuild: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "SystemsManagerAgent" }),
);

export type SystemsManagerAgent = typeof SystemsManagerAgent.Type;

export const S3Logs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3BucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    s3KeyPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "S3Logs" }),
);

export type S3Logs = typeof S3Logs.Type;

export const TenancyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TenancyType" }),
);

export type TenancyType = typeof TenancyType.Type;

export const AutoScalingGroupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      capacityWaitTimeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(3600).annotate({
              expected: "a value less than or equal to 3600",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "AutoScalingGroupConfiguration" }),
);

export type AutoScalingGroupConfiguration =
  typeof AutoScalingGroupConfiguration.Type;

export const LifecyclePolicyResourceSelectionRecipe =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_3),
      semanticVersion: Schema_String.check(schemaPattern_7),
    }).annotate({ identifier: "LifecyclePolicyResourceSelectionRecipe" }),
  );

export type LifecyclePolicyResourceSelectionRecipe =
  typeof LifecyclePolicyResourceSelectionRecipe.Type;

export const ComponentParameterDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_45,
    ),
    defaultValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMinCodePoints(0), schemaPattern_40),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ComponentParameterDetail" }),
);

export type ComponentParameterDetail = typeof ComponentParameterDetail.Type;

export const ImageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageType" }),
);

export type ImageType = typeof ImageType.Type;

export const BuildType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BuildType" }),
);

export type BuildType = typeof BuildType.Type;

export const ImageSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageSource" }),
);

export type ImageSource = typeof ImageSource.Type;

export const ImageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageStatus" }),
);

export type ImageStatus = typeof ImageStatus.Type;

export const LifecycleExecutionResourcesImpactedSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      hasImpactedResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "LifecycleExecutionResourcesImpactedSummary" }),
  );

export type LifecycleExecutionResourcesImpactedSummary =
  typeof LifecycleExecutionResourcesImpactedSummary.Type;

export const WorkflowParameterDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_47,
    ),
    defaultValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMinCodePoints(0), schemaPattern_40),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "WorkflowParameterDetail" }),
);

export type WorkflowParameterDetail = typeof WorkflowParameterDetail.Type;

export const ComponentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComponentStatus" }),
);

export type ComponentStatus = typeof ComponentStatus.Type;

export const LifecycleExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LifecycleExecutionStatus" }),
);

export type LifecycleExecutionStatus = typeof LifecycleExecutionStatus.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof ResourceStatus.Type;

export const LaunchPermissionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_42)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1536),
          ),
        ),
      ),
      userGroups: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
      organizationArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_48)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(25),
          ),
        ),
      ),
      organizationalUnitArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_49)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(25),
          ),
        ),
      ),
    }).annotate({ identifier: "LaunchPermissionConfiguration" }),
);

export type LaunchPermissionConfiguration =
  typeof LaunchPermissionConfiguration.Type;

export const DiskImageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiskImageFormat" }),
);

export type DiskImageFormat = typeof DiskImageFormat.Type;

export const FastLaunchSnapshotConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      targetResourceCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "FastLaunchSnapshotConfiguration" }),
);

export type FastLaunchSnapshotConfiguration =
  typeof FastLaunchSnapshotConfiguration.Type;

export const FastLaunchLaunchTemplateSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      launchTemplateId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_43)),
      ),
      launchTemplateName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      launchTemplateVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }).annotate({ identifier: "FastLaunchLaunchTemplateSpecification" }),
  );

export type FastLaunchLaunchTemplateSpecification =
  typeof FastLaunchLaunchTemplateSpecification.Type;

export const SsmParameterDataType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SsmParameterDataType" }),
);

export type SsmParameterDataType = typeof SsmParameterDataType.Type;

export const MaximumSeverityLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaximumSeverityLabel" }),
);

export type MaximumSeverityLabel = typeof MaximumSeverityLabel.Type;

export const EbsVolumeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EbsVolumeType" }),
);

export type EbsVolumeType = typeof EbsVolumeType.Type;

export const LifecyclePolicyDetailActionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "LifecyclePolicyDetailActionType" }),
);

export type LifecyclePolicyDetailActionType =
  typeof LifecyclePolicyDetailActionType.Type;

export const LifecyclePolicyDetailActionIncludeResources =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      amis: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      snapshots: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      containers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "LifecyclePolicyDetailActionIncludeResources" }),
  );

export type LifecyclePolicyDetailActionIncludeResources =
  typeof LifecyclePolicyDetailActionIncludeResources.Type;

export const LifecyclePolicyDetailFilterType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "LifecyclePolicyDetailFilterType" }),
);

export type LifecyclePolicyDetailFilterType =
  typeof LifecyclePolicyDetailFilterType.Type;

export const LifecyclePolicyTimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LifecyclePolicyTimeUnit" }),
);

export type LifecyclePolicyTimeUnit = typeof LifecyclePolicyTimeUnit.Type;

export const ProductCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProductCodeType" }),
);

export type ProductCodeType = typeof ProductCodeType.Type;

export const Container = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    imageUris: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "Container" }),
);

export type Container = typeof Container.Type;

export const ImageScanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageScanStatus" }),
);

export type ImageScanStatus = typeof ImageScanStatus.Type;

export const WorkflowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowStatus" }),
);

export type WorkflowStatus = typeof WorkflowStatus.Type;

export const SeverityCounts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    all: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    critical: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    high: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    medium: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SeverityCounts" }),
);

export type SeverityCounts = typeof SeverityCounts.Type;

export const RemediationRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "RemediationRecommendation" }),
);

export type RemediationRecommendation = typeof RemediationRecommendation.Type;

export const VulnerablePackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    sourceLayerHash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    epoch: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    release: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    arch: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    packageManager: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    filePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    fixedInVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    remediation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "VulnerablePackage" }),
);

export type VulnerablePackage = typeof VulnerablePackage.Type;

export const CvssScore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    baseScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    scoringVector: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    source: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "CvssScore" }),
);

export type CvssScore = typeof CvssScore.Type;

export const LifecycleExecutionResourceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "LifecycleExecutionResourceStatus" }),
  );

export type LifecycleExecutionResourceStatus =
  typeof LifecycleExecutionResourceStatus.Type;

export const LifecycleExecutionResourceActionName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "LifecycleExecutionResourceActionName",
    }),
  );

export type LifecycleExecutionResourceActionName =
  typeof LifecycleExecutionResourceActionName.Type;

export const ComponentFailureContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    phaseName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    stepName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    action: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(384000),
        ),
      ),
    ),
  }).annotate({ identifier: "ComponentFailureContext" }),
);

export type ComponentFailureContext = typeof ComponentFailureContext.Type;

export const CvssScoreAdjustment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metric: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "CvssScoreAdjustment" }),
);

export type CvssScoreAdjustment = typeof CvssScoreAdjustment.Type;

export const RegionFailureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RegionFailureStatus" }),
);

export type RegionFailureStatus = typeof RegionFailureStatus.Type;

export const ImageConfigurationStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageConfigurationStep" }),
);

export type ImageConfigurationStep = typeof ImageConfigurationStep.Type;

export const CreateComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    changeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    platform: Platform,
    supportedOsVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    ),
    data: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16000),
          schemaPattern_5,
        ),
      ),
    ),
    uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    dryRun: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateComponentRequest = typeof CreateComponentRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartImagePipelineExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      imagePipelineArn: Schema_String.check(schemaPattern_13),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type StartImagePipelineExecutionRequest =
  typeof StartImagePipelineExecutionRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_21),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DistributionConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dateUpdated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      regions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "DistributionConfigurationSummary" }),
  );

export type DistributionConfigurationSummary =
  typeof DistributionConfigurationSummary.Type;

export const ImageRecipeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    parentImage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ImageRecipeSummary" }),
);

export type ImageRecipeSummary = typeof ImageRecipeSummary.Type;

export const CreateComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      componentBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      latestVersionReferences: Schema_optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
);

export type CreateComponentResponseContent =
  typeof CreateComponentResponseContent.Type;

export const CreateContainerRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      containerRecipeArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      latestVersionReferences: Schema_optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
  );

export type CreateContainerRecipeResponseContent =
  typeof CreateContainerRecipeResponseContent.Type;

export const CreateImageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    imageBuildVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    latestVersionReferences: Schema_optionalKey(
      optionalRestJsonMember(LatestVersionReferences),
    ),
  }),
);

export type CreateImageResponseContent = typeof CreateImageResponseContent.Type;

export const CreateImageRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      imageRecipeArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      latestVersionReferences: Schema_optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
  );

export type CreateImageRecipeResponseContent =
  typeof CreateImageRecipeResponseContent.Type;

export const CreateWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      workflowBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      latestVersionReferences: Schema_optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
);

export type CreateWorkflowResponseContent =
  typeof CreateWorkflowResponseContent.Type;

export const ContainerRecipeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    containerType: Schema_optionalKey(optionalRestJsonMember(ContainerType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    parentImage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    instanceImage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ContainerRecipeSummary" }),
);

export type ContainerRecipeSummary = typeof ContainerRecipeSummary.Type;

export const DistributeImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceImage: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    distributionConfigurationArn: Schema_String.check(schemaPattern_9),
    executionRole: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
  }),
);

export type DistributeImageRequest = typeof DistributeImageRequest.Type;

export const ImportVmImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    platform: Platform,
    osVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    vmImportTaskId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type ImportVmImageRequest = typeof ImportVmImageRequest.Type;

export const LifecyclePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(LifecyclePolicyStatus)),
    executionRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(LifecyclePolicyResourceType),
    ),
    dateCreated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dateUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dateLastRun: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "LifecyclePolicySummary" }),
);

export type LifecyclePolicySummary = typeof LifecyclePolicySummary.Type;

export const CreateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    changeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    data: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(16000),
          schemaPattern_5,
        ),
      ),
    ),
    uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    type: WorkflowType,
    dryRun: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateWorkflowRequest = typeof CreateWorkflowRequest.Type;

export const WorkflowVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WorkflowVersion" }),
);

export type WorkflowVersion = typeof WorkflowVersion.Type;

export const GetMarketplaceResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceType: MarketplaceResourceType,
      resourceArn: Schema_String.check(schemaPattern_21),
      resourceLocation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_22,
          ),
        ),
      ),
    }),
);

export type GetMarketplaceResourceRequest =
  typeof GetMarketplaceResourceRequest.Type;

export const GetWorkflowExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      workflowBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      workflowExecutionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      imageBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
      status: Schema_optionalKey(
        optionalRestJsonMember(WorkflowExecutionStatus),
      ),
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      totalStepCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      totalStepsSucceeded: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      totalStepsFailed: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      totalStepsSkipped: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      startTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      endTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      parallelGroup: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_25,
          ),
        ),
      ),
    }),
  );

export type GetWorkflowExecutionResponseContent =
  typeof GetWorkflowExecutionResponseContent.Type;

export const WorkflowExecutionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowBuildVersionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    workflowExecutionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    status: Schema_optionalKey(optionalRestJsonMember(WorkflowExecutionStatus)),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    totalStepCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    totalStepsSucceeded: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    totalStepsFailed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    totalStepsSkipped: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    startTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    endTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    parallelGroup: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_25,
        ),
      ),
    ),
    retried: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "WorkflowExecutionMetadata" }),
);

export type WorkflowExecutionMetadata = typeof WorkflowExecutionMetadata.Type;

export const GetWorkflowStepExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      stepExecutionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
      ),
      workflowBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      workflowExecutionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      imageBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      action: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(WorkflowStepExecutionStatus),
      ),
      rollbackStatus: Schema_optionalKey(
        optionalRestJsonMember(WorkflowStepExecutionRollbackStatus),
      ),
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      inputs: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      outputs: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      startTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      endTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      onFailure: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      timeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      attemptNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      maxAttempts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type GetWorkflowStepExecutionResponseContent =
  typeof GetWorkflowStepExecutionResponseContent.Type;

export const WorkflowStepMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stepExecutionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    action: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    status: Schema_optionalKey(
      optionalRestJsonMember(WorkflowStepExecutionStatus),
    ),
    rollbackStatus: Schema_optionalKey(
      optionalRestJsonMember(WorkflowStepExecutionRollbackStatus),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    inputs: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    outputs: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    endTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    attemptNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxAttempts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WorkflowStepMetadata" }),
);

export type WorkflowStepMetadata = typeof WorkflowStepMetadata.Type;

export const ImportComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    changeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    type: ComponentType,
    format: ComponentFormat,
    platform: Platform,
    data: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    uri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type ImportComponentRequest = typeof ImportComponentRequest.Type;

export const ImportDiskImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    platform: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    osVersion: Schema_String.check(Schema_isMinLength(1)),
    executionRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    uri: Schema_String,
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    registerImageOptions: Schema_optionalKey(
      optionalRestJsonMember(RegisterImageOptions),
    ),
    windowsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WindowsConfiguration),
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
  }),
);

export type ImportDiskImageRequest = typeof ImportDiskImageRequest.Type;

export const ListComponentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    owner: Schema_optionalKey(optionalRestJsonMember(Ownership)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    byName: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
        ),
      ),
    ),
  }),
);

export type ListComponentsRequest = typeof ListComponentsRequest.Type;

export const ListContainerRecipesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      owner: Schema_optionalKey(optionalRestJsonMember(Ownership)),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListContainerRecipesRequest =
  typeof ListContainerRecipesRequest.Type;

export const ListDistributionConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListDistributionConfigurationsRequest =
  typeof ListDistributionConfigurationsRequest.Type;

export const ListImageBuildVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imageVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListImageBuildVersionsRequest =
  typeof ListImageBuildVersionsRequest.Type;

export const ListImagePipelineImagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      imagePipelineArn: Schema_String.check(schemaPattern_13),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListImagePipelineImagesRequest =
  typeof ListImagePipelineImagesRequest.Type;

export const ListImagePipelinesRequest = ListDistributionConfigurationsRequest;

export type ListImagePipelinesRequest = typeof ListImagePipelinesRequest.Type;

export const ListImageRecipesRequest = ListContainerRecipesRequest;

export type ListImageRecipesRequest = typeof ListImageRecipesRequest.Type;

export const ListImageScanFindingAggregationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filter: Schema_optionalKey(optionalRestJsonMember(Filter)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListImageScanFindingAggregationsRequest =
  typeof ListImageScanFindingAggregationsRequest.Type;

export const ListImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    owner: Schema_optionalKey(optionalRestJsonMember(Ownership)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    byName: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
        ),
      ),
    ),
    includeDeprecated: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type ListImagesRequest = typeof ListImagesRequest.Type;

export const ListInfrastructureConfigurationsRequest =
  ListDistributionConfigurationsRequest;

export type ListInfrastructureConfigurationsRequest =
  typeof ListInfrastructureConfigurationsRequest.Type;

export const ListLifecyclePoliciesRequest =
  ListDistributionConfigurationsRequest;

export type ListLifecyclePoliciesRequest =
  typeof ListLifecyclePoliciesRequest.Type;

export const ListWorkflowsRequest = ListComponentsRequest;

export type ListWorkflowsRequest = typeof ListWorkflowsRequest.Type;

export const ListImagePackagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imagePackageList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImagePackage)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListImagePackagesResponseContent =
  typeof ListImagePackagesResponseContent.Type;

export const ListImageScanFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ImageScanFindingsFilter).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListImageScanFindingsRequest =
  typeof ListImageScanFindingsRequest.Type;

export const ListWaitingWorkflowStepsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      steps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowStepExecution)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListWaitingWorkflowStepsResponseContent =
  typeof ListWaitingWorkflowStepsResponseContent.Type;

export const SendWorkflowStepActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      stepExecutionId: Schema_String.check(schemaPattern_26),
      imageBuildVersionArn: Schema_String.check(schemaPattern),
      action: WorkflowStepActionType,
      reason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
);

export type SendWorkflowStepActionRequest =
  typeof SendWorkflowStepActionRequest.Type;

export const ComponentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentArn: Schema_String.check(schemaPattern_19),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComponentParameter).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "ComponentConfiguration" }),
);

export type ComponentConfiguration = typeof ComponentConfiguration.Type;

export const TargetContainerRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    service: ContainerRepositoryService,
    repositoryName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "TargetContainerRepository" }),
);

export type TargetContainerRepository = typeof TargetContainerRepository.Type;

export const WorkflowConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflowArn: Schema_String.check(schemaPattern_23),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkflowParameter).check(Schema_isMinLength(1)),
      ),
    ),
    parallelGroup: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_25,
        ),
      ),
    ),
    onFailure: Schema_optionalKey(optionalRestJsonMember(OnWorkflowFailure)),
  }).annotate({ identifier: "WorkflowConfiguration" }),
);

export type WorkflowConfiguration = typeof WorkflowConfiguration.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scheduleExpression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    timezone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(100),
          schemaPattern_34,
        ),
      ),
    ),
    pipelineExecutionStartCondition: Schema_optionalKey(
      optionalRestJsonMember(PipelineExecutionStartCondition),
    ),
    autoDisablePolicy: Schema_optionalKey(
      optionalRestJsonMember(AutoDisablePolicy),
    ),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const AdditionalInstanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      systemsManagerAgent: Schema_optionalKey(
        optionalRestJsonMember(SystemsManagerAgent),
      ),
      userDataOverride: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(21847),
            schemaPattern_35,
          ),
        ),
      ),
    }).annotate({ identifier: "AdditionalInstanceConfiguration" }),
);

export type AdditionalInstanceConfiguration =
  typeof AdditionalInstanceConfiguration.Type;

export const Logging = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Logs: Schema_optionalKey(optionalRestJsonMember(S3Logs)),
  }).annotate({ identifier: "Logging" }),
);

export type Logging = typeof Logging.Type;

export const Placement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availabilityZone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    tenancy: Schema_optionalKey(optionalRestJsonMember(TenancyType)),
    hostId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    hostResourceGroupArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "Placement" }),
);

export type Placement = typeof Placement.Type;

export const ParentInstanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autoScalingGroup: AutoScalingGroupConfiguration,
    }).annotate({ identifier: "ParentInstanceConfiguration" }),
);

export type ParentInstanceConfiguration =
  typeof ParentInstanceConfiguration.Type;

export const LifecyclePolicyResourceSelection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recipes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(LifecyclePolicyResourceSelectionRecipe).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      tagMap: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "LifecyclePolicyResourceSelection" }),
  );

export type LifecyclePolicyResourceSelection =
  typeof LifecyclePolicyResourceSelection.Type;

export const ImageVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ImageType)),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    osVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    buildType: Schema_optionalKey(optionalRestJsonMember(BuildType)),
    imageSource: Schema_optionalKey(optionalRestJsonMember(ImageSource)),
  }).annotate({ identifier: "ImageVersion" }),
);

export type ImageVersion = typeof ImageVersion.Type;

export const ComponentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ComponentStatus)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ComponentState" }),
);

export type ComponentState = typeof ComponentState.Type;

export const LifecycleExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(
      optionalRestJsonMember(LifecycleExecutionStatus),
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "LifecycleExecutionState" }),
);

export type LifecycleExecutionState = typeof LifecycleExecutionState.Type;

export const ResourceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
  }).annotate({ identifier: "ResourceState" }),
);

export type ResourceState = typeof ResourceState.Type;

export const AmiDistributionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(127),
            schemaPattern_41,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      targetAccountIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_42)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1536),
          ),
        ),
      ),
      amiTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      launchPermission: Schema_optionalKey(
        optionalRestJsonMember(LaunchPermissionConfiguration),
      ),
    }).annotate({ identifier: "AmiDistributionConfiguration" }),
);

export type AmiDistributionConfiguration =
  typeof AmiDistributionConfiguration.Type;

export const S3ExportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    diskImageFormat: DiskImageFormat,
    s3Bucket: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    s3Prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "S3ExportConfiguration" }),
);

export type S3ExportConfiguration = typeof S3ExportConfiguration.Type;

export const FastLaunchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
    snapshotConfiguration: Schema_optionalKey(
      optionalRestJsonMember(FastLaunchSnapshotConfiguration),
    ),
    maxParallelLaunches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    launchTemplate: Schema_optionalKey(
      optionalRestJsonMember(FastLaunchLaunchTemplateSpecification),
    ),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
    ),
  }).annotate({ identifier: "FastLaunchConfiguration" }),
);

export type FastLaunchConfiguration = typeof FastLaunchConfiguration.Type;

export const SsmParameterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amiAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
    ),
    parameterName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_44,
    ),
    dataType: Schema_optionalKey(optionalRestJsonMember(SsmParameterDataType)),
  }).annotate({ identifier: "SsmParameterConfiguration" }),
);

export type SsmParameterConfiguration = typeof SsmParameterConfiguration.Type;

export const ScanResultCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maximumSeverityLabel: MaximumSeverityLabel,
    fixAvailable: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ScanResultCondition" }),
);

export type ScanResultCondition = typeof ScanResultCondition.Type;

export const EbsInstanceBlockDeviceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      deleteOnTermination: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      iops: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            Schema_isLessThanOrEqualTo(64000).annotate({
              expected: "a value less than or equal to 64000",
            }),
          ),
        ),
      ),
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      snapshotId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      volumeSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(16000).annotate({
              expected: "a value less than or equal to 16000",
            }),
          ),
        ),
      ),
      volumeType: Schema_optionalKey(optionalRestJsonMember(EbsVolumeType)),
      throughput: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(125).annotate({
              expected: "a value greater than or equal to 125",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "EbsInstanceBlockDeviceSpecification" }),
  );

export type EbsInstanceBlockDeviceSpecification =
  typeof EbsInstanceBlockDeviceSpecification.Type;

export const LifecyclePolicyDetailAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: LifecyclePolicyDetailActionType,
      includeResources: Schema_optionalKey(
        optionalRestJsonMember(LifecyclePolicyDetailActionIncludeResources),
      ),
    }).annotate({ identifier: "LifecyclePolicyDetailAction" }),
);

export type LifecyclePolicyDetailAction =
  typeof LifecyclePolicyDetailAction.Type;

export const LifecyclePolicyDetailFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: LifecyclePolicyDetailFilterType,
      value: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      unit: Schema_optionalKey(optionalRestJsonMember(LifecyclePolicyTimeUnit)),
      retainAtLeast: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "LifecyclePolicyDetailFilter" }),
);

export type LifecyclePolicyDetailFilter =
  typeof LifecyclePolicyDetailFilter.Type;

export const LifecyclePolicyDetailExclusionRulesAmisLastLaunched =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      value: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
      unit: LifecyclePolicyTimeUnit,
    }).annotate({
      identifier: "LifecyclePolicyDetailExclusionRulesAmisLastLaunched",
    }),
  );

export type LifecyclePolicyDetailExclusionRulesAmisLastLaunched =
  typeof LifecyclePolicyDetailExclusionRulesAmisLastLaunched.Type;

export const ProductCodeListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    productCodeId: Schema_String.check(schemaPattern_46),
    productCodeType: ProductCodeType,
  }).annotate({ identifier: "ProductCodeListItem" }),
);

export type ProductCodeListItem = typeof ProductCodeListItem.Type;

export const ImageScanState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ImageScanStatus)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageScanState" }),
);

export type ImageScanState = typeof ImageScanState.Type;

export const WorkflowState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(WorkflowStatus)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "WorkflowState" }),
);

export type WorkflowState = typeof WorkflowState.Type;

export const AccountAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    severityCounts: Schema_optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "AccountAggregation" }),
);

export type AccountAggregation = typeof AccountAggregation.Type;

export const ImageAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageBuildVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    severityCounts: Schema_optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "ImageAggregation" }),
);

export type ImageAggregation = typeof ImageAggregation.Type;

export const ImagePipelineAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imagePipelineArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    severityCounts: Schema_optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "ImagePipelineAggregation" }),
);

export type ImagePipelineAggregation = typeof ImagePipelineAggregation.Type;

export const VulnerabilityIdAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vulnerabilityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    severityCounts: Schema_optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "VulnerabilityIdAggregation" }),
);

export type VulnerabilityIdAggregation = typeof VulnerabilityIdAggregation.Type;

export const Remediation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendation: Schema_optionalKey(
      optionalRestJsonMember(RemediationRecommendation),
    ),
  }).annotate({ identifier: "Remediation" }),
);

export type Remediation = typeof Remediation.Type;

export const PackageVulnerabilityDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vulnerabilityId: Schema_String,
      vulnerablePackages: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VulnerablePackage)),
      ),
      source: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      cvss: Schema_optionalKey(optionalRestJsonMember(Schema_Array(CvssScore))),
      relatedVulnerabilities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      sourceUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      vendorSeverity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      vendorCreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      vendorUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      referenceUrls: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ).check(Schema_isMinLength(1)),
        ),
      ),
    }).annotate({ identifier: "PackageVulnerabilityDetails" }),
);

export type PackageVulnerabilityDetails =
  typeof PackageVulnerabilityDetails.Type;

export const LifecycleExecutionResourceState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(LifecycleExecutionResourceStatus),
      ),
      reason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }).annotate({ identifier: "LifecycleExecutionResourceState" }),
);

export type LifecycleExecutionResourceState =
  typeof LifecycleExecutionResourceState.Type;

export const LifecycleExecutionResourceAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(LifecycleExecutionResourceActionName),
      ),
      reason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }).annotate({ identifier: "LifecycleExecutionResourceAction" }),
  );

export type LifecycleExecutionResourceAction =
  typeof LifecycleExecutionResourceAction.Type;

export const CvssScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scoreSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    cvssSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    score: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    scoringVector: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    adjustments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CvssScoreAdjustment)),
    ),
  }).annotate({ identifier: "CvssScoreDetails" }),
);

export type CvssScoreDetails = typeof CvssScoreDetails.Type;

export const RegionFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(RegionFailureStatus)),
    imageConfigurationStep: Schema_optionalKey(
      optionalRestJsonMember(ImageConfigurationStep),
    ),
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(384000),
        ),
      ),
    ),
    targetAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
    ),
  }).annotate({ identifier: "RegionFailure" }),
);

export type RegionFailure = typeof RegionFailure.Type;

export const ListDistributionConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      distributionConfigurationSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DistributionConfigurationSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListDistributionConfigurationsResponseContent =
  typeof ListDistributionConfigurationsResponseContent.Type;

export const ListImageRecipesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imageRecipeSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImageRecipeSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListImageRecipesResponseContent =
  typeof ListImageRecipesResponseContent.Type;

export const ListContainerRecipesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      containerRecipeSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContainerRecipeSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
  );

export type ListContainerRecipesResponseContent =
  typeof ListContainerRecipesResponseContent.Type;

export const ListLifecyclePoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecyclePolicySummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LifecyclePolicySummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListLifecyclePoliciesResponseContent =
  typeof ListLifecyclePoliciesResponseContent.Type;

export const ListWorkflowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workflowVersionList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowVersion)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListWorkflowsResponseContent =
  typeof ListWorkflowsResponseContent.Type;

export const ListWorkflowExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      workflowExecutions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowExecutionMetadata)),
      ),
      imageBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListWorkflowExecutionsResponseContent =
  typeof ListWorkflowExecutionsResponseContent.Type;

export const ListWorkflowStepExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      steps: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowStepMetadata)),
      ),
      workflowBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      workflowExecutionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      imageBuildVersionArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListWorkflowStepExecutionsResponseContent =
  typeof ListWorkflowStepExecutionsResponseContent.Type;

export const ContainerDistributionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      containerTags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
      targetRepository: TargetContainerRepository,
    }).annotate({ identifier: "ContainerDistributionConfiguration" }),
  );

export type ContainerDistributionConfiguration =
  typeof ContainerDistributionConfiguration.Type;

export const InfrastructureConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dateUpdated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceTags: Schema_optionalKey(optionalRestJsonMember(ResourceTagMap)),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      instanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      instanceProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_15,
          ),
        ),
      ),
      placement: Schema_optionalKey(optionalRestJsonMember(Placement)),
    }).annotate({ identifier: "InfrastructureConfigurationSummary" }),
  );

export type InfrastructureConfigurationSummary =
  typeof InfrastructureConfigurationSummary.Type;

export const CreateInfrastructureConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_3),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      instanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      instanceProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_15,
      ),
      securityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
      subnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      logging: Schema_optionalKey(optionalRestJsonMember(Logging)),
      keyPair: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      terminateInstanceOnFailure: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      terminateInstanceOnCompletion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      snsTopicArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      resourceTags: Schema_optionalKey(optionalRestJsonMember(ResourceTagMap)),
      instanceMetadataOptions: Schema_optionalKey(
        optionalRestJsonMember(InstanceMetadataOptions),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      placement: Schema_optionalKey(optionalRestJsonMember(Placement)),
      parentInstance: Schema_optionalKey(
        optionalRestJsonMember(ParentInstanceConfiguration),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      dryRun: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type CreateInfrastructureConfigurationRequest =
  typeof CreateInfrastructureConfigurationRequest.Type;

export const UpdateInfrastructureConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      instanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      instanceProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_15,
      ),
      securityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
      subnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      logging: Schema_optionalKey(optionalRestJsonMember(Logging)),
      keyPair: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      terminateInstanceOnFailure: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      terminateInstanceOnCompletion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      snsTopicArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      resourceTags: Schema_optionalKey(optionalRestJsonMember(ResourceTagMap)),
      instanceMetadataOptions: Schema_optionalKey(
        optionalRestJsonMember(InstanceMetadataOptions),
      ),
      placement: Schema_optionalKey(optionalRestJsonMember(Placement)),
      parentInstance: Schema_optionalKey(
        optionalRestJsonMember(ParentInstanceConfiguration),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
  );

export type UpdateInfrastructureConfigurationRequest =
  typeof UpdateInfrastructureConfigurationRequest.Type;

export const InfrastructureConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      instanceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      instanceProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_15,
          ),
        ),
      ),
      securityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
      subnetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      logging: Schema_optionalKey(optionalRestJsonMember(Logging)),
      keyPair: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      terminateInstanceOnFailure: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      snsTopicArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dateUpdated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceTags: Schema_optionalKey(optionalRestJsonMember(ResourceTagMap)),
      instanceMetadataOptions: Schema_optionalKey(
        optionalRestJsonMember(InstanceMetadataOptions),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      placement: Schema_optionalKey(optionalRestJsonMember(Placement)),
      terminateInstanceOnCompletion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parentInstance: Schema_optionalKey(
        optionalRestJsonMember(ParentInstanceConfiguration),
      ),
    }).annotate({ identifier: "InfrastructureConfiguration" }),
);

export type InfrastructureConfiguration =
  typeof InfrastructureConfiguration.Type;

export const ListImagesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    imageVersionList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ImageVersion)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
        ),
      ),
    ),
  }),
);

export type ListImagesResponseContent = typeof ListImagesResponseContent.Type;

export const ComponentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    supportedOsVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ComponentState)),
    type: Schema_optionalKey(optionalRestJsonMember(ComponentType)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    changeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    publisher: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    obfuscate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "ComponentSummary" }),
);

export type ComponentSummary = typeof ComponentSummary.Type;

export const LifecycleExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lifecycleExecutionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    lifecyclePolicyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    resourcesImpactedSummary: Schema_optionalKey(
      optionalRestJsonMember(LifecycleExecutionResourcesImpactedSummary),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(LifecycleExecutionState)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LifecycleExecution" }),
);

export type LifecycleExecution = typeof LifecycleExecution.Type;

export const ImageScanningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageScanningEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ecrConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EcrConfiguration),
    ),
    imageScanningTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImageScanningType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    scanResultCondition: Schema_optionalKey(
      optionalRestJsonMember(ScanResultCondition),
    ),
  }).annotate({ identifier: "ImageScanningConfiguration" }),
);

export type ImageScanningConfiguration = typeof ImageScanningConfiguration.Type;

export const InstanceBlockDeviceMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ebs: Schema_optionalKey(
      optionalRestJsonMember(EbsInstanceBlockDeviceSpecification),
    ),
    virtualName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    noDevice: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(0),
        ),
      ),
    ),
  }).annotate({ identifier: "InstanceBlockDeviceMapping" }),
);

export type InstanceBlockDeviceMapping = typeof InstanceBlockDeviceMapping.Type;

export const LifecyclePolicyDetailExclusionRulesAmis =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isPublic: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      regions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
      sharedAccounts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_42)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1536),
          ),
        ),
      ),
      lastLaunched: Schema_optionalKey(
        optionalRestJsonMember(
          LifecyclePolicyDetailExclusionRulesAmisLastLaunched,
        ),
      ),
      tagMap: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "LifecyclePolicyDetailExclusionRulesAmis" }),
  );

export type LifecyclePolicyDetailExclusionRulesAmis =
  typeof LifecyclePolicyDetailExclusionRulesAmis.Type;

export const Component = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    changeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ComponentType)),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    supportedOsVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ComponentState)),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ComponentParameterDetail)),
    ),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    publisher: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    obfuscate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    productCodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProductCodeListItem)),
    ),
  }).annotate({ identifier: "Component" }),
);

export type Component = typeof Component.Type;

export const ComponentVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    supportedOsVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ComponentType)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(ComponentStatus)),
    productCodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ProductCodeListItem)),
    ),
  }).annotate({ identifier: "ComponentVersion" }),
);

export type ComponentVersion = typeof ComponentVersion.Type;

export const Workflow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    changeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    state: Schema_optionalKey(optionalRestJsonMember(WorkflowState)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    data: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowParameterDetail)),
    ),
  }).annotate({ identifier: "Workflow" }),
);

export type Workflow = typeof Workflow.Type;

export const WorkflowSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    changeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(WorkflowType)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(WorkflowState)),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "WorkflowSummary" }),
);

export type WorkflowSummary = typeof WorkflowSummary.Type;

export const ImageScanFindingAggregation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountAggregation: Schema_optionalKey(
        optionalRestJsonMember(AccountAggregation),
      ),
      imageAggregation: Schema_optionalKey(
        optionalRestJsonMember(ImageAggregation),
      ),
      imagePipelineAggregation: Schema_optionalKey(
        optionalRestJsonMember(ImagePipelineAggregation),
      ),
      vulnerabilityIdAggregation: Schema_optionalKey(
        optionalRestJsonMember(VulnerabilityIdAggregation),
      ),
    }).annotate({ identifier: "ImageScanFindingAggregation" }),
);

export type ImageScanFindingAggregation =
  typeof ImageScanFindingAggregation.Type;

export const LifecycleExecutionSnapshotResource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      snapshotId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      state: Schema_optionalKey(
        optionalRestJsonMember(LifecycleExecutionResourceState),
      ),
    }).annotate({ identifier: "LifecycleExecutionSnapshotResource" }),
  );

export type LifecycleExecutionSnapshotResource =
  typeof LifecycleExecutionSnapshotResource.Type;

export const InspectorScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    adjustedCvss: Schema_optionalKey(optionalRestJsonMember(CvssScoreDetails)),
  }).annotate({ identifier: "InspectorScoreDetails" }),
);

export type InspectorScoreDetails = typeof InspectorScoreDetails.Type;

export const DistributionFailureContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(384000),
        ),
      ),
    ),
    regionFailures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(RegionFailure).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(256),
        ),
      ),
    ),
  }).annotate({ identifier: "DistributionFailureContext" }),
);

export type DistributionFailureContext = typeof DistributionFailureContext.Type;

export const Distribution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    amiDistributionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AmiDistributionConfiguration),
    ),
    containerDistributionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ContainerDistributionConfiguration),
    ),
    licenseConfigurationArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_32)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    launchTemplateConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LaunchTemplateConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    s3ExportConfiguration: Schema_optionalKey(
      optionalRestJsonMember(S3ExportConfiguration),
    ),
    fastLaunchConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FastLaunchConfiguration).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1000),
        ),
      ),
    ),
    ssmParameterConfigurations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SsmParameterConfiguration)),
    ),
  }).annotate({ identifier: "Distribution" }),
);

export type Distribution = typeof Distribution.Type;

export const ListInfrastructureConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      infrastructureConfigurationSummaryList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InfrastructureConfigurationSummary),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListInfrastructureConfigurationsResponseContent =
  typeof ListInfrastructureConfigurationsResponseContent.Type;

export const GetInfrastructureConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      infrastructureConfiguration: Schema_optionalKey(
        optionalRestJsonMember(InfrastructureConfiguration),
      ),
    }),
  );

export type GetInfrastructureConfigurationResponseContent =
  typeof GetInfrastructureConfigurationResponseContent.Type;

export const ListComponentBuildVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      componentSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ComponentSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListComponentBuildVersionsResponseContent =
  typeof ListComponentBuildVersionsResponseContent.Type;

export const GetLifecycleExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecycleExecution: Schema_optionalKey(
        optionalRestJsonMember(LifecycleExecution),
      ),
    }),
  );

export type GetLifecycleExecutionResponseContent =
  typeof GetLifecycleExecutionResponseContent.Type;

export const ListLifecycleExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecycleExecutions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LifecycleExecution)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListLifecycleExecutionsResponseContent =
  typeof ListLifecycleExecutionsResponseContent.Type;

export const CreateImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageRecipeArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    containerRecipeArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    distributionConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    imageTestsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    enhancedImageMetadataEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    imageScanningConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    workflows: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    executionRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
  }),
);

export type CreateImageRequest = typeof CreateImageRequest.Type;

export const CreateImagePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    imageRecipeArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    containerRecipeArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    distributionConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    imageTestsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    enhancedImageMetadataEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    status: Schema_optionalKey(optionalRestJsonMember(PipelineStatus)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    imageTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    imageScanningConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    workflows: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    executionRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PipelineLoggingConfiguration),
    ),
    dryRun: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateImagePipelineRequest = typeof CreateImagePipelineRequest.Type;

export const UpdateImagePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imagePipelineArn: Schema_String.check(schemaPattern_13),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    imageRecipeArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    containerRecipeArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    distributionConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    imageTestsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    enhancedImageMetadataEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    status: Schema_optionalKey(optionalRestJsonMember(PipelineStatus)),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    imageScanningConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    workflows: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PipelineLoggingConfiguration),
    ),
    executionRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    imageTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type UpdateImagePipelineRequest = typeof UpdateImagePipelineRequest.Type;

export const ImagePipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    enhancedImageMetadataEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    imageRecipeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    containerRecipeArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    infrastructureConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    distributionConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    imageTestsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    schedule: Schema_optionalKey(optionalRestJsonMember(Schedule)),
    status: Schema_optionalKey(optionalRestJsonMember(PipelineStatus)),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dateUpdated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dateLastRun: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    lastRunStatus: Schema_optionalKey(optionalRestJsonMember(ImageStatus)),
    dateNextRun: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    imageScanningConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    imageTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    executionRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    workflows: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(PipelineLoggingConfiguration),
    ),
    consecutiveFailures: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ImagePipeline" }),
);

export type ImagePipeline = typeof ImagePipeline.Type;

export const CreateImageRecipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_3),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    semanticVersion: Schema_String.check(schemaPattern_7),
    components: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComponentConfiguration).check(Schema_isMinLength(1)),
      ),
    ),
    parentImage: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    blockDeviceMappings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceBlockDeviceMapping)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    workingDirectory: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    additionalInstanceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AdditionalInstanceConfiguration),
    ),
    amiTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    amiWatermarks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(128),
            schemaPattern_14,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    dryRun: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateImageRecipeRequest = typeof CreateImageRecipeRequest.Type;

export const InstanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    image: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    blockDeviceMappings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceBlockDeviceMapping)),
    ),
  }).annotate({ identifier: "InstanceConfiguration" }),
);

export type InstanceConfiguration = typeof InstanceConfiguration.Type;

export const ImageRecipe = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ImageType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    components: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComponentConfiguration).check(Schema_isMinLength(1)),
      ),
    ),
    parentImage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    blockDeviceMappings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceBlockDeviceMapping)),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    workingDirectory: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    additionalInstanceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(AdditionalInstanceConfiguration),
    ),
    amiTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    amiWatermarks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(128),
            schemaPattern_14,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "ImageRecipe" }),
);

export type ImageRecipe = typeof ImageRecipe.Type;

export const ResourceStateUpdateExclusionRules =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      amis: Schema_optionalKey(
        optionalRestJsonMember(LifecyclePolicyDetailExclusionRulesAmis),
      ),
    }).annotate({ identifier: "ResourceStateUpdateExclusionRules" }),
  );

export type ResourceStateUpdateExclusionRules =
  typeof ResourceStateUpdateExclusionRules.Type;

export const LifecyclePolicyDetailExclusionRules =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tagMap: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      amis: Schema_optionalKey(
        optionalRestJsonMember(LifecyclePolicyDetailExclusionRulesAmis),
      ),
    }).annotate({ identifier: "LifecyclePolicyDetailExclusionRules" }),
  );

export type LifecyclePolicyDetailExclusionRules =
  typeof LifecyclePolicyDetailExclusionRules.Type;

export const GetComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      component: Schema_optionalKey(optionalRestJsonMember(Component)),
      latestVersionReferences: Schema_optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
);

export type GetComponentResponseContent =
  typeof GetComponentResponseContent.Type;

export const ListComponentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      componentVersionList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ComponentVersion)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListComponentsResponseContent =
  typeof ListComponentsResponseContent.Type;

export const GetWorkflowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workflow: Schema_optionalKey(optionalRestJsonMember(Workflow)),
    latestVersionReferences: Schema_optionalKey(
      optionalRestJsonMember(LatestVersionReferences),
    ),
  }),
);

export type GetWorkflowResponseContent = typeof GetWorkflowResponseContent.Type;

export const ListWorkflowBuildVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workflowSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListWorkflowBuildVersionsResponseContent =
  typeof ListWorkflowBuildVersionsResponseContent.Type;

export const ListImageScanFindingAggregationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      aggregationType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      responses: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImageScanFindingAggregation)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListImageScanFindingAggregationsResponseContent =
  typeof ListImageScanFindingAggregationsResponseContent.Type;

export const LifecycleExecutionResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    resourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    state: Schema_optionalKey(
      optionalRestJsonMember(LifecycleExecutionResourceState),
    ),
    action: Schema_optionalKey(
      optionalRestJsonMember(LifecycleExecutionResourceAction),
    ),
    region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    snapshots: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LifecycleExecutionSnapshotResource)),
    ),
    imageUris: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LifecycleExecutionResource" }),
);

export type LifecycleExecutionResource = typeof LifecycleExecutionResource.Type;

export const ImageScanFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    awsAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    imageBuildVersionArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    imagePipelineArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    title: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    remediation: Schema_optionalKey(optionalRestJsonMember(Remediation)),
    severity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    firstObservedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    inspectorScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    inspectorScoreDetails: Schema_optionalKey(
      optionalRestJsonMember(InspectorScoreDetails),
    ),
    packageVulnerabilityDetails: Schema_optionalKey(
      optionalRestJsonMember(PackageVulnerabilityDetails),
    ),
    fixAvailable: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageScanFinding" }),
);

export type ImageScanFinding = typeof ImageScanFinding.Type;

export const ImageFailureContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    imageStatus: Schema_optionalKey(optionalRestJsonMember(ImageStatus)),
    workflowExecutionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    workflowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    stepExecutionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    failedStep: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    componentFailure: Schema_optionalKey(
      optionalRestJsonMember(ComponentFailureContext),
    ),
    distributionFailure: Schema_optionalKey(
      optionalRestJsonMember(DistributionFailureContext),
    ),
  }).annotate({ identifier: "ImageFailureContext" }),
);

export type ImageFailureContext = typeof ImageFailureContext.Type;

export const CreateDistributionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_3),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      distributions: Schema_Array(Distribution),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      dryRun: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type CreateDistributionConfigurationRequest =
  typeof CreateDistributionConfigurationRequest.Type;

export const UpdateDistributionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      distributionConfigurationArn: Schema_String.check(schemaPattern_9),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      distributions: Schema_Array(Distribution),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
  );

export type UpdateDistributionConfigurationRequest =
  typeof UpdateDistributionConfigurationRequest.Type;

export const DistributionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    distributions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Distribution)),
    ),
    timeoutMinutes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(30).annotate({
        expected: "a value greater than or equal to 30",
      }),
      Schema_isLessThanOrEqualTo(720).annotate({
        expected: "a value less than or equal to 720",
      }),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dateUpdated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "DistributionConfiguration" }),
);

export type DistributionConfiguration = typeof DistributionConfiguration.Type;

export const GetImagePipelineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imagePipeline: Schema_optionalKey(optionalRestJsonMember(ImagePipeline)),
    }),
);

export type GetImagePipelineResponseContent =
  typeof GetImagePipelineResponseContent.Type;

export const ListImagePipelinesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imagePipelineList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImagePipeline)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListImagePipelinesResponseContent =
  typeof ListImagePipelinesResponseContent.Type;

export const CreateContainerRecipeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      containerType: ContainerType,
      name: Schema_String.check(schemaPattern_3),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      semanticVersion: Schema_String.check(schemaPattern_7),
      components: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ComponentConfiguration).check(Schema_isMinLength(1)),
        ),
      ),
      instanceConfiguration: Schema_optionalKey(
        optionalRestJsonMember(InstanceConfiguration),
      ),
      dockerfileTemplateData: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(16000),
            schemaPattern_5,
          ),
        ),
      ),
      dockerfileTemplateUri: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      platformOverride: Schema_optionalKey(optionalRestJsonMember(Platform)),
      imageOsVersionOverride: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      parentImage: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      workingDirectory: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      targetRepository: TargetContainerRepository,
      kmsKeyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      dryRun: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type CreateContainerRecipeRequest =
  typeof CreateContainerRecipeRequest.Type;

export const ContainerRecipe = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    containerType: Schema_optionalKey(optionalRestJsonMember(ContainerType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    components: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComponentConfiguration).check(Schema_isMinLength(1)),
      ),
    ),
    instanceConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InstanceConfiguration),
    ),
    dockerfileTemplateData: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    encrypted: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parentImage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    workingDirectory: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    targetRepository: Schema_optionalKey(
      optionalRestJsonMember(TargetContainerRepository),
    ),
  }).annotate({ identifier: "ContainerRecipe" }),
);

export type ContainerRecipe = typeof ContainerRecipe.Type;

export const GetImageRecipeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imageRecipe: Schema_optionalKey(optionalRestJsonMember(ImageRecipe)),
      latestVersionReferences: Schema_optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
);

export type GetImageRecipeResponseContent =
  typeof GetImageRecipeResponseContent.Type;

export const StartResourceStateUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceArn: Schema_String.check(schemaPattern),
      state: ResourceState,
      executionRole: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      includeResources: Schema_optionalKey(
        optionalRestJsonMember(ResourceStateUpdateIncludeResources),
      ),
      exclusionRules: Schema_optionalKey(
        optionalRestJsonMember(ResourceStateUpdateExclusionRules),
      ),
      updateAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
);

export type StartResourceStateUpdateRequest =
  typeof StartResourceStateUpdateRequest.Type;

export const LifecyclePolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: LifecyclePolicyDetailAction,
    filter: LifecyclePolicyDetailFilter,
    exclusionRules: Schema_optionalKey(
      optionalRestJsonMember(LifecyclePolicyDetailExclusionRules),
    ),
  }).annotate({ identifier: "LifecyclePolicyDetail" }),
);

export type LifecyclePolicyDetail = typeof LifecyclePolicyDetail.Type;

export const ListLifecycleExecutionResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecycleExecutionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      lifecycleExecutionState: Schema_optionalKey(
        optionalRestJsonMember(LifecycleExecutionState),
      ),
      resources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LifecycleExecutionResource)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListLifecycleExecutionResourcesResponseContent =
  typeof ListLifecycleExecutionResourcesResponseContent.Type;

export const ListImageScanFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      findings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ImageScanFinding).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(25),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListImageScanFindingsResponseContent =
  typeof ListImageScanFindingsResponseContent.Type;

export const ImageState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ImageStatus)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    failureContext: Schema_optionalKey(
      optionalRestJsonMember(ImageFailureContext),
    ),
  }).annotate({ identifier: "ImageState" }),
);

export type ImageState = typeof ImageState.Type;

export const GetDistributionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      distributionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(DistributionConfiguration),
      ),
    }),
  );

export type GetDistributionConfigurationResponseContent =
  typeof GetDistributionConfigurationResponseContent.Type;

export const GetContainerRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      containerRecipe: Schema_optionalKey(
        optionalRestJsonMember(ContainerRecipe),
      ),
      latestVersionReferences: Schema_optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
  );

export type GetContainerRecipeResponseContent =
  typeof GetContainerRecipeResponseContent.Type;

export const CreateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(schemaPattern_3),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(LifecyclePolicyStatus)),
      executionRole: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      resourceType: LifecyclePolicyResourceType,
      policyDetails: Schema_Array(LifecyclePolicyDetail).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
      resourceSelection: LifecyclePolicyResourceSelection,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      dryRun: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type CreateLifecyclePolicyRequest =
  typeof CreateLifecyclePolicyRequest.Type;

export const UpdateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lifecyclePolicyArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_17,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(LifecyclePolicyStatus)),
      executionRole: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      resourceType: LifecyclePolicyResourceType,
      policyDetails: Schema_Array(LifecyclePolicyDetail).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(3),
      ),
      resourceSelection: LifecyclePolicyResourceSelection,
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
    }),
);

export type UpdateLifecyclePolicyRequest =
  typeof UpdateLifecyclePolicyRequest.Type;

export const LifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(LifecyclePolicyStatus)),
    executionRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(LifecyclePolicyResourceType),
    ),
    policyDetails: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(LifecyclePolicyDetail).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    resourceSelection: Schema_optionalKey(
      optionalRestJsonMember(LifecyclePolicyResourceSelection),
    ),
    dateCreated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dateUpdated: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dateLastRun: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "LifecyclePolicy" }),
);

export type LifecyclePolicy = typeof LifecyclePolicy.Type;

export const Ami = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    region: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    image: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ImageState)),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "Ami" }),
);

export type Ami = typeof Ami.Type;

export const GetLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecyclePolicy: Schema_optionalKey(
        optionalRestJsonMember(LifecyclePolicy),
      ),
    }),
  );

export type GetLifecyclePolicyResponseContent =
  typeof GetLifecyclePolicyResponseContent.Type;

export const OutputResources = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amis: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Ami))),
    containers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Container)),
    ),
  }).annotate({ identifier: "OutputResources" }),
);

export type OutputResources = typeof OutputResources.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ImageType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(64),
          schemaPattern_37,
        ),
      ),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    enhancedImageMetadataEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    osVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ImageState)),
    imageRecipe: Schema_optionalKey(optionalRestJsonMember(ImageRecipe)),
    containerRecipe: Schema_optionalKey(
      optionalRestJsonMember(ContainerRecipe),
    ),
    sourcePipelineName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sourcePipelineArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    infrastructureConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InfrastructureConfiguration),
    ),
    distributionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DistributionConfiguration),
    ),
    imageTestsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    outputResources: Schema_optionalKey(
      optionalRestJsonMember(OutputResources),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    buildType: Schema_optionalKey(optionalRestJsonMember(BuildType)),
    imageSource: Schema_optionalKey(optionalRestJsonMember(ImageSource)),
    scanState: Schema_optionalKey(optionalRestJsonMember(ImageScanState)),
    imageScanningConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    deprecationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lifecycleExecutionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    executionRole: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    workflows: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const ImageSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(ImageType)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(64),
          schemaPattern_37,
        ),
      ),
    ),
    platform: Schema_optionalKey(optionalRestJsonMember(Platform)),
    osVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ImageState)),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    dateCreated: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    outputResources: Schema_optionalKey(
      optionalRestJsonMember(OutputResources),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    buildType: Schema_optionalKey(optionalRestJsonMember(BuildType)),
    imageSource: Schema_optionalKey(optionalRestJsonMember(ImageSource)),
    deprecationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lifecycleExecutionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
  }).annotate({ identifier: "ImageSummary" }),
);

export type ImageSummary = typeof ImageSummary.Type;

export const GetImageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    image: Schema_optionalKey(optionalRestJsonMember(Image)),
    latestVersionReferences: Schema_optionalKey(
      optionalRestJsonMember(LatestVersionReferences),
    ),
  }),
);

export type GetImageResponseContent = typeof GetImageResponseContent.Type;

export const ListImageBuildVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      imageSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ImageSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListImageBuildVersionsResponseContent =
  typeof ListImageBuildVersionsResponseContent.Type;

export const ListImagePipelineImagesResponseContent =
  ListImageBuildVersionsResponseContent;

export type ListImagePipelineImagesResponseContent =
  typeof ListImagePipelineImagesResponseContent.Type;
