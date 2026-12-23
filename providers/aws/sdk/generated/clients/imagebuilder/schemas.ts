// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):image\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^lce-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]+\\.[0-9]+\\.[0-9]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?|third-party):component\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?:[0-9]+|x)\\.(?:[0-9]+|x)\\.(?:[0-9]+|x)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\\/[a-z0-9-_]+\\/(?:[0-9]+|x)\\.(?:[0-9]+|x)\\.(?:[0-9]+|x)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\\/[a-z0-9-_]+\\/(?:[0-9]+|x)\\.(?:[0-9]+|x)\\.(?:[0-9]+|x)$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:arn:aws(?:-[a-z]+)*:iam::[0-9]{12}:role\\/)?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9()\\[\\]./'@_\\-][A-Za-z0-9 ()\\[\\]./'@_\\-]{1,126}[A-Za-z0-9()\\[\\]./'@_\\-]$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:sns:[^:]+:[0-9]{12}:[a-zA-Z0-9-_]{1,256}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws):lifecycle-policy\\/[a-z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):workflow\\/(build|test|distribution)\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?|third-party):component\\/[a-z0-9-_]+\\/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):image\\/[a-z0-9-_]+\\/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?|third-party):(?:image-recipe|container-recipe|infrastructure-configuration|distribution-configuration|component|image|image-pipeline|lifecycle-policy|workflow\\/(?:build|test|distribution))\\/[a-z0-9-_]+(?:\\/(?:(?:x|[0-9]+)\\.(?:x|[0-9]+)\\.(?:x|[0-9]+))(?:\\/[0-9]+)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/[^/]+\\/.+[^/]$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):workflow\\/(build|test|distribution)\\/[a-z0-9-_]+\\/(?:(?:([0-9]+|x)\\.([0-9]+|x)\\.([0-9]+|x))|(?:[0-9]+\\.[0-9]+\\.[0-9]+\\/[0-9]+))$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9-_+#]{0,99}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9-_]{1,99}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?|third-party):component\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):image\\/[a-z0-9-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(?:-[a-z]+)*:imagebuilder:[a-z]{2,}(?:-[a-z]+)+-[0-9]+:(?:[0-9]{12}|aws(?:-[a-z-]+)?):workflow\\/(build|test|distribution)\\/[a-z0-9-_]+\\/(?:[0-9]+|x)\\.(?:[0-9]+|x)\\.(?:[0-9]+|x)$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9\\s_.:/=+\\-@]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:license-manager:[^:]+:[0-9]{12}:license-configuration:lic-[a-z0-9-_]{32}$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_/\\.]{1,512}$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]{2,}(?:\\/[a-zA-Z0-9-_+]+)*$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^optional|required$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[0-9]+\\.[0-9]+\\.[0-9]+(?:\\/[0-9]+)?$", "u"),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]{1,1024}$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp('^[0-9a-zA-Z./_ :,{}"*-]{1,1024}$', "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00]*$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[-_A-Za-z0-9{][-_A-Za-z0-9\\s:{}\\.]+[-_A-Za-z0-9}]$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^lt-[a-z0-9-_]{17}$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.\\-\\/]+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^String|Integer|Boolean|StringList$", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]{1,25}$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^string|integer|boolean|stringList$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:organizations::[0-9]{12}:organization\\/o-[a-z0-9]{10,32}$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:]*:organizations::[0-9]{12}:ou\\/o-[a-z0-9]{10,32}\\/ou-[0-9a-z]{4,32}-[0-9a-z]{8,32}$",
      "u",
    ),
  ),
);

export const CancelImageCreationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageBuildVersionArn: Schema_String.check(schemaPattern),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type CancelImageCreationRequest = typeof CancelImageCreationRequest.Type;

export const CancelImageCreationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      imageBuildVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CancelImageCreationResponseContent =
  typeof CancelImageCreationResponseContent.Type;

export const CallRateLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      lifecycleExecutionId: Schema_String.check(schemaPattern_2),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
);

export type CancelLifecycleExecutionRequest =
  typeof CancelLifecycleExecutionRequest.Type;

export const CancelLifecycleExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lifecycleExecutionId: optionalKey(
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
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      distributionConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type CreateDistributionConfigurationResponseContent =
  typeof CreateDistributionConfigurationResponseContent.Type;

export const CreateImagePipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      imagePipelineArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }),
  );

export type CreateImagePipelineResponseContent =
  typeof CreateImagePipelineResponseContent.Type;

export const CreateInfrastructureConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      infrastructureConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type CreateInfrastructureConfigurationResponseContent =
  typeof CreateInfrastructureConfigurationResponseContent.Type;

export const CreateLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      lifecyclePolicyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type CreateLifecyclePolicyResponseContent =
  typeof CreateLifecyclePolicyResponseContent.Type;

export const DeleteComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    componentBuildVersionArn: Schema_String.check(schemaPattern_6),
  }),
);

export type DeleteComponentRequest = typeof DeleteComponentRequest.Type;

export const DeleteComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      componentBuildVersionArn: optionalKey(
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
    Struct({
      containerRecipeArn: Schema_String.check(schemaPattern_8),
    }),
);

export type DeleteContainerRecipeRequest =
  typeof DeleteContainerRecipeRequest.Type;

export const DeleteContainerRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      containerRecipeArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
    }),
  );

export type DeleteContainerRecipeResponseContent =
  typeof DeleteContainerRecipeResponseContent.Type;

export const DeleteDistributionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      distributionConfigurationArn: Schema_String.check(schemaPattern_9),
    }),
  );

export type DeleteDistributionConfigurationRequest =
  typeof DeleteDistributionConfigurationRequest.Type;

export const DeleteDistributionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      distributionConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
      ),
    }),
  );

export type DeleteDistributionConfigurationResponseContent =
  typeof DeleteDistributionConfigurationResponseContent.Type;

export const DeleteImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageBuildVersionArn: Schema_String.check(schemaPattern),
  }),
);

export type DeleteImageRequest = typeof DeleteImageRequest.Type;

export const DeleteImageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    imageBuildVersionArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type DeleteImageResponseContent = typeof DeleteImageResponseContent.Type;

export const DeleteImagePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imagePipelineArn: Schema_String.check(schemaPattern_13),
  }),
);

export type DeleteImagePipelineRequest = typeof DeleteImagePipelineRequest.Type;

export const DeleteImagePipelineResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imagePipelineArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
    }),
  );

export type DeleteImagePipelineResponseContent =
  typeof DeleteImagePipelineResponseContent.Type;

export const DeleteImageRecipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageRecipeArn: Schema_String.check(schemaPattern_10),
  }),
);

export type DeleteImageRecipeRequest = typeof DeleteImageRecipeRequest.Type;

export const DeleteImageRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imageRecipeArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type DeleteImageRecipeResponseContent =
  typeof DeleteImageRecipeResponseContent.Type;

export const DeleteInfrastructureConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    }),
  );

export type DeleteInfrastructureConfigurationRequest =
  typeof DeleteInfrastructureConfigurationRequest.Type;

export const DeleteInfrastructureConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      infrastructureConfigurationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
    }),
  );

export type DeleteInfrastructureConfigurationResponseContent =
  typeof DeleteInfrastructureConfigurationResponseContent.Type;

export const DeleteLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      lifecyclePolicyArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_17,
      ),
    }),
);

export type DeleteLifecyclePolicyRequest =
  typeof DeleteLifecyclePolicyRequest.Type;

export const DeleteLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lifecyclePolicyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_17,
          ),
        ),
      ),
    }),
  );

export type DeleteLifecyclePolicyResponseContent =
  typeof DeleteLifecyclePolicyResponseContent.Type;

export const DeleteWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workflowBuildVersionArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1024),
      schemaPattern_18,
    ),
  }),
);

export type DeleteWorkflowRequest = typeof DeleteWorkflowRequest.Type;

export const DeleteWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workflowBuildVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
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
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      imageBuildVersionArn: optionalKey(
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
  Struct({
    componentBuildVersionArn: Schema_String.check(schemaPattern_19),
  }),
);

export type GetComponentRequest = typeof GetComponentRequest.Type;

export const GetComponentPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    componentArn: Schema_String.check(schemaPattern_6),
  }),
);

export type GetComponentPolicyRequest = typeof GetComponentPolicyRequest.Type;

export const GetComponentPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      policy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(30000)),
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
  Struct({
    imageBuildVersionArn: Schema_String.check(schemaPattern_20),
  }),
);

export type GetImageRequest = typeof GetImageRequest.Type;

export const GetImagePipelineRequest = DeleteImagePipelineRequest;

export type GetImagePipelineRequest = typeof GetImagePipelineRequest.Type;

export const GetImagePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      lifecycleExecutionId: Schema_String.check(schemaPattern_2),
    }),
);

export type GetLifecycleExecutionRequest =
  typeof GetLifecycleExecutionRequest.Type;

export const GetLifecyclePolicyRequest = DeleteLifecyclePolicyRequest;

export type GetLifecyclePolicyRequest = typeof GetLifecyclePolicyRequest.Type;

export const GetMarketplaceResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      url: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      data: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type GetMarketplaceResourceResponseContent =
  typeof GetMarketplaceResourceResponseContent.Type;

export const GetWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workflowBuildVersionArn: Schema_String.check(schemaPattern_23),
  }),
);

export type GetWorkflowRequest = typeof GetWorkflowRequest.Type;

export const GetWorkflowExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workflowExecutionId: Schema_String.check(schemaPattern_24),
    }),
);

export type GetWorkflowExecutionRequest =
  typeof GetWorkflowExecutionRequest.Type;

export const GetWorkflowStepExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      stepExecutionId: Schema_String.check(schemaPattern_26),
    }),
);

export type GetWorkflowStepExecutionRequest =
  typeof GetWorkflowStepExecutionRequest.Type;

export const ImportComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      componentBuildVersionArn: optionalKey(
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
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imageArn: optionalKey(optionalRestJsonMember(Schema_String)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
    }),
);

export type ImportVmImageResponseContent =
  typeof ImportVmImageResponseContent.Type;

export const ListComponentBuildVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      componentVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_28)),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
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
  Struct({
    imageBuildVersionArn: Schema_String.check(schemaPattern),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
      ),
    ),
  }),
);

export type ListImagePackagesRequest = typeof ListImagePackagesRequest.Type;

export const ListLifecycleExecutionResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lifecycleExecutionId: Schema_String.check(schemaPattern_2),
      parentResourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListLifecycleExecutionResourcesRequest =
  typeof ListLifecycleExecutionResourcesRequest.Type;

export const ListLifecycleExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
      resourceArn: Schema_String.check(schemaPattern_21),
    }),
);

export type ListLifecycleExecutionsRequest =
  typeof ListLifecycleExecutionsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_21),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const InvalidParameterException = CallRateLimitExceededException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const ListWaitingWorkflowStepsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
);

export type ListWaitingWorkflowStepsRequest =
  typeof ListWaitingWorkflowStepsRequest.Type;

export const ListWorkflowBuildVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workflowVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListWorkflowBuildVersionsRequest =
  typeof ListWorkflowBuildVersionsRequest.Type;

export const ListWorkflowExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
      imageBuildVersionArn: Schema_String.check(schemaPattern),
    }),
);

export type ListWorkflowExecutionsRequest =
  typeof ListWorkflowExecutionsRequest.Type;

export const ListWorkflowStepExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
      workflowExecutionId: Schema_String.check(schemaPattern_24),
    }),
  );

export type ListWorkflowStepExecutionsRequest =
  typeof ListWorkflowStepExecutionsRequest.Type;

export const PutComponentPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    componentArn: Schema_String.check(schemaPattern_6),
    policy: Schema_String.check(isMinLength(1), isMaxCodePoints(30000)),
  }),
);

export type PutComponentPolicyRequest = typeof PutComponentPolicyRequest.Type;

export const PutComponentPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      componentArn: optionalKey(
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
    Struct({
      containerRecipeArn: Schema_String.check(schemaPattern_8),
      policy: Schema_String.check(isMinLength(1), isMaxCodePoints(30000)),
    }),
);

export type PutContainerRecipePolicyRequest =
  typeof PutContainerRecipePolicyRequest.Type;

export const PutContainerRecipePolicyResponseContent =
  DeleteContainerRecipeResponseContent;

export type PutContainerRecipePolicyResponseContent =
  typeof PutContainerRecipePolicyResponseContent.Type;

export const PutImagePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageArn: Schema_String.check(schemaPattern),
    policy: Schema_String.check(isMinLength(1), isMaxCodePoints(30000)),
  }),
);

export type PutImagePolicyRequest = typeof PutImagePolicyRequest.Type;

export const PutImagePolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imageArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
);

export type PutImagePolicyResponseContent =
  typeof PutImagePolicyResponseContent.Type;

export const PutImageRecipePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      imageRecipeArn: Schema_String.check(schemaPattern_10),
      policy: Schema_String.check(isMinLength(1), isMaxCodePoints(30000)),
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
    Struct({
      stepExecutionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
      ),
      imageBuildVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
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
    Struct({
      lifecycleExecutionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      resourceArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type StartResourceStateUpdateResponseContent =
  typeof StartResourceStateUpdateResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_21),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_31,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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
  Struct({
    latestVersionArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    latestMajorVersionArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    latestMinorVersionArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    latestPatchVersionArn: optionalKey(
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
  Struct({
    imageTestsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeoutMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageTestsConfiguration" }),
);

export type ImageTestsConfiguration = typeof ImageTestsConfiguration.Type;

export const ImageLoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logGroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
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
    Struct({
      imageLogGroupName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_33,
          ),
        ),
      ),
      pipelineLogGroupName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(30).annotate({
      expected: "a value with at most 30 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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
  Struct({
    httpTokens: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_36)),
    ),
    httpPutResponseHopLimit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(64).annotate({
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
  Struct({
    secureBootEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    uefiData: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(64000)),
      ),
    ),
  }).annotate({ identifier: "RegisterImageOptions" }),
);

export type RegisterImageOptions = typeof RegisterImageOptions.Type;

export const WindowsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageIndex: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(4294967295).annotate({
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
  Struct({
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
    ),
    values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_39)).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const ImagePackage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    packageName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    packageVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ImagePackage" }),
);

export type ImagePackage = typeof ImagePackage.Type;

export const ImageScanFindingsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_38)),
    ),
    values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_39)).check(
          isMinLength(1),
          isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageScanFindingsFilter" }),
);

export type ImageScanFindingsFilter = typeof ImageScanFindingsFilter.Type;

export const WorkflowStepExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stepExecutionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    imageBuildVersionArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    workflowExecutionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    workflowBuildVersionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    action: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    startTime: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WorkflowStepExecution" }),
);

export type WorkflowStepExecution = typeof WorkflowStepExecution.Type;

export const WorkflowStepActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkflowStepActionType" }),
);

export type WorkflowStepActionType = typeof WorkflowStepActionType.Type;

export const ResourceStateUpdateIncludeResources =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      amis: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      snapshots: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      containers: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "ResourceStateUpdateIncludeResources" }),
  );

export type ResourceStateUpdateIncludeResources =
  typeof ResourceStateUpdateIncludeResources.Type;

export const ComponentParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    value: Schema_Array(
      Schema_String.check(isMinCodePoints(0), schemaPattern_40),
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
    Struct({
      launchTemplateId: Schema_String.check(schemaPattern_43),
      accountId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
      ),
      setDefaultVersion: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "LaunchTemplateConfiguration" }),
);

export type LaunchTemplateConfiguration =
  typeof LaunchTemplateConfiguration.Type;

export const EcrConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    repositoryName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    containerTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    value: Schema_Array(
      Schema_String.check(isMinCodePoints(0), schemaPattern_40),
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
  Struct({
    failureCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "AutoDisablePolicy" }),
);

export type AutoDisablePolicy = typeof AutoDisablePolicy.Type;

export const SystemsManagerAgent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    uninstallAfterBuild: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SystemsManagerAgent" }),
);

export type SystemsManagerAgent = typeof SystemsManagerAgent.Type;

export const S3Logs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3BucketName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    s3KeyPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
    Struct({
      name: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      capacityWaitTimeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(3600).annotate({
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
    Struct({
      name: Schema_String.check(schemaPattern_3),
      semanticVersion: Schema_String.check(schemaPattern_7),
    }).annotate({ identifier: "LifecyclePolicyResourceSelectionRecipe" }),
  );

export type LifecyclePolicyResourceSelectionRecipe =
  typeof LifecyclePolicyResourceSelectionRecipe.Type;

export const ComponentParameterDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    type: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20),
      schemaPattern_45,
    ),
    defaultValue: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinCodePoints(0), schemaPattern_40)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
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
    Struct({
      hasImpactedResources: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "LifecycleExecutionResourcesImpactedSummary" }),
  );

export type LifecycleExecutionResourcesImpactedSummary =
  typeof LifecycleExecutionResourcesImpactedSummary.Type;

export const WorkflowParameterDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_5,
    ),
    type: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20),
      schemaPattern_47,
    ),
    defaultValue: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinCodePoints(0), schemaPattern_40)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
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
    Struct({
      userIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_42)).check(
            isMinLength(1),
            isMaxLength(1536),
          ),
        ),
      ),
      userGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
      ),
      organizationArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_48)).check(
            isMinLength(1),
            isMaxLength(25),
          ),
        ),
      ),
      organizationalUnitArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_49)).check(
            isMinLength(1),
            isMaxLength(25),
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
    Struct({
      targetResourceCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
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
    Struct({
      launchTemplateId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_43)),
      ),
      launchTemplateName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      launchTemplateVersion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
    Struct({
      amis: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      snapshots: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      containers: optionalKey(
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
  Struct({
    region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    imageUris: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
  Struct({
    all: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    critical: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    high: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    medium: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "SeverityCounts" }),
);

export type SeverityCounts = typeof SeverityCounts.Type;

export const RemediationRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    text: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "RemediationRecommendation" }),
);

export type RemediationRecommendation = typeof RemediationRecommendation.Type;

export const VulnerablePackage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    sourceLayerHash: optionalKey(optionalRestJsonMember(Schema_String)),
    epoch: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    release: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    arch: optionalKey(optionalRestJsonMember(Schema_String)),
    packageManager: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    filePath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    fixedInVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    remediation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "VulnerablePackage" }),
);

export type VulnerablePackage = typeof VulnerablePackage.Type;

export const CvssScore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    scoringVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    source: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
  Struct({
    componentArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    phaseName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    stepName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    action: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    errorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(384000)),
      ),
    ),
  }).annotate({ identifier: "ComponentFailureContext" }),
);

export type ComponentFailureContext = typeof ComponentFailureContext.Type;

export const CvssScoreAdjustment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metric: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
  Struct({
    name: Schema_String.check(schemaPattern_3),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    changeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    platform: Platform,
    supportedOsVersions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
    ),
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(16000),
          schemaPattern_5,
        ),
      ),
    ),
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    dryRun: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateComponentRequest = typeof CreateComponentRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartImagePipelineExecutionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      imagePipelineArn: Schema_String.check(schemaPattern_13),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type StartImagePipelineExecutionRequest =
  typeof StartImagePipelineExecutionRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(schemaPattern_21),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DistributionConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
      dateUpdated: optionalKey(optionalRestJsonMember(Schema_String)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      regions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
      ),
    }).annotate({ identifier: "DistributionConfigurationSummary" }),
  );

export type DistributionConfigurationSummary =
  typeof DistributionConfigurationSummary.Type;

export const ImageRecipeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    parentImage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ImageRecipeSummary" }),
);

export type ImageRecipeSummary = typeof ImageRecipeSummary.Type;

export const CreateComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      componentBuildVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      latestVersionReferences: optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
);

export type CreateComponentResponseContent =
  typeof CreateComponentResponseContent.Type;

export const CreateContainerRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      containerRecipeArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      latestVersionReferences: optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
  );

export type CreateContainerRecipeResponseContent =
  typeof CreateContainerRecipeResponseContent.Type;

export const CreateImageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    imageBuildVersionArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    latestVersionReferences: optionalKey(
      optionalRestJsonMember(LatestVersionReferences),
    ),
  }),
);

export type CreateImageResponseContent = typeof CreateImageResponseContent.Type;

export const CreateImageRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      imageRecipeArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      latestVersionReferences: optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
  );

export type CreateImageRecipeResponseContent =
  typeof CreateImageRecipeResponseContent.Type;

export const CreateWorkflowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      workflowBuildVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      latestVersionReferences: optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
);

export type CreateWorkflowResponseContent =
  typeof CreateWorkflowResponseContent.Type;

export const ContainerRecipeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    containerType: optionalKey(optionalRestJsonMember(ContainerType)),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    parentImage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    instanceImage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ContainerRecipeSummary" }),
);

export type ContainerRecipeSummary = typeof ContainerRecipeSummary.Type;

export const DistributeImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceImage: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    distributionConfigurationArn: Schema_String.check(schemaPattern_9),
    executionRole: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
  }),
);

export type DistributeImageRequest = typeof DistributeImageRequest.Type;

export const ImportVmImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    platform: Platform,
    osVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    vmImportTaskId: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type ImportVmImageRequest = typeof ImportVmImageRequest.Type;

export const LifecyclePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(LifecyclePolicyStatus)),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    resourceType: optionalKey(
      optionalRestJsonMember(LifecyclePolicyResourceType),
    ),
    dateCreated: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dateUpdated: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dateLastRun: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "LifecyclePolicySummary" }),
);

export type LifecyclePolicySummary = typeof LifecyclePolicySummary.Type;

export const CreateWorkflowRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    changeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(16000),
          schemaPattern_5,
        ),
      ),
    ),
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    type: WorkflowType,
    dryRun: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateWorkflowRequest = typeof CreateWorkflowRequest.Type;

export const WorkflowVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_30)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WorkflowVersion" }),
);

export type WorkflowVersion = typeof WorkflowVersion.Type;

export const GetMarketplaceResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceType: MarketplaceResourceType,
      resourceArn: Schema_String.check(schemaPattern_21),
      resourceLocation: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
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
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      workflowBuildVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      workflowExecutionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      imageBuildVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      type: optionalKey(optionalRestJsonMember(WorkflowType)),
      status: optionalKey(optionalRestJsonMember(WorkflowExecutionStatus)),
      message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      totalStepCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      totalStepsSucceeded: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      totalStepsFailed: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      totalStepsSkipped: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      startTime: optionalKey(optionalRestJsonMember(Schema_String)),
      endTime: optionalKey(optionalRestJsonMember(Schema_String)),
      parallelGroup: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_25,
          ),
        ),
      ),
    }),
  );

export type GetWorkflowExecutionResponseContent =
  typeof GetWorkflowExecutionResponseContent.Type;

export const WorkflowExecutionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workflowBuildVersionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    workflowExecutionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    status: optionalKey(optionalRestJsonMember(WorkflowExecutionStatus)),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    totalStepCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    totalStepsSucceeded: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    totalStepsFailed: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    totalStepsSkipped: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    startTime: optionalKey(optionalRestJsonMember(Schema_String)),
    endTime: optionalKey(optionalRestJsonMember(Schema_String)),
    parallelGroup: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_25,
        ),
      ),
    ),
    retried: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "WorkflowExecutionMetadata" }),
);

export type WorkflowExecutionMetadata = typeof WorkflowExecutionMetadata.Type;

export const GetWorkflowStepExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      stepExecutionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
      ),
      workflowBuildVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      workflowExecutionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      imageBuildVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      action: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
      ),
      status: optionalKey(optionalRestJsonMember(WorkflowStepExecutionStatus)),
      rollbackStatus: optionalKey(
        optionalRestJsonMember(WorkflowStepExecutionRollbackStatus),
      ),
      message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      inputs: optionalKey(optionalRestJsonMember(Schema_String)),
      outputs: optionalKey(optionalRestJsonMember(Schema_String)),
      startTime: optionalKey(optionalRestJsonMember(Schema_String)),
      endTime: optionalKey(optionalRestJsonMember(Schema_String)),
      onFailure: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      timeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(43200).annotate({
              expected: "a value less than or equal to 43200",
            }),
          ),
        ),
      ),
      attemptNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      maxAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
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
  Struct({
    stepExecutionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    action: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    status: optionalKey(optionalRestJsonMember(WorkflowStepExecutionStatus)),
    rollbackStatus: optionalKey(
      optionalRestJsonMember(WorkflowStepExecutionRollbackStatus),
    ),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
      ),
    ),
    inputs: optionalKey(optionalRestJsonMember(Schema_String)),
    outputs: optionalKey(optionalRestJsonMember(Schema_String)),
    startTime: optionalKey(optionalRestJsonMember(Schema_String)),
    endTime: optionalKey(optionalRestJsonMember(Schema_String)),
    attemptNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    maxAttempts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WorkflowStepMetadata" }),
);

export type WorkflowStepMetadata = typeof WorkflowStepMetadata.Type;

export const ImportComponentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    changeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    type: ComponentType,
    format: ComponentFormat,
    platform: Platform,
    data: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    uri: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type ImportComponentRequest = typeof ImportComponentRequest.Type;

export const ImportDiskImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    semanticVersion: Schema_String.check(schemaPattern_4),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    platform: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    osVersion: Schema_String.check(isMinLength(1)),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    uri: Schema_String,
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    registerImageOptions: optionalKey(
      optionalRestJsonMember(RegisterImageOptions),
    ),
    windowsConfiguration: optionalKey(
      optionalRestJsonMember(WindowsConfiguration),
    ),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
  }),
);

export type ImportDiskImageRequest = typeof ImportDiskImageRequest.Type;

export const ListComponentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    owner: optionalKey(optionalRestJsonMember(Ownership)),
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    byName: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
      ),
    ),
  }),
);

export type ListComponentsRequest = typeof ListComponentsRequest.Type;

export const ListContainerRecipesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      owner: optionalKey(optionalRestJsonMember(Ownership)),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
);

export type ListContainerRecipesRequest =
  typeof ListContainerRecipesRequest.Type;

export const ListDistributionConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListDistributionConfigurationsRequest =
  typeof ListDistributionConfigurationsRequest.Type;

export const ListImageBuildVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      imageVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_29)),
      ),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
);

export type ListImageBuildVersionsRequest =
  typeof ListImageBuildVersionsRequest.Type;

export const ListImagePipelineImagesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      imagePipelineArn: Schema_String.check(schemaPattern_13),
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Filter).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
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
    Struct({
      filter: optionalKey(optionalRestJsonMember(Filter)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListImageScanFindingAggregationsRequest =
  typeof ListImageScanFindingAggregationsRequest.Type;

export const ListImagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    owner: optionalKey(optionalRestJsonMember(Ownership)),
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    byName: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
      ),
    ),
    includeDeprecated: optionalKey(optionalRestJsonMember(Schema_Boolean)),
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
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imagePackageList: optionalKey(
        optionalRestJsonMember(Schema_Array(ImagePackage)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListImagePackagesResponseContent =
  typeof ListImagePackagesResponseContent.Type;

export const ListImageScanFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ImageScanFindingsFilter).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
);

export type ListImageScanFindingsRequest =
  typeof ListImageScanFindingsRequest.Type;

export const ListWaitingWorkflowStepsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      steps: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowStepExecution)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListWaitingWorkflowStepsResponseContent =
  typeof ListWaitingWorkflowStepsResponseContent.Type;

export const SendWorkflowStepActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      stepExecutionId: Schema_String.check(schemaPattern_26),
      imageBuildVersionArn: Schema_String.check(schemaPattern),
      action: WorkflowStepActionType,
      reason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
);

export type SendWorkflowStepActionRequest =
  typeof SendWorkflowStepActionRequest.Type;

export const ComponentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    componentArn: Schema_String.check(schemaPattern_19),
    parameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComponentParameter).check(isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "ComponentConfiguration" }),
);

export type ComponentConfiguration = typeof ComponentConfiguration.Type;

export const TargetContainerRepository = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    service: ContainerRepositoryService,
    repositoryName: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "TargetContainerRepository" }),
);

export type TargetContainerRepository = typeof TargetContainerRepository.Type;

export const WorkflowConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workflowArn: Schema_String.check(schemaPattern_23),
    parameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(WorkflowParameter).check(isMinLength(1)),
      ),
    ),
    parallelGroup: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_25,
        ),
      ),
    ),
    onFailure: optionalKey(optionalRestJsonMember(OnWorkflowFailure)),
  }).annotate({ identifier: "WorkflowConfiguration" }),
);

export type WorkflowConfiguration = typeof WorkflowConfiguration.Type;

export const Schedule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scheduleExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    timezone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(100),
          schemaPattern_34,
        ),
      ),
    ),
    pipelineExecutionStartCondition: optionalKey(
      optionalRestJsonMember(PipelineExecutionStartCondition),
    ),
    autoDisablePolicy: optionalKey(optionalRestJsonMember(AutoDisablePolicy)),
  }).annotate({ identifier: "Schedule" }),
);

export type Schedule = typeof Schedule.Type;

export const AdditionalInstanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      systemsManagerAgent: optionalKey(
        optionalRestJsonMember(SystemsManagerAgent),
      ),
      userDataOverride: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(21847),
            schemaPattern_35,
          ),
        ),
      ),
    }).annotate({ identifier: "AdditionalInstanceConfiguration" }),
);

export type AdditionalInstanceConfiguration =
  typeof AdditionalInstanceConfiguration.Type;

export const Logging = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Logs: optionalKey(optionalRestJsonMember(S3Logs)),
  }).annotate({ identifier: "Logging" }),
);

export type Logging = typeof Logging.Type;

export const Placement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilityZone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    tenancy: optionalKey(optionalRestJsonMember(TenancyType)),
    hostId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    hostResourceGroupArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "Placement" }),
);

export type Placement = typeof Placement.Type;

export const ParentInstanceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autoScalingGroup: AutoScalingGroupConfiguration,
    }).annotate({ identifier: "ParentInstanceConfiguration" }),
);

export type ParentInstanceConfiguration =
  typeof ParentInstanceConfiguration.Type;

export const LifecyclePolicyResourceSelection =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      recipes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(LifecyclePolicyResourceSelectionRecipe).check(
            isMinLength(1),
            isMaxLength(50),
          ),
        ),
      ),
      tagMap: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "LifecyclePolicyResourceSelection" }),
  );

export type LifecyclePolicyResourceSelection =
  typeof LifecyclePolicyResourceSelection.Type;

export const ImageVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    type: optionalKey(optionalRestJsonMember(ImageType)),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    osVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    buildType: optionalKey(optionalRestJsonMember(BuildType)),
    imageSource: optionalKey(optionalRestJsonMember(ImageSource)),
  }).annotate({ identifier: "ImageVersion" }),
);

export type ImageVersion = typeof ImageVersion.Type;

export const ComponentState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ComponentStatus)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ComponentState" }),
);

export type ComponentState = typeof ComponentState.Type;

export const LifecycleExecutionState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(LifecycleExecutionStatus)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "LifecycleExecutionState" }),
);

export type LifecycleExecutionState = typeof LifecycleExecutionState.Type;

export const ResourceState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ResourceStatus)),
  }).annotate({ identifier: "ResourceState" }),
);

export type ResourceState = typeof ResourceState.Type;

export const AmiDistributionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(127),
            schemaPattern_41,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      targetAccountIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_42)).check(
            isMinLength(1),
            isMaxLength(1536),
          ),
        ),
      ),
      amiTags: optionalKey(optionalRestJsonMember(TagMap)),
      kmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      launchPermission: optionalKey(
        optionalRestJsonMember(LaunchPermissionConfiguration),
      ),
    }).annotate({ identifier: "AmiDistributionConfiguration" }),
);

export type AmiDistributionConfiguration =
  typeof AmiDistributionConfiguration.Type;

export const S3ExportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roleName: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    diskImageFormat: DiskImageFormat,
    s3Bucket: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    s3Prefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "S3ExportConfiguration" }),
);

export type S3ExportConfiguration = typeof S3ExportConfiguration.Type;

export const FastLaunchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: Schema_Boolean.annotate({ default: false }),
    snapshotConfiguration: optionalKey(
      optionalRestJsonMember(FastLaunchSnapshotConfiguration),
    ),
    maxParallelLaunches: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    launchTemplate: optionalKey(
      optionalRestJsonMember(FastLaunchLaunchTemplateSpecification),
    ),
    accountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
    ),
  }).annotate({ identifier: "FastLaunchConfiguration" }),
);

export type FastLaunchConfiguration = typeof FastLaunchConfiguration.Type;

export const SsmParameterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amiAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
    ),
    parameterName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_44,
    ),
    dataType: optionalKey(optionalRestJsonMember(SsmParameterDataType)),
  }).annotate({ identifier: "SsmParameterConfiguration" }),
);

export type SsmParameterConfiguration = typeof SsmParameterConfiguration.Type;

export const ScanResultCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maximumSeverityLabel: MaximumSeverityLabel,
    fixAvailable: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ScanResultCondition" }),
);

export type ScanResultCondition = typeof ScanResultCondition.Type;

export const EbsInstanceBlockDeviceSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      deleteOnTermination: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      iops: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(100).annotate({
              expected: "a value greater than or equal to 100",
            }),
            isLessThanOrEqualTo(64000).annotate({
              expected: "a value less than or equal to 64000",
            }),
          ),
        ),
      ),
      kmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      snapshotId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      volumeSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(16000).annotate({
              expected: "a value less than or equal to 16000",
            }),
          ),
        ),
      ),
      volumeType: optionalKey(optionalRestJsonMember(EbsVolumeType)),
      throughput: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(125).annotate({
              expected: "a value greater than or equal to 125",
            }),
            isLessThanOrEqualTo(1000).annotate({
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
    Struct({
      type: LifecyclePolicyDetailActionType,
      includeResources: optionalKey(
        optionalRestJsonMember(LifecyclePolicyDetailActionIncludeResources),
      ),
    }).annotate({ identifier: "LifecyclePolicyDetailAction" }),
);

export type LifecyclePolicyDetailAction =
  typeof LifecyclePolicyDetailAction.Type;

export const LifecyclePolicyDetailFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      type: LifecyclePolicyDetailFilterType,
      value: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      unit: optionalKey(optionalRestJsonMember(LifecyclePolicyTimeUnit)),
      retainAtLeast: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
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
    Struct({
      value: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(365).annotate({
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
  Struct({
    productCodeId: Schema_String.check(schemaPattern_46),
    productCodeType: ProductCodeType,
  }).annotate({ identifier: "ProductCodeListItem" }),
);

export type ProductCodeListItem = typeof ProductCodeListItem.Type;

export const ImageScanState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ImageScanStatus)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ImageScanState" }),
);

export type ImageScanState = typeof ImageScanState.Type;

export const WorkflowState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(WorkflowStatus)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "WorkflowState" }),
);

export type WorkflowState = typeof WorkflowState.Type;

export const AccountAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "AccountAggregation" }),
);

export type AccountAggregation = typeof AccountAggregation.Type;

export const ImageAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageBuildVersionArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "ImageAggregation" }),
);

export type ImageAggregation = typeof ImageAggregation.Type;

export const ImagePipelineAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imagePipelineArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "ImagePipelineAggregation" }),
);

export type ImagePipelineAggregation = typeof ImagePipelineAggregation.Type;

export const VulnerabilityIdAggregation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    vulnerabilityId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    severityCounts: optionalKey(optionalRestJsonMember(SeverityCounts)),
  }).annotate({ identifier: "VulnerabilityIdAggregation" }),
);

export type VulnerabilityIdAggregation = typeof VulnerabilityIdAggregation.Type;

export const Remediation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    recommendation: optionalKey(
      optionalRestJsonMember(RemediationRecommendation),
    ),
  }).annotate({ identifier: "Remediation" }),
);

export type Remediation = typeof Remediation.Type;

export const PackageVulnerabilityDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vulnerabilityId: Schema_String,
      vulnerablePackages: optionalKey(
        optionalRestJsonMember(Schema_Array(VulnerablePackage)),
      ),
      source: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      cvss: optionalKey(optionalRestJsonMember(Schema_Array(CvssScore))),
      relatedVulnerabilities: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      sourceUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      vendorSeverity: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      vendorCreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      vendorUpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      referenceUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ).check(isMinLength(1)),
        ),
      ),
    }).annotate({ identifier: "PackageVulnerabilityDetails" }),
);

export type PackageVulnerabilityDetails =
  typeof PackageVulnerabilityDetails.Type;

export const LifecycleExecutionResourceState = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: optionalKey(
        optionalRestJsonMember(LifecycleExecutionResourceStatus),
      ),
      reason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }).annotate({ identifier: "LifecycleExecutionResourceState" }),
);

export type LifecycleExecutionResourceState =
  typeof LifecycleExecutionResourceState.Type;

export const LifecycleExecutionResourceAction =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(LifecycleExecutionResourceActionName),
      ),
      reason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }).annotate({ identifier: "LifecycleExecutionResourceAction" }),
  );

export type LifecycleExecutionResourceAction =
  typeof LifecycleExecutionResourceAction.Type;

export const CvssScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scoreSource: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    cvssSource: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    scoringVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    adjustments: optionalKey(
      optionalRestJsonMember(Schema_Array(CvssScoreAdjustment)),
    ),
  }).annotate({ identifier: "CvssScoreDetails" }),
);

export type CvssScoreDetails = typeof CvssScoreDetails.Type;

export const RegionFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(RegionFailureStatus)),
    imageConfigurationStep: optionalKey(
      optionalRestJsonMember(ImageConfigurationStep),
    ),
    errorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(384000)),
      ),
    ),
    targetAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
    ),
  }).annotate({ identifier: "RegionFailure" }),
);

export type RegionFailure = typeof RegionFailure.Type;

export const ListDistributionConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      distributionConfigurationSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(DistributionConfigurationSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListDistributionConfigurationsResponseContent =
  typeof ListDistributionConfigurationsResponseContent.Type;

export const ListImageRecipesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imageRecipeSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ImageRecipeSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
);

export type ListImageRecipesResponseContent =
  typeof ListImageRecipesResponseContent.Type;

export const ListContainerRecipesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      containerRecipeSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ContainerRecipeSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type ListContainerRecipesResponseContent =
  typeof ListContainerRecipesResponseContent.Type;

export const ListLifecyclePoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lifecyclePolicySummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(LifecyclePolicySummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListLifecyclePoliciesResponseContent =
  typeof ListLifecyclePoliciesResponseContent.Type;

export const ListWorkflowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      workflowVersionList: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowVersion)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
);

export type ListWorkflowsResponseContent =
  typeof ListWorkflowsResponseContent.Type;

export const ListWorkflowExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      workflowExecutions: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowExecutionMetadata)),
      ),
      imageBuildVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListWorkflowExecutionsResponseContent =
  typeof ListWorkflowExecutionsResponseContent.Type;

export const ListWorkflowStepExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      steps: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowStepMetadata)),
      ),
      workflowBuildVersionArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
      workflowExecutionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      imageBuildVersionArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(500)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListWorkflowStepExecutionsResponseContent =
  typeof ListWorkflowStepExecutionsResponseContent.Type;

export const ContainerDistributionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      containerTags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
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
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
      dateUpdated: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceTags: optionalKey(optionalRestJsonMember(ResourceTagMap)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      instanceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      instanceProfileName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_15,
          ),
        ),
      ),
      placement: optionalKey(optionalRestJsonMember(Placement)),
    }).annotate({ identifier: "InfrastructureConfigurationSummary" }),
  );

export type InfrastructureConfigurationSummary =
  typeof InfrastructureConfigurationSummary.Type;

export const CreateInfrastructureConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(schemaPattern_3),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      instanceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      instanceProfileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
      ),
      subnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      logging: optionalKey(optionalRestJsonMember(Logging)),
      keyPair: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      terminateInstanceOnFailure: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      terminateInstanceOnCompletion: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      snsTopicArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      resourceTags: optionalKey(optionalRestJsonMember(ResourceTagMap)),
      instanceMetadataOptions: optionalKey(
        optionalRestJsonMember(InstanceMetadataOptions),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      placement: optionalKey(optionalRestJsonMember(Placement)),
      parentInstance: optionalKey(
        optionalRestJsonMember(ParentInstanceConfiguration),
      ),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      dryRun: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type CreateInfrastructureConfigurationRequest =
  typeof CreateInfrastructureConfigurationRequest.Type;

export const UpdateInfrastructureConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      instanceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      instanceProfileName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_15,
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
      ),
      subnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      logging: optionalKey(optionalRestJsonMember(Logging)),
      keyPair: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      terminateInstanceOnFailure: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      terminateInstanceOnCompletion: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      snsTopicArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
      ),
      resourceTags: optionalKey(optionalRestJsonMember(ResourceTagMap)),
      instanceMetadataOptions: optionalKey(
        optionalRestJsonMember(InstanceMetadataOptions),
      ),
      placement: optionalKey(optionalRestJsonMember(Placement)),
      parentInstance: optionalKey(
        optionalRestJsonMember(ParentInstanceConfiguration),
      ),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type UpdateInfrastructureConfigurationRequest =
  typeof UpdateInfrastructureConfigurationRequest.Type;

export const InfrastructureConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      name: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      instanceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      instanceProfileName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_15,
          ),
        ),
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
      ),
      subnetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      logging: optionalKey(optionalRestJsonMember(Logging)),
      keyPair: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      terminateInstanceOnFailure: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      snsTopicArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
      dateUpdated: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceTags: optionalKey(optionalRestJsonMember(ResourceTagMap)),
      instanceMetadataOptions: optionalKey(
        optionalRestJsonMember(InstanceMetadataOptions),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      placement: optionalKey(optionalRestJsonMember(Placement)),
      terminateInstanceOnCompletion: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      parentInstance: optionalKey(
        optionalRestJsonMember(ParentInstanceConfiguration),
      ),
    }).annotate({ identifier: "InfrastructureConfiguration" }),
);

export type InfrastructureConfiguration =
  typeof InfrastructureConfiguration.Type;

export const ListImagesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    imageVersionList: optionalKey(
      optionalRestJsonMember(Schema_Array(ImageVersion)),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
      ),
    ),
  }),
);

export type ListImagesResponseContent = typeof ListImagesResponseContent.Type;

export const ComponentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    supportedOsVersions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(ComponentState)),
    type: optionalKey(optionalRestJsonMember(ComponentType)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    changeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    publisher: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    obfuscate: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "ComponentSummary" }),
);

export type ComponentSummary = typeof ComponentSummary.Type;

export const LifecycleExecution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    lifecycleExecutionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    lifecyclePolicyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    resourcesImpactedSummary: optionalKey(
      optionalRestJsonMember(LifecycleExecutionResourcesImpactedSummary),
    ),
    state: optionalKey(optionalRestJsonMember(LifecycleExecutionState)),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LifecycleExecution" }),
);

export type LifecycleExecution = typeof LifecycleExecution.Type;

export const ImageScanningConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageScanningEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ecrConfiguration: optionalKey(optionalRestJsonMember(EcrConfiguration)),
    imageScanningTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ImageScanningType).check(isMinLength(1), isMaxLength(1)),
      ),
    ),
    scanResultCondition: optionalKey(
      optionalRestJsonMember(ScanResultCondition),
    ),
  }).annotate({ identifier: "ImageScanningConfiguration" }),
);

export type ImageScanningConfiguration = typeof ImageScanningConfiguration.Type;

export const InstanceBlockDeviceMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deviceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    ebs: optionalKey(
      optionalRestJsonMember(EbsInstanceBlockDeviceSpecification),
    ),
    virtualName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    noDevice: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(0)),
      ),
    ),
  }).annotate({ identifier: "InstanceBlockDeviceMapping" }),
);

export type InstanceBlockDeviceMapping = typeof InstanceBlockDeviceMapping.Type;

export const LifecyclePolicyDetailExclusionRulesAmis =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      isPublic: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      regions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
          ),
        ),
      ),
      sharedAccounts: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_42)).check(
            isMinLength(1),
            isMaxLength(1536),
          ),
        ),
      ),
      lastLaunched: optionalKey(
        optionalRestJsonMember(
          LifecyclePolicyDetailExclusionRulesAmisLastLaunched,
        ),
      ),
      tagMap: optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "LifecyclePolicyDetailExclusionRulesAmis" }),
  );

export type LifecyclePolicyDetailExclusionRulesAmis =
  typeof LifecyclePolicyDetailExclusionRulesAmis.Type;

export const Component = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    changeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(ComponentType)),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    supportedOsVersions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(ComponentState)),
    parameters: optionalKey(
      optionalRestJsonMember(Schema_Array(ComponentParameterDetail)),
    ),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    data: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    publisher: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    obfuscate: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    productCodes: optionalKey(
      optionalRestJsonMember(Schema_Array(ProductCodeListItem)),
    ),
  }).annotate({ identifier: "Component" }),
);

export type Component = typeof Component.Type;

export const ComponentVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    supportedOsVersions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMinLength(1))).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(ComponentType)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(ComponentStatus)),
    productCodes: optionalKey(
      optionalRestJsonMember(Schema_Array(ProductCodeListItem)),
    ),
  }).annotate({ identifier: "ComponentVersion" }),
);

export type ComponentVersion = typeof ComponentVersion.Type;

export const Workflow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    changeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    state: optionalKey(optionalRestJsonMember(WorkflowState)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    data: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    parameters: optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowParameterDetail)),
    ),
  }).annotate({ identifier: "Workflow" }),
);

export type Workflow = typeof Workflow.Type;

export const WorkflowSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    changeDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(WorkflowType)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(WorkflowState)),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "WorkflowSummary" }),
);

export type WorkflowSummary = typeof WorkflowSummary.Type;

export const ImageScanFindingAggregation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      accountAggregation: optionalKey(
        optionalRestJsonMember(AccountAggregation),
      ),
      imageAggregation: optionalKey(optionalRestJsonMember(ImageAggregation)),
      imagePipelineAggregation: optionalKey(
        optionalRestJsonMember(ImagePipelineAggregation),
      ),
      vulnerabilityIdAggregation: optionalKey(
        optionalRestJsonMember(VulnerabilityIdAggregation),
      ),
    }).annotate({ identifier: "ImageScanFindingAggregation" }),
);

export type ImageScanFindingAggregation =
  typeof ImageScanFindingAggregation.Type;

export const LifecycleExecutionSnapshotResource =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      snapshotId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      state: optionalKey(
        optionalRestJsonMember(LifecycleExecutionResourceState),
      ),
    }).annotate({ identifier: "LifecycleExecutionSnapshotResource" }),
  );

export type LifecycleExecutionSnapshotResource =
  typeof LifecycleExecutionSnapshotResource.Type;

export const InspectorScoreDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adjustedCvss: optionalKey(optionalRestJsonMember(CvssScoreDetails)),
  }).annotate({ identifier: "InspectorScoreDetails" }),
);

export type InspectorScoreDetails = typeof InspectorScoreDetails.Type;

export const DistributionFailureContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(384000)),
      ),
    ),
    regionFailures: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RegionFailure).check(isMinLength(1), isMaxLength(256)),
      ),
    ),
  }).annotate({ identifier: "DistributionFailureContext" }),
);

export type DistributionFailureContext = typeof DistributionFailureContext.Type;

export const Distribution = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    amiDistributionConfiguration: optionalKey(
      optionalRestJsonMember(AmiDistributionConfiguration),
    ),
    containerDistributionConfiguration: optionalKey(
      optionalRestJsonMember(ContainerDistributionConfiguration),
    ),
    licenseConfigurationArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_32)).check(
          isMinLength(1),
          isMaxLength(50),
        ),
      ),
    ),
    launchTemplateConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LaunchTemplateConfiguration).check(
          isMinLength(1),
          isMaxLength(100),
        ),
      ),
    ),
    s3ExportConfiguration: optionalKey(
      optionalRestJsonMember(S3ExportConfiguration),
    ),
    fastLaunchConfigurations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(FastLaunchConfiguration).check(
          isMinLength(1),
          isMaxLength(1000),
        ),
      ),
    ),
    ssmParameterConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(SsmParameterConfiguration)),
    ),
  }).annotate({ identifier: "Distribution" }),
);

export type Distribution = typeof Distribution.Type;

export const ListInfrastructureConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      infrastructureConfigurationSummaryList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(InfrastructureConfigurationSummary),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListInfrastructureConfigurationsResponseContent =
  typeof ListInfrastructureConfigurationsResponseContent.Type;

export const GetInfrastructureConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      infrastructureConfiguration: optionalKey(
        optionalRestJsonMember(InfrastructureConfiguration),
      ),
    }),
  );

export type GetInfrastructureConfigurationResponseContent =
  typeof GetInfrastructureConfigurationResponseContent.Type;

export const ListComponentBuildVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      componentSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ComponentSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListComponentBuildVersionsResponseContent =
  typeof ListComponentBuildVersionsResponseContent.Type;

export const GetLifecycleExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lifecycleExecution: optionalKey(
        optionalRestJsonMember(LifecycleExecution),
      ),
    }),
  );

export type GetLifecycleExecutionResponseContent =
  typeof GetLifecycleExecutionResponseContent.Type;

export const ListLifecycleExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lifecycleExecutions: optionalKey(
        optionalRestJsonMember(Schema_Array(LifecycleExecution)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListLifecycleExecutionsResponseContent =
  typeof ListLifecycleExecutionsResponseContent.Type;

export const CreateImageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageRecipeArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    containerRecipeArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    distributionConfigurationArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    imageTestsConfiguration: optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    enhancedImageMetadataEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    imageScanningConfiguration: optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    workflows: optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
  }),
);

export type CreateImageRequest = typeof CreateImageRequest.Type;

export const CreateImagePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    imageRecipeArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    containerRecipeArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    distributionConfigurationArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    imageTestsConfiguration: optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    enhancedImageMetadataEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    schedule: optionalKey(optionalRestJsonMember(Schedule)),
    status: optionalKey(optionalRestJsonMember(PipelineStatus)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    imageTags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    imageScanningConfiguration: optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    workflows: optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(PipelineLoggingConfiguration),
    ),
    dryRun: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateImagePipelineRequest = typeof CreateImagePipelineRequest.Type;

export const UpdateImagePipelineRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imagePipelineArn: Schema_String.check(schemaPattern_13),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    imageRecipeArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    containerRecipeArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    infrastructureConfigurationArn: Schema_String.check(schemaPattern_11),
    distributionConfigurationArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    imageTestsConfiguration: optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    enhancedImageMetadataEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    schedule: optionalKey(optionalRestJsonMember(Schedule)),
    status: optionalKey(optionalRestJsonMember(PipelineStatus)),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    imageScanningConfiguration: optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    workflows: optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(PipelineLoggingConfiguration),
    ),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    imageTags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type UpdateImagePipelineRequest = typeof UpdateImagePipelineRequest.Type;

export const ImagePipeline = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    enhancedImageMetadataEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    imageRecipeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    containerRecipeArn: optionalKey(optionalRestJsonMember(Schema_String)),
    infrastructureConfigurationArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    distributionConfigurationArn: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    imageTestsConfiguration: optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    schedule: optionalKey(optionalRestJsonMember(Schedule)),
    status: optionalKey(optionalRestJsonMember(PipelineStatus)),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    dateUpdated: optionalKey(optionalRestJsonMember(Schema_String)),
    dateLastRun: optionalKey(optionalRestJsonMember(Schema_String)),
    lastRunStatus: optionalKey(optionalRestJsonMember(ImageStatus)),
    dateNextRun: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    imageScanningConfiguration: optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    imageTags: optionalKey(optionalRestJsonMember(TagMap)),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    workflows: optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(PipelineLoggingConfiguration),
    ),
    consecutiveFailures: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ImagePipeline" }),
);

export type ImagePipeline = typeof ImagePipeline.Type;

export const CreateImageRecipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(schemaPattern_3),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    semanticVersion: Schema_String.check(schemaPattern_7),
    components: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComponentConfiguration).check(isMinLength(1)),
      ),
    ),
    parentImage: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    blockDeviceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceBlockDeviceMapping)),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    workingDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    additionalInstanceConfiguration: optionalKey(
      optionalRestJsonMember(AdditionalInstanceConfiguration),
    ),
    amiTags: optionalKey(optionalRestJsonMember(TagMap)),
    amiWatermarks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_14,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    dryRun: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateImageRecipeRequest = typeof CreateImageRecipeRequest.Type;

export const InstanceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    image: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    blockDeviceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceBlockDeviceMapping)),
    ),
  }).annotate({ identifier: "InstanceConfiguration" }),
);

export type InstanceConfiguration = typeof InstanceConfiguration.Type;

export const ImageRecipe = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    type: optionalKey(optionalRestJsonMember(ImageType)),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    components: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComponentConfiguration).check(isMinLength(1)),
      ),
    ),
    parentImage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    blockDeviceMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(InstanceBlockDeviceMapping)),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    workingDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    additionalInstanceConfiguration: optionalKey(
      optionalRestJsonMember(AdditionalInstanceConfiguration),
    ),
    amiTags: optionalKey(optionalRestJsonMember(TagMap)),
    amiWatermarks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_14,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "ImageRecipe" }),
);

export type ImageRecipe = typeof ImageRecipe.Type;

export const ResourceStateUpdateExclusionRules =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      amis: optionalKey(
        optionalRestJsonMember(LifecyclePolicyDetailExclusionRulesAmis),
      ),
    }).annotate({ identifier: "ResourceStateUpdateExclusionRules" }),
  );

export type ResourceStateUpdateExclusionRules =
  typeof ResourceStateUpdateExclusionRules.Type;

export const LifecyclePolicyDetailExclusionRules =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tagMap: optionalKey(optionalRestJsonMember(TagMap)),
      amis: optionalKey(
        optionalRestJsonMember(LifecyclePolicyDetailExclusionRulesAmis),
      ),
    }).annotate({ identifier: "LifecyclePolicyDetailExclusionRules" }),
  );

export type LifecyclePolicyDetailExclusionRules =
  typeof LifecyclePolicyDetailExclusionRules.Type;

export const GetComponentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      component: optionalKey(optionalRestJsonMember(Component)),
      latestVersionReferences: optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
);

export type GetComponentResponseContent =
  typeof GetComponentResponseContent.Type;

export const ListComponentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      componentVersionList: optionalKey(
        optionalRestJsonMember(Schema_Array(ComponentVersion)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
);

export type ListComponentsResponseContent =
  typeof ListComponentsResponseContent.Type;

export const GetWorkflowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    workflow: optionalKey(optionalRestJsonMember(Workflow)),
    latestVersionReferences: optionalKey(
      optionalRestJsonMember(LatestVersionReferences),
    ),
  }),
);

export type GetWorkflowResponseContent = typeof GetWorkflowResponseContent.Type;

export const ListWorkflowBuildVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      workflowSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(WorkflowSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListWorkflowBuildVersionsResponseContent =
  typeof ListWorkflowBuildVersionsResponseContent.Type;

export const ListImageScanFindingAggregationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      aggregationType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      responses: optionalKey(
        optionalRestJsonMember(Schema_Array(ImageScanFindingAggregation)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListImageScanFindingAggregationsResponseContent =
  typeof ListImageScanFindingAggregationsResponseContent.Type;

export const LifecycleExecutionResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    resourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(LifecycleExecutionResourceState)),
    action: optionalKey(
      optionalRestJsonMember(LifecycleExecutionResourceAction),
    ),
    region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    snapshots: optionalKey(
      optionalRestJsonMember(Schema_Array(LifecycleExecutionSnapshotResource)),
    ),
    imageUris: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LifecycleExecutionResource" }),
);

export type LifecycleExecutionResource = typeof LifecycleExecutionResource.Type;

export const ImageScanFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    imageBuildVersionArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    imagePipelineArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
    ),
    type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    remediation: optionalKey(optionalRestJsonMember(Remediation)),
    severity: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    firstObservedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    inspectorScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    inspectorScoreDetails: optionalKey(
      optionalRestJsonMember(InspectorScoreDetails),
    ),
    packageVulnerabilityDetails: optionalKey(
      optionalRestJsonMember(PackageVulnerabilityDetails),
    ),
    fixAvailable: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ImageScanFinding" }),
);

export type ImageScanFinding = typeof ImageScanFinding.Type;

export const ImageFailureContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageStatus: optionalKey(optionalRestJsonMember(ImageStatus)),
    workflowExecutionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
    workflowArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
    stepExecutionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    failedStep: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
    componentFailure: optionalKey(
      optionalRestJsonMember(ComponentFailureContext),
    ),
    distributionFailure: optionalKey(
      optionalRestJsonMember(DistributionFailureContext),
    ),
  }).annotate({ identifier: "ImageFailureContext" }),
);

export type ImageFailureContext = typeof ImageFailureContext.Type;

export const CreateDistributionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(schemaPattern_3),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      distributions: Schema_Array(Distribution),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      dryRun: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type CreateDistributionConfigurationRequest =
  typeof CreateDistributionConfigurationRequest.Type;

export const UpdateDistributionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      distributionConfigurationArn: Schema_String.check(schemaPattern_9),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      distributions: Schema_Array(Distribution),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
  );

export type UpdateDistributionConfigurationRequest =
  typeof UpdateDistributionConfigurationRequest.Type;

export const DistributionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    distributions: optionalKey(
      optionalRestJsonMember(Schema_Array(Distribution)),
    ),
    timeoutMinutes: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(30).annotate({
        expected: "a value greater than or equal to 30",
      }),
      isLessThanOrEqualTo(720).annotate({
        expected: "a value less than or equal to 720",
      }),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    dateUpdated: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "DistributionConfiguration" }),
);

export type DistributionConfiguration = typeof DistributionConfiguration.Type;

export const GetImagePipelineResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imagePipeline: optionalKey(optionalRestJsonMember(ImagePipeline)),
    }),
);

export type GetImagePipelineResponseContent =
  typeof GetImagePipelineResponseContent.Type;

export const ListImagePipelinesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imagePipelineList: optionalKey(
        optionalRestJsonMember(Schema_Array(ImagePipeline)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListImagePipelinesResponseContent =
  typeof ListImagePipelinesResponseContent.Type;

export const CreateContainerRecipeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      containerType: ContainerType,
      name: Schema_String.check(schemaPattern_3),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      semanticVersion: Schema_String.check(schemaPattern_7),
      components: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ComponentConfiguration).check(isMinLength(1)),
        ),
      ),
      instanceConfiguration: optionalKey(
        optionalRestJsonMember(InstanceConfiguration),
      ),
      dockerfileTemplateData: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(16000),
            schemaPattern_5,
          ),
        ),
      ),
      dockerfileTemplateUri: optionalKey(optionalRestJsonMember(Schema_String)),
      platformOverride: optionalKey(optionalRestJsonMember(Platform)),
      imageOsVersionOverride: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      parentImage: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      workingDirectory: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      targetRepository: TargetContainerRepository,
      kmsKeyId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      dryRun: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type CreateContainerRecipeRequest =
  typeof CreateContainerRecipeRequest.Type;

export const ContainerRecipe = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    containerType: optionalKey(optionalRestJsonMember(ContainerType)),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    components: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ComponentConfiguration).check(isMinLength(1)),
      ),
    ),
    instanceConfiguration: optionalKey(
      optionalRestJsonMember(InstanceConfiguration),
    ),
    dockerfileTemplateData: optionalKey(optionalRestJsonMember(Schema_String)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    encrypted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    parentImage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    workingDirectory: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    targetRepository: optionalKey(
      optionalRestJsonMember(TargetContainerRepository),
    ),
  }).annotate({ identifier: "ContainerRecipe" }),
);

export type ContainerRecipe = typeof ContainerRecipe.Type;

export const GetImageRecipeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imageRecipe: optionalKey(optionalRestJsonMember(ImageRecipe)),
      latestVersionReferences: optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
);

export type GetImageRecipeResponseContent =
  typeof GetImageRecipeResponseContent.Type;

export const StartResourceStateUpdateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceArn: Schema_String.check(schemaPattern),
      state: ResourceState,
      executionRole: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      includeResources: optionalKey(
        optionalRestJsonMember(ResourceStateUpdateIncludeResources),
      ),
      exclusionRules: optionalKey(
        optionalRestJsonMember(ResourceStateUpdateExclusionRules),
      ),
      updateAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
);

export type StartResourceStateUpdateRequest =
  typeof StartResourceStateUpdateRequest.Type;

export const LifecyclePolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    action: LifecyclePolicyDetailAction,
    filter: LifecyclePolicyDetailFilter,
    exclusionRules: optionalKey(
      optionalRestJsonMember(LifecyclePolicyDetailExclusionRules),
    ),
  }).annotate({ identifier: "LifecyclePolicyDetail" }),
);

export type LifecyclePolicyDetail = typeof LifecyclePolicyDetail.Type;

export const ListLifecycleExecutionResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lifecycleExecutionId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
      lifecycleExecutionState: optionalKey(
        optionalRestJsonMember(LifecycleExecutionState),
      ),
      resources: optionalKey(
        optionalRestJsonMember(Schema_Array(LifecycleExecutionResource)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListLifecycleExecutionResourcesResponseContent =
  typeof ListLifecycleExecutionResourcesResponseContent.Type;

export const ListImageScanFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      findings: optionalKey(
        optionalRestJsonMember(Schema_Array(ImageScanFinding)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
        ),
      ),
    }),
  );

export type ListImageScanFindingsResponseContent =
  typeof ListImageScanFindingsResponseContent.Type;

export const ImageState = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ImageStatus)),
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    failureContext: optionalKey(optionalRestJsonMember(ImageFailureContext)),
  }).annotate({ identifier: "ImageState" }),
);

export type ImageState = typeof ImageState.Type;

export const GetDistributionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      distributionConfiguration: optionalKey(
        optionalRestJsonMember(DistributionConfiguration),
      ),
    }),
  );

export type GetDistributionConfigurationResponseContent =
  typeof GetDistributionConfigurationResponseContent.Type;

export const GetContainerRecipeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      containerRecipe: optionalKey(optionalRestJsonMember(ContainerRecipe)),
      latestVersionReferences: optionalKey(
        optionalRestJsonMember(LatestVersionReferences),
      ),
    }),
  );

export type GetContainerRecipeResponseContent =
  typeof GetContainerRecipeResponseContent.Type;

export const CreateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(schemaPattern_3),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(LifecyclePolicyStatus)),
      executionRole: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      resourceType: LifecyclePolicyResourceType,
      policyDetails: Schema_Array(LifecyclePolicyDetail).check(
        isMinLength(1),
        isMaxLength(3),
      ),
      resourceSelection: LifecyclePolicyResourceSelection,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      dryRun: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type CreateLifecyclePolicyRequest =
  typeof CreateLifecyclePolicyRequest.Type;

export const UpdateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      lifecyclePolicyArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1024),
        schemaPattern_17,
      ),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(LifecyclePolicyStatus)),
      executionRole: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      resourceType: LifecyclePolicyResourceType,
      policyDetails: Schema_Array(LifecyclePolicyDetail).check(
        isMinLength(1),
        isMaxLength(3),
      ),
      resourceSelection: LifecyclePolicyResourceSelection,
      clientToken: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    }),
);

export type UpdateLifecyclePolicyRequest =
  typeof UpdateLifecyclePolicyRequest.Type;

export const LifecyclePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(LifecyclePolicyStatus)),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    resourceType: optionalKey(
      optionalRestJsonMember(LifecyclePolicyResourceType),
    ),
    policyDetails: optionalKey(
      optionalRestJsonMember(
        Schema_Array(LifecyclePolicyDetail).check(
          isMinLength(1),
          isMaxLength(3),
        ),
      ),
    ),
    resourceSelection: optionalKey(
      optionalRestJsonMember(LifecyclePolicyResourceSelection),
    ),
    dateCreated: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dateUpdated: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dateLastRun: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "LifecyclePolicy" }),
);

export type LifecyclePolicy = typeof LifecyclePolicy.Type;

export const Ami = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    image: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    state: optionalKey(optionalRestJsonMember(ImageState)),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "Ami" }),
);

export type Ami = typeof Ami.Type;

export const GetLifecyclePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      lifecyclePolicy: optionalKey(optionalRestJsonMember(LifecyclePolicy)),
    }),
  );

export type GetLifecyclePolicyResponseContent =
  typeof GetLifecyclePolicyResponseContent.Type;

export const OutputResources = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amis: optionalKey(optionalRestJsonMember(Schema_Array(Ami))),
    containers: optionalKey(optionalRestJsonMember(Schema_Array(Container))),
  }).annotate({ identifier: "OutputResources" }),
);

export type OutputResources = typeof OutputResources.Type;

export const Image = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    type: optionalKey(optionalRestJsonMember(ImageType)),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(64),
          schemaPattern_37,
        ),
      ),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    enhancedImageMetadataEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    osVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    state: optionalKey(optionalRestJsonMember(ImageState)),
    imageRecipe: optionalKey(optionalRestJsonMember(ImageRecipe)),
    containerRecipe: optionalKey(optionalRestJsonMember(ContainerRecipe)),
    sourcePipelineName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    sourcePipelineArn: optionalKey(optionalRestJsonMember(Schema_String)),
    infrastructureConfiguration: optionalKey(
      optionalRestJsonMember(InfrastructureConfiguration),
    ),
    distributionConfiguration: optionalKey(
      optionalRestJsonMember(DistributionConfiguration),
    ),
    imageTestsConfiguration: optionalKey(
      optionalRestJsonMember(ImageTestsConfiguration),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    outputResources: optionalKey(optionalRestJsonMember(OutputResources)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    buildType: optionalKey(optionalRestJsonMember(BuildType)),
    imageSource: optionalKey(optionalRestJsonMember(ImageSource)),
    scanState: optionalKey(optionalRestJsonMember(ImageScanState)),
    imageScanningConfiguration: optionalKey(
      optionalRestJsonMember(ImageScanningConfiguration),
    ),
    deprecationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lifecycleExecutionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    executionRole: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    workflows: optionalKey(
      optionalRestJsonMember(Schema_Array(WorkflowConfiguration)),
    ),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
  }).annotate({ identifier: "Image" }),
);

export type Image = typeof Image.Type;

export const ImageSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    name: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    type: optionalKey(optionalRestJsonMember(ImageType)),
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(64),
          schemaPattern_37,
        ),
      ),
    ),
    platform: optionalKey(optionalRestJsonMember(Platform)),
    osVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    state: optionalKey(optionalRestJsonMember(ImageState)),
    owner: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    dateCreated: optionalKey(optionalRestJsonMember(Schema_String)),
    outputResources: optionalKey(optionalRestJsonMember(OutputResources)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    buildType: optionalKey(optionalRestJsonMember(BuildType)),
    imageSource: optionalKey(optionalRestJsonMember(ImageSource)),
    deprecationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lifecycleExecutionId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(ImageLoggingConfiguration),
    ),
  }).annotate({ identifier: "ImageSummary" }),
);

export type ImageSummary = typeof ImageSummary.Type;

export const GetImageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    image: optionalKey(optionalRestJsonMember(Image)),
    latestVersionReferences: optionalKey(
      optionalRestJsonMember(LatestVersionReferences),
    ),
  }),
);

export type GetImageResponseContent = typeof GetImageResponseContent.Type;

export const ListImageBuildVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      requestId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
        ),
      ),
      imageSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ImageSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(65535)),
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
