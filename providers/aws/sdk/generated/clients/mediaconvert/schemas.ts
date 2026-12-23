// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Never,
  optionalKey,
  Array as Schema_Array,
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
      "^arn:aws:elemental-inference:.*:feed\\/[a-z0-9]{19}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((s3:\\/\\/(.*?)\\.(bmp|BMP|png|PNG))|(https?:\\/\\/(.*?)\\.(bmp|BMP|png|PNG)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((s3:\\/\\/(.*?)\\.(cube|CUBE))|(https?:\\/\\/(.*?)\\.(cube|CUBE)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((s3:\\/\\/(.*?)\\.(xml|XML))|(https?:\\/\\/(.*?)\\.(xml|XML)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/([^\\/]+\\/+)+((([^\\/]*)))|^https?:\\/\\/[^\\/].*[^&]$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/.*\\/(ASSETMAP.xml)?$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((([0-1]\\d)|(2[0-3]))(:[0-5]\\d){2}([:;][0-5]\\d))$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\/_+=.@-]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:secretsmanager:[\\w-]+:\\d{12}:secret:)?[a-zA-Z0-9_\\/_+=.@-]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^https:\\/\\/.*.(kantarmedia|55-prod).*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^s3:\\/\\/.*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((s3:\\/\\/(.*)(\\.mov|[0-9]+\\.png))|(https?:\\/\\/(.*)(\\.mov|[0-9]+\\.png)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(^0x[A-Fa-f0-9]{0,8}$|^[1-9][0-9]{0,8}$)$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([01][0-9]|2[0-4]):[0-5][0-9]:[0-5][0-9][:;][0-9]{2}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([0-9]{4})-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z]{2,3}(-[A-Za-z0-9-]+)?$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\s]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z]{2,3}(-[A-Za-z-]+)?$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\s*<(.|\\n)*ManifestConfirmConditionNotification(.|\\n)*>\\s*$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\s*<(.|\\n)*SignalProcessingNotification(.|\\n)*>\\s*$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+\\/]+={0,2}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9+\\/]{22}==$|^[A-Za-z0-9+\\/]{16}$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([01][0-9]|2[0-4]):[0-5][0-9]:[0-5][0-9][:;][0-9]{2}(@[0-9]+(\\.[0-9]+)?(:[0-9]+)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:events:[a-z0-9-]+:[0-9]{12}:connection\\/[a-zA-Z0-9-]+\\/[a-f0-9-]{36}$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\[|\\()?(-?(0|[1-9][0-9]*):(0|[1-9][0-9]{0,8}))?(_(-?(0|[1-9][0-9]*):(0|[1-9][0-9]{0,8}))?)?(\\]|\\))?$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((s3:\\/\\/(.*?)\\.(bmp|BMP|png|PNG|tga|TGA))|(https?:\\/\\/(.*?)\\.(bmp|BMP|png|PNG|tga|TGA)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(-us-gov|-cn)?:kms:[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}:\\d{12}:key\\/)?[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|mrk-[a-fA-F0-9]{32}$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z]{3}$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((s3:\\/\\/(.*?)\\.(ttf))|(https?:\\/\\/(.*?)\\.(ttf)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-fA-F]{6}([0-9a-fA-F]{2})?$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-8][0-9a-fA-F][0-9a-eA-E]$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-fA-F]{32}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((s3:\\/\\/(.*?)\\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT))|(https?:\\/\\/(.*?)\\.(scc|SCC|ttml|TTML|dfxp|DFXP|stl|STL|srt|SRT|xml|XML|smi|SMI|vtt|VTT|webvtt|WEBVTT)(\\?([^&=]+=[^&]+&)*[^&=]+=[^&]+)?))$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:aws(-us-gov)?:acm:.*$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^https:\\/\\/[^:@\\/]*(:\\d*)?(\\/.*)?$", "u"),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(identity|[A-Za-z]{2,6}(\\.[A-Za-z0-9-]{1,63})+)$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\d+(\\/\\d+)*)$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]{32}$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-us-gov|-cn)?:kms:[a-z-]{2,6}-(east|west|central|((north|south)(east|west)?))-[1-9]{1,2}:\\d{12}:key\\/([a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}|mrk-[a-fA-F0-9]{32})$",
      "u",
    ),
  ),
);

export const AssociateCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: Schema_String,
    }),
);

export type AssociateCertificateRequest =
  typeof AssociateCertificateRequest.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = BadRequestException;

export type ConflictException = typeof ConflictException.Type;

export const ForbiddenException = BadRequestException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = BadRequestException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const NotFoundException = BadRequestException;

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceQuotaExceededException = BadRequestException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const TooManyRequestsException = BadRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const CancelJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String,
  }),
);

export type CancelJobRequest = typeof CancelJobRequest.Type;

export const CreateResourceShareRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobId: Schema_String,
    supportCaseId: Schema_String,
  }),
);

export type CreateResourceShareRequest = typeof CreateResourceShareRequest.Type;

export const DeleteJobTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
  }),
);

export type DeleteJobTemplateRequest = typeof DeleteJobTemplateRequest.Type;

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const DeletePresetRequest = DeleteJobTemplateRequest;

export type DeletePresetRequest = typeof DeletePresetRequest.Type;

export const DeleteQueueRequest = DeleteJobTemplateRequest;

export type DeleteQueueRequest = typeof DeleteQueueRequest.Type;

export const DisassociateCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String,
    }),
);

export type DisassociateCertificateRequest =
  typeof DisassociateCertificateRequest.Type;

export const GetJobRequest = CancelJobRequest;

export type GetJobRequest = typeof GetJobRequest.Type;

export const GetJobTemplateRequest = DeleteJobTemplateRequest;

export type GetJobTemplateRequest = typeof GetJobTemplateRequest.Type;

export const GetJobsQueryResultsRequest = CancelJobRequest;

export type GetJobsQueryResultsRequest = typeof GetJobsQueryResultsRequest.Type;

export const GetPolicyRequest = DeletePolicyRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetPresetRequest = DeleteJobTemplateRequest;

export type GetPresetRequest = typeof GetPresetRequest.Type;

export const GetQueueRequest = DeleteJobTemplateRequest;

export type GetQueueRequest = typeof GetQueueRequest.Type;

export const ListTagsForResourceRequest = DisassociateCertificateRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListVersionsRequest = typeof ListVersionsRequest.Type;

export const UnprocessableEntityException = BadRequestException;

export type UnprocessableEntityException =
  typeof UnprocessableEntityException.Type;

export const StartJobsQueryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StartJobsQueryResponseContent =
  typeof StartJobsQueryResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    tagKeys: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const BillingTagsSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BillingTagsSource" }),
);

export type BillingTagsSource = typeof BillingTagsSource.Type;

export const HopDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-50).annotate({
            expected: "a value greater than or equal to -50",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    queue: optionalKey(optionalRestJsonMember(Schema_String)),
    waitMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "HopDestination" }),
);

export type HopDestination = typeof HopDestination.Type;

export const SimulateReservedQueue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SimulateReservedQueue" }),
);

export type SimulateReservedQueue = typeof SimulateReservedQueue.Type;

export const StatusUpdateInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatusUpdateInterval" }),
);

export type StatusUpdateInterval = typeof StatusUpdateInterval.Type;

export const __mapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "__mapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOf__string = typeof __mapOf__string.Type;

export const PricingPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingPlan" }),
);

export type PricingPlan = typeof PricingPlan.Type;

export const QueueStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueueStatus" }),
);

export type QueueStatus = typeof QueueStatus.Type;

export const DescribeEndpointsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DescribeEndpointsMode" }),
);

export type DescribeEndpointsMode = typeof DescribeEndpointsMode.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    url: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const JobsQueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobsQueryStatus" }),
);

export type JobsQueryStatus = typeof JobsQueryStatus.Type;

export const JobTemplateListBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobTemplateListBy" }),
);

export type JobTemplateListBy = typeof JobTemplateListBy.Type;

export const Order = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Order" }),
);

export type Order = typeof Order.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const PresetListBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PresetListBy" }),
);

export type PresetListBy = typeof PresetListBy.Type;

export const QueueListBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueueListBy" }),
);

export type QueueListBy = typeof QueueListBy.Type;

export const JobEngineVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    expirationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "JobEngineVersion" }),
);

export type JobEngineVersion = typeof JobEngineVersion.Type;

export const ProbeInputFile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ProbeInputFile" }),
);

export type ProbeInputFile = typeof ProbeInputFile.Type;

export const AccelerationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccelerationMode" }),
);

export type AccelerationMode = typeof AccelerationMode.Type;

export const ElementalInferenceFeedConfigurationSource =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      feedArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }).annotate({ identifier: "ElementalInferenceFeedConfigurationSource" }),
  );

export type ElementalInferenceFeedConfigurationSource =
  typeof ElementalInferenceFeedConfigurationSource.Type;

export const AvailBlanking = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availBlankingImage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(14), schemaPattern_2),
      ),
    ),
  }).annotate({ identifier: "AvailBlanking" }),
);

export type AvailBlanking = typeof AvailBlanking.Type;

export const KantarWatermarkSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
      ),
    ),
    contentReference: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_8,
        ),
      ),
    ),
    credentialsSecretName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    fileOffset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    kantarLicenseId: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    kantarServerUrl: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    logDestination: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    metadata3: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    metadata4: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    metadata5: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    metadata6: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    metadata7: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    metadata8: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
  }).annotate({ identifier: "KantarWatermarkSettings" }),
);

export type KantarWatermarkSettings = typeof KantarWatermarkSettings.Type;

export const NielsenConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    breakoutCode: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(0).annotate({
            expected: "a value less than or equal to 0",
          }),
        ),
      ),
    ),
    distributorId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "NielsenConfiguration" }),
);

export type NielsenConfiguration = typeof NielsenConfiguration.Type;

export const AccelerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccelerationStatus" }),
);

export type AccelerationStatus = typeof AccelerationStatus.Type;

export const JobPhase = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobPhase" }),
);

export type JobPhase = typeof JobPhase.Type;

export const JobMessages = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    info: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    warning: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "JobMessages" }),
);

export type JobMessages = typeof JobMessages.Type;

export const QueueTransition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destinationQueue: optionalKey(optionalRestJsonMember(Schema_String)),
    sourceQueue: optionalKey(optionalRestJsonMember(Schema_String)),
    timestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "QueueTransition" }),
);

export type QueueTransition = typeof QueueTransition.Type;

export const ShareStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShareStatus" }),
);

export type ShareStatus = typeof ShareStatus.Type;

export const Timing = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    finishTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    submitTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Timing" }),
);

export type Timing = typeof Timing.Type;

export const WarningGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: Schema_Number.check(Schema_isFinite()),
    count: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "WarningGroup" }),
);

export type WarningGroup = typeof WarningGroup.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const Commitment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Commitment" }),
);

export type Commitment = typeof Commitment.Type;

export const RenewalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RenewalType" }),
);

export type RenewalType = typeof RenewalType.Type;

export const ServiceOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    overrideValue: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceOverride" }),
);

export type ServiceOverride = typeof ServiceOverride.Type;

export const InputPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputPolicy" }),
);

export type InputPolicy = typeof InputPolicy.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eTag: optionalKey(optionalRestJsonMember(Schema_String)),
    fileSize: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    lastModified: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    mimeType: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Metadata" }),
);

export type Metadata = typeof Metadata.Type;

export const TrackMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioTrackIndexes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    dataTrackIndexes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
    videoTrackIndexes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_Number.check(Schema_isFinite())),
      ),
    ),
  }).annotate({ identifier: "TrackMapping" }),
);

export type TrackMapping = typeof TrackMapping.Type;

export const JobsQueryFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobsQueryFilterKey" }),
);

export type JobsQueryFilterKey = typeof JobsQueryFilterKey.Type;

export const ColorSpace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColorSpace" }),
);

export type ColorSpace = typeof ColorSpace.Type;

export const EsamManifestConfirmConditionNotification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      mccXml: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_20)),
      ),
    }).annotate({ identifier: "EsamManifestConfirmConditionNotification" }),
  );

export type EsamManifestConfirmConditionNotification =
  typeof EsamManifestConfirmConditionNotification.Type;

export const EsamSignalProcessingNotification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sccXml: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
    }).annotate({ identifier: "EsamSignalProcessingNotification" }),
  );

export type EsamSignalProcessingNotification =
  typeof EsamSignalProcessingNotification.Type;

export const CopyProtectionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CopyProtectionAction" }),
);

export type CopyProtectionAction = typeof CopyProtectionAction.Type;

export const VchipAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VchipAction" }),
);

export type VchipAction = typeof VchipAction.Type;

export const AdvancedInputFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdvancedInputFilter" }),
);

export type AdvancedInputFilter = typeof AdvancedInputFilter.Type;

export const Rectangle = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    x: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    y: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Rectangle" }),
);

export type Rectangle = typeof Rectangle.Type;

export const InputDeblockFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDeblockFilter" }),
);

export type InputDeblockFilter = typeof InputDeblockFilter.Type;

export const InputDenoiseFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputDenoiseFilter" }),
);

export type InputDenoiseFilter = typeof InputDenoiseFilter.Type;

export const InputFilterEnable = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputFilterEnable" }),
);

export type InputFilterEnable = typeof InputFilterEnable.Type;

export const InputClipping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endTimecode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    startTimecode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "InputClipping" }),
);

export type InputClipping = typeof InputClipping.Type;

export const InputScanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputScanType" }),
);

export type InputScanType = typeof InputScanType.Type;

export const InputPsiControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputPsiControl" }),
);

export type InputPsiControl = typeof InputPsiControl.Type;

export const InputTimecodeSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputTimecodeSource" }),
);

export type InputTimecodeSource = typeof InputTimecodeSource.Type;

export const InputVideoGenerator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(32).annotate({
            expected: "a value less than or equal to 32",
          }),
        ),
      ),
    ),
    duration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(86400000).annotate({
            expected: "a value less than or equal to 86400000",
          }),
        ),
      ),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1001).annotate({
            expected: "a value less than or equal to 1001",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60000).annotate({
            expected: "a value less than or equal to 60000",
          }),
        ),
      ),
    ),
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
    imageInput: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(14), schemaPattern_28),
      ),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32000).annotate({
            expected: "a value greater than or equal to 32000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "InputVideoGenerator" }),
);

export type InputVideoGenerator = typeof InputVideoGenerator.Type;

export const MotionImageInsertionFramerate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      framerateDenominator: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(17895697).annotate({
              expected: "a value less than or equal to 17895697",
            }),
          ),
        ),
      ),
      framerateNumerator: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483640).annotate({
              expected: "a value less than or equal to 2147483640",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "MotionImageInsertionFramerate" }),
);

export type MotionImageInsertionFramerate =
  typeof MotionImageInsertionFramerate.Type;

export const MotionImageInsertionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MotionImageInsertionMode" }),
);

export type MotionImageInsertionMode = typeof MotionImageInsertionMode.Type;

export const MotionImageInsertionOffset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    imageX: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    imageY: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MotionImageInsertionOffset" }),
);

export type MotionImageInsertionOffset = typeof MotionImageInsertionOffset.Type;

export const MotionImagePlayback = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MotionImagePlayback" }),
);

export type MotionImagePlayback = typeof MotionImagePlayback.Type;

export const NielsenActiveWatermarkProcessType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "NielsenActiveWatermarkProcessType" }),
  );

export type NielsenActiveWatermarkProcessType =
  typeof NielsenActiveWatermarkProcessType.Type;

export const NielsenSourceWatermarkStatusType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "NielsenSourceWatermarkStatusType" }),
  );

export type NielsenSourceWatermarkStatusType =
  typeof NielsenSourceWatermarkStatusType.Type;

export const NielsenUniqueTicPerAudioTrackType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "NielsenUniqueTicPerAudioTrackType" }),
  );

export type NielsenUniqueTicPerAudioTrackType =
  typeof NielsenUniqueTicPerAudioTrackType.Type;

export const TimecodeSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimecodeSource" }),
);

export type TimecodeSource = typeof TimecodeSource.Type;

export const Id3Insertion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id3: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_22)),
    ),
    timecode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
  }).annotate({ identifier: "Id3Insertion" }),
);

export type Id3Insertion = typeof Id3Insertion.Type;

export const ElementalInferenceFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ElementalInferenceFeature" }),
);

export type ElementalInferenceFeature = typeof ElementalInferenceFeature.Type;

export const AudioTypeControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioTypeControl" }),
);

export type AudioTypeControl = typeof AudioTypeControl.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const AudioLanguageCodeControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioLanguageCodeControl" }),
);

export type AudioLanguageCodeControl = typeof AudioLanguageCodeControl.Type;

export const ContainerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerType" }),
);

export type ContainerType = typeof ContainerType.Type;

export const AfdSignaling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AfdSignaling" }),
);

export type AfdSignaling = typeof AfdSignaling.Type;

export const AntiAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AntiAlias" }),
);

export type AntiAlias = typeof AntiAlias.Type;

export const ChromaPositionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChromaPositionMode" }),
);

export type ChromaPositionMode = typeof ChromaPositionMode.Type;

export const ColorMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColorMetadata" }),
);

export type ColorMetadata = typeof ColorMetadata.Type;

export const DropFrameTimecode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DropFrameTimecode" }),
);

export type DropFrameTimecode = typeof DropFrameTimecode.Type;

export const RespondToAfd = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RespondToAfd" }),
);

export type RespondToAfd = typeof RespondToAfd.Type;

export const ScalingBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScalingBehavior" }),
);

export type ScalingBehavior = typeof ScalingBehavior.Type;

export const VideoTimecodeInsertion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoTimecodeInsertion" }),
);

export type VideoTimecodeInsertion = typeof VideoTimecodeInsertion.Type;

export const TimecodeTrack = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimecodeTrack" }),
);

export type TimecodeTrack = typeof TimecodeTrack.Type;

export const ReservationPlanStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReservationPlanStatus" }),
);

export type ReservationPlanStatus = typeof ReservationPlanStatus.Type;

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Format" }),
);

export type Format = typeof Format.Type;

export const AdvancedInputFilterAddTexture = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AdvancedInputFilterAddTexture" }),
);

export type AdvancedInputFilterAddTexture =
  typeof AdvancedInputFilterAddTexture.Type;

export const AdvancedInputFilterSharpen = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdvancedInputFilterSharpen" }),
);

export type AdvancedInputFilterSharpen = typeof AdvancedInputFilterSharpen.Type;

export const AudioSelectorGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioSelectorNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(isMinLength(1)))),
    ),
  }).annotate({ identifier: "AudioSelectorGroup" }),
);

export type AudioSelectorGroup = typeof AudioSelectorGroup.Type;

export const DecryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DecryptionMode" }),
);

export type DecryptionMode = typeof DecryptionMode.Type;

export const InsertableImage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    duration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    fadeIn: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    fadeOut: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    imageInserterInput: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(14), schemaPattern_28),
      ),
    ),
    imageX: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    imageY: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    layer: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    ),
    opacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "InsertableImage" }),
);

export type InsertableImage = typeof InsertableImage.Type;

export const MultiViewInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fileInput: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }).annotate({ identifier: "MultiViewInput" }),
);

export type MultiViewInput = typeof MultiViewInput.Type;

export const TamsGapHandling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TamsGapHandling" }),
);

export type TamsGapHandling = typeof TamsGapHandling.Type;

export const VideoOverlayPlayBackMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoOverlayPlayBackMode" }),
);

export type VideoOverlayPlayBackMode = typeof VideoOverlayPlayBackMode.Type;

export const AlphaBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AlphaBehavior" }),
);

export type AlphaBehavior = typeof AlphaBehavior.Type;

export const ColorSpaceUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColorSpaceUsage" }),
);

export type ColorSpaceUsage = typeof ColorSpaceUsage.Type;

export const EmbeddedTimecodeOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmbeddedTimecodeOverride" }),
);

export type EmbeddedTimecodeOverride = typeof EmbeddedTimecodeOverride.Type;

export const Hdr10Metadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bluePrimaryX: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50000).annotate({
            expected: "a value less than or equal to 50000",
          }),
        ),
      ),
    ),
    bluePrimaryY: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50000).annotate({
            expected: "a value less than or equal to 50000",
          }),
        ),
      ),
    ),
    greenPrimaryX: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50000).annotate({
            expected: "a value less than or equal to 50000",
          }),
        ),
      ),
    ),
    greenPrimaryY: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50000).annotate({
            expected: "a value less than or equal to 50000",
          }),
        ),
      ),
    ),
    maxContentLightLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    maxFrameAverageLightLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    maxLuminance: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    minLuminance: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    redPrimaryX: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50000).annotate({
            expected: "a value less than or equal to 50000",
          }),
        ),
      ),
    ),
    redPrimaryY: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50000).annotate({
            expected: "a value less than or equal to 50000",
          }),
        ),
      ),
    ),
    whitePointX: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50000).annotate({
            expected: "a value less than or equal to 50000",
          }),
        ),
      ),
    ),
    whitePointY: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(50000).annotate({
            expected: "a value less than or equal to 50000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Hdr10Metadata" }),
);

export type Hdr10Metadata = typeof Hdr10Metadata.Type;

export const PadVideo = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PadVideo" }),
);

export type PadVideo = typeof PadVideo.Type;

export const InputRotate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputRotate" }),
);

export type InputRotate = typeof InputRotate.Type;

export const InputSampleRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputSampleRange" }),
);

export type InputSampleRange = typeof InputSampleRange.Type;

export const VideoSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoSelectorType" }),
);

export type VideoSelectorType = typeof VideoSelectorType.Type;

export const FrameMetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FrameMetricType" }),
);

export type FrameMetricType = typeof FrameMetricType.Type;

export const OutputGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputGroupType" }),
);

export type OutputGroupType = typeof OutputGroupType.Type;

export const ElementalInferenceFeedManagementState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ElementalInferenceFeedManagementState",
    }),
  );

export type ElementalInferenceFeedManagementState =
  typeof ElementalInferenceFeedManagementState.Type;

export const VideoDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    heightInPx: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    widthInPx: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VideoDetail" }),
);

export type VideoDetail = typeof VideoDetail.Type;

export const AudioChannelTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioChannelTag" }),
);

export type AudioChannelTag = typeof AudioChannelTag.Type;

export const AudioNormalizationAlgorithm = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AudioNormalizationAlgorithm" }),
);

export type AudioNormalizationAlgorithm =
  typeof AudioNormalizationAlgorithm.Type;

export const AudioNormalizationAlgorithmControl =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AudioNormalizationAlgorithmControl",
    }),
  );

export type AudioNormalizationAlgorithmControl =
  typeof AudioNormalizationAlgorithmControl.Type;

export const AudioNormalizationLoudnessLogging =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AudioNormalizationLoudnessLogging" }),
  );

export type AudioNormalizationLoudnessLogging =
  typeof AudioNormalizationLoudnessLogging.Type;

export const AudioNormalizationPeakCalculation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AudioNormalizationPeakCalculation" }),
  );

export type AudioNormalizationPeakCalculation =
  typeof AudioNormalizationPeakCalculation.Type;

export const SlowPalPitchCorrection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlowPalPitchCorrection" }),
);

export type SlowPalPitchCorrection = typeof SlowPalPitchCorrection.Type;

export const AiffSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitDepth: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(16).annotate({
            expected: "a value greater than or equal to 16",
          }),
          isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
    ),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(64).annotate({
            expected: "a value less than or equal to 64",
          }),
        ),
      ),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(8000).annotate({
            expected: "a value greater than or equal to 8000",
          }),
          isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AiffSettings" }),
);

export type AiffSettings = typeof AiffSettings.Type;

export const AudioCodec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioCodec" }),
);

export type AudioCodec = typeof AudioCodec.Type;

export const DtscSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(768000).annotate({
            expected: "a value greater than or equal to 768000",
          }),
          isLessThanOrEqualTo(768000).annotate({
            expected: "a value less than or equal to 768000",
          }),
        ),
      ),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(48000).annotate({
            expected: "a value greater than or equal to 48000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DtscSettings" }),
);

export type DtscSettings = typeof DtscSettings.Type;

export const FlacSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitDepth: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(16).annotate({
            expected: "a value greater than or equal to 16",
          }),
          isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
    ),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(8).annotate({
            expected: "a value less than or equal to 8",
          }),
        ),
      ),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(22050).annotate({
            expected: "a value greater than or equal to 22050",
          }),
          isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FlacSettings" }),
);

export type FlacSettings = typeof FlacSettings.Type;

export const OpusSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32000).annotate({
            expected: "a value greater than or equal to 32000",
          }),
          isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
    ),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(16000).annotate({
            expected: "a value greater than or equal to 16000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "OpusSettings" }),
);

export type OpusSettings = typeof OpusSettings.Type;

export const VorbisSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(22050).annotate({
            expected: "a value greater than or equal to 22050",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
    vbrQuality: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "VorbisSettings" }),
);

export type VorbisSettings = typeof VorbisSettings.Type;

export const CaptionDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaptionDestinationType" }),
);

export type CaptionDestinationType = typeof CaptionDestinationType.Type;

export const EmbeddedDestinationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      destination608ChannelNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(4).annotate({
              expected: "a value less than or equal to 4",
            }),
          ),
        ),
      ),
      destination708ServiceNumber: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(6).annotate({
              expected: "a value less than or equal to 6",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "EmbeddedDestinationSettings" }),
);

export type EmbeddedDestinationSettings =
  typeof EmbeddedDestinationSettings.Type;

export const CmfcAudioDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmfcAudioDuration" }),
);

export type CmfcAudioDuration = typeof CmfcAudioDuration.Type;

export const CmfcAudioTrackType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmfcAudioTrackType" }),
);

export type CmfcAudioTrackType = typeof CmfcAudioTrackType.Type;

export const CmfcC2paManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmfcC2paManifest" }),
);

export type CmfcC2paManifest = typeof CmfcC2paManifest.Type;

export const CmfcDescriptiveVideoServiceFlag = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CmfcDescriptiveVideoServiceFlag" }),
);

export type CmfcDescriptiveVideoServiceFlag =
  typeof CmfcDescriptiveVideoServiceFlag.Type;

export const CmfcIFrameOnlyManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmfcIFrameOnlyManifest" }),
);

export type CmfcIFrameOnlyManifest = typeof CmfcIFrameOnlyManifest.Type;

export const CmfcKlvMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmfcKlvMetadata" }),
);

export type CmfcKlvMetadata = typeof CmfcKlvMetadata.Type;

export const CmfcManifestMetadataSignaling = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CmfcManifestMetadataSignaling" }),
);

export type CmfcManifestMetadataSignaling =
  typeof CmfcManifestMetadataSignaling.Type;

export const CmfcScte35Esam = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmfcScte35Esam" }),
);

export type CmfcScte35Esam = typeof CmfcScte35Esam.Type;

export const CmfcScte35Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmfcScte35Source" }),
);

export type CmfcScte35Source = typeof CmfcScte35Source.Type;

export const CmfcTimedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmfcTimedMetadata" }),
);

export type CmfcTimedMetadata = typeof CmfcTimedMetadata.Type;

export const CmfcTimedMetadataBoxVersion = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CmfcTimedMetadataBoxVersion" }),
);

export type CmfcTimedMetadataBoxVersion =
  typeof CmfcTimedMetadataBoxVersion.Type;

export const F4vMoovPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "F4vMoovPlacement" }),
);

export type F4vMoovPlacement = typeof F4vMoovPlacement.Type;

export const M2tsAudioBufferModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsAudioBufferModel" }),
);

export type M2tsAudioBufferModel = typeof M2tsAudioBufferModel.Type;

export const M2tsAudioDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsAudioDuration" }),
);

export type M2tsAudioDuration = typeof M2tsAudioDuration.Type;

export const M2tsBufferModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsBufferModel" }),
);

export type M2tsBufferModel = typeof M2tsBufferModel.Type;

export const M2tsDataPtsControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsDataPtsControl" }),
);

export type M2tsDataPtsControl = typeof M2tsDataPtsControl.Type;

export const DvbNitSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    networkId: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    networkName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    nitInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(25).annotate({
            expected: "a value greater than or equal to 25",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DvbNitSettings" }),
);

export type DvbNitSettings = typeof DvbNitSettings.Type;

export const DvbTdtSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tdtInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DvbTdtSettings" }),
);

export type DvbTdtSettings = typeof DvbTdtSettings.Type;

export const M2tsEbpAudioInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsEbpAudioInterval" }),
);

export type M2tsEbpAudioInterval = typeof M2tsEbpAudioInterval.Type;

export const M2tsEbpPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsEbpPlacement" }),
);

export type M2tsEbpPlacement = typeof M2tsEbpPlacement.Type;

export const M2tsEsRateInPes = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsEsRateInPes" }),
);

export type M2tsEsRateInPes = typeof M2tsEsRateInPes.Type;

export const M2tsForceTsVideoEbpOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsForceTsVideoEbpOrder" }),
);

export type M2tsForceTsVideoEbpOrder = typeof M2tsForceTsVideoEbpOrder.Type;

export const M2tsKlvMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsKlvMetadata" }),
);

export type M2tsKlvMetadata = typeof M2tsKlvMetadata.Type;

export const M2tsNielsenId3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsNielsenId3" }),
);

export type M2tsNielsenId3 = typeof M2tsNielsenId3.Type;

export const M2tsPcrControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsPcrControl" }),
);

export type M2tsPcrControl = typeof M2tsPcrControl.Type;

export const M2tsPreventBufferUnderflow = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsPreventBufferUnderflow" }),
);

export type M2tsPreventBufferUnderflow = typeof M2tsPreventBufferUnderflow.Type;

export const TsPtsOffset = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TsPtsOffset" }),
);

export type TsPtsOffset = typeof TsPtsOffset.Type;

export const M2tsRateMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsRateMode" }),
);

export type M2tsRateMode = typeof M2tsRateMode.Type;

export const M2tsScte35Esam = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scte35EsamPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "M2tsScte35Esam" }),
);

export type M2tsScte35Esam = typeof M2tsScte35Esam.Type;

export const M2tsScte35Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsScte35Source" }),
);

export type M2tsScte35Source = typeof M2tsScte35Source.Type;

export const M2tsSegmentationMarkers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsSegmentationMarkers" }),
);

export type M2tsSegmentationMarkers = typeof M2tsSegmentationMarkers.Type;

export const M2tsSegmentationStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M2tsSegmentationStyle" }),
);

export type M2tsSegmentationStyle = typeof M2tsSegmentationStyle.Type;

export const M3u8AudioDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8AudioDuration" }),
);

export type M3u8AudioDuration = typeof M3u8AudioDuration.Type;

export const M3u8DataPtsControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8DataPtsControl" }),
);

export type M3u8DataPtsControl = typeof M3u8DataPtsControl.Type;

export const M3u8NielsenId3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8NielsenId3" }),
);

export type M3u8NielsenId3 = typeof M3u8NielsenId3.Type;

export const M3u8PcrControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8PcrControl" }),
);

export type M3u8PcrControl = typeof M3u8PcrControl.Type;

export const M3u8Scte35Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "M3u8Scte35Source" }),
);

export type M3u8Scte35Source = typeof M3u8Scte35Source.Type;

export const TimedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimedMetadata" }),
);

export type TimedMetadata = typeof TimedMetadata.Type;

export const MovClapAtom = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MovClapAtom" }),
);

export type MovClapAtom = typeof MovClapAtom.Type;

export const MovCslgAtom = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MovCslgAtom" }),
);

export type MovCslgAtom = typeof MovCslgAtom.Type;

export const MovMpeg2FourCCControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MovMpeg2FourCCControl" }),
);

export type MovMpeg2FourCCControl = typeof MovMpeg2FourCCControl.Type;

export const MovPaddingControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MovPaddingControl" }),
);

export type MovPaddingControl = typeof MovPaddingControl.Type;

export const MovReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MovReference" }),
);

export type MovReference = typeof MovReference.Type;

export const Mp4C2paManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mp4C2paManifest" }),
);

export type Mp4C2paManifest = typeof Mp4C2paManifest.Type;

export const Mp4CslgAtom = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mp4CslgAtom" }),
);

export type Mp4CslgAtom = typeof Mp4CslgAtom.Type;

export const Mp4FreeSpaceBox = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mp4FreeSpaceBox" }),
);

export type Mp4FreeSpaceBox = typeof Mp4FreeSpaceBox.Type;

export const Mp4MoovPlacement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mp4MoovPlacement" }),
);

export type Mp4MoovPlacement = typeof Mp4MoovPlacement.Type;

export const MpdAccessibilityCaptionHints = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MpdAccessibilityCaptionHints" }),
);

export type MpdAccessibilityCaptionHints =
  typeof MpdAccessibilityCaptionHints.Type;

export const MpdAudioDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpdAudioDuration" }),
);

export type MpdAudioDuration = typeof MpdAudioDuration.Type;

export const MpdC2paManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpdC2paManifest" }),
);

export type MpdC2paManifest = typeof MpdC2paManifest.Type;

export const MpdCaptionContainerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpdCaptionContainerType" }),
);

export type MpdCaptionContainerType = typeof MpdCaptionContainerType.Type;

export const MpdKlvMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpdKlvMetadata" }),
);

export type MpdKlvMetadata = typeof MpdKlvMetadata.Type;

export const MpdManifestMetadataSignaling = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MpdManifestMetadataSignaling" }),
);

export type MpdManifestMetadataSignaling =
  typeof MpdManifestMetadataSignaling.Type;

export const MpdScte35Esam = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpdScte35Esam" }),
);

export type MpdScte35Esam = typeof MpdScte35Esam.Type;

export const MpdScte35Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpdScte35Source" }),
);

export type MpdScte35Source = typeof MpdScte35Source.Type;

export const MpdTimedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpdTimedMetadata" }),
);

export type MpdTimedMetadata = typeof MpdTimedMetadata.Type;

export const MpdTimedMetadataBoxVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MpdTimedMetadataBoxVersion" }),
);

export type MpdTimedMetadataBoxVersion = typeof MpdTimedMetadataBoxVersion.Type;

export const MxfAfdSignaling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MxfAfdSignaling" }),
);

export type MxfAfdSignaling = typeof MxfAfdSignaling.Type;

export const MxfProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MxfProfile" }),
);

export type MxfProfile = typeof MxfProfile.Type;

export const MxfUncompressedAudioWrapping = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MxfUncompressedAudioWrapping" }),
);

export type MxfUncompressedAudioWrapping =
  typeof MxfUncompressedAudioWrapping.Type;

export const VideoCodec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoCodec" }),
);

export type VideoCodec = typeof VideoCodec.Type;

export const FrameCaptureSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    maxCaptures: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000000).annotate({
            expected: "a value less than or equal to 10000000",
          }),
        ),
      ),
    ),
    quality: optionalKey(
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
  }).annotate({ identifier: "FrameCaptureSettings" }),
);

export type FrameCaptureSettings = typeof FrameCaptureSettings.Type;

export const DynamicMultiviewSettingsEnabled = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DynamicMultiviewSettingsEnabled" }),
);

export type DynamicMultiviewSettingsEnabled =
  typeof DynamicMultiviewSettingsEnabled.Type;

export const DurationControl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integerDurationMaximumCompressionDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    integerDurationMaximumCompressionNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    integerDurationTrimThresholdMilliseconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DurationControl" }),
);

export type DurationControl = typeof DurationControl.Type;

export const Hdr10Plus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    masteringMonitorNits: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(4000).annotate({
            expected: "a value less than or equal to 4000",
          }),
        ),
      ),
    ),
    targetMonitorNits: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(4000).annotate({
            expected: "a value less than or equal to 4000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Hdr10Plus" }),
);

export type Hdr10Plus = typeof Hdr10Plus.Type;

export const Codec = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Codec" }),
);

export type Codec = typeof Codec.Type;

export const DataProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    languageCode: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DataProperties" }),
);

export type DataProperties = typeof DataProperties.Type;

export const TrackType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrackType" }),
);

export type TrackType = typeof TrackType.Type;

export const AudioDurationCorrection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioDurationCorrection" }),
);

export type AudioDurationCorrection = typeof AudioDurationCorrection.Type;

export const AudioDefaultSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioDefaultSelection" }),
);

export type AudioDefaultSelection = typeof AudioDefaultSelection.Type;

export const AudioSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioSelectorType" }),
);

export type AudioSelectorType = typeof AudioSelectorType.Type;

export const AudioSmpte337Passthrough = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AudioSmpte337Passthrough" }),
);

export type AudioSmpte337Passthrough = typeof AudioSmpte337Passthrough.Type;

export const DynamicAudioSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DynamicAudioSelectorType" }),
);

export type DynamicAudioSelectorType = typeof DynamicAudioSelectorType.Type;

export const VideoOverlayUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoOverlayUnit" }),
);

export type VideoOverlayUnit = typeof VideoOverlayUnit.Type;

export const VideoOverlayInputClipping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endTimecode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    startTimecode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
  }).annotate({ identifier: "VideoOverlayInputClipping" }),
);

export type VideoOverlayInputClipping = typeof VideoOverlayInputClipping.Type;

export const CmafAdditionalManifest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    manifestNameModifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    selectedOutputs: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(isMinLength(1)))),
    ),
  }).annotate({ identifier: "CmafAdditionalManifest" }),
);

export type CmafAdditionalManifest = typeof CmafAdditionalManifest.Type;

export const CmafClientCache = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafClientCache" }),
);

export type CmafClientCache = typeof CmafClientCache.Type;

export const CmafCodecSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafCodecSpecification" }),
);

export type CmafCodecSpecification = typeof CmafCodecSpecification.Type;

export const DashAdaptationSetGrouping = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashAdaptationSetGrouping" }),
);

export type DashAdaptationSetGrouping = typeof DashAdaptationSetGrouping.Type;

export const DashManifestStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashManifestStyle" }),
);

export type DashManifestStyle = typeof DashManifestStyle.Type;

export const CmafImageBasedTrickPlay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafImageBasedTrickPlay" }),
);

export type CmafImageBasedTrickPlay = typeof CmafImageBasedTrickPlay.Type;

export const CmafManifestCompression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafManifestCompression" }),
);

export type CmafManifestCompression = typeof CmafManifestCompression.Type;

export const CmafManifestDurationFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafManifestDurationFormat" }),
);

export type CmafManifestDurationFormat = typeof CmafManifestDurationFormat.Type;

export const CmafMpdManifestBandwidthType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CmafMpdManifestBandwidthType" }),
);

export type CmafMpdManifestBandwidthType =
  typeof CmafMpdManifestBandwidthType.Type;

export const CmafMpdProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafMpdProfile" }),
);

export type CmafMpdProfile = typeof CmafMpdProfile.Type;

export const CmafPtsOffsetHandlingForBFrames = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CmafPtsOffsetHandlingForBFrames" }),
);

export type CmafPtsOffsetHandlingForBFrames =
  typeof CmafPtsOffsetHandlingForBFrames.Type;

export const CmafSegmentControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafSegmentControl" }),
);

export type CmafSegmentControl = typeof CmafSegmentControl.Type;

export const CmafSegmentLengthControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafSegmentLengthControl" }),
);

export type CmafSegmentLengthControl = typeof CmafSegmentLengthControl.Type;

export const CmafStreamInfResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafStreamInfResolution" }),
);

export type CmafStreamInfResolution = typeof CmafStreamInfResolution.Type;

export const CmafTargetDurationCompatibilityMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CmafTargetDurationCompatibilityMode",
    }),
  );

export type CmafTargetDurationCompatibilityMode =
  typeof CmafTargetDurationCompatibilityMode.Type;

export const CmafVideoCompositionOffsets = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CmafVideoCompositionOffsets" }),
);

export type CmafVideoCompositionOffsets =
  typeof CmafVideoCompositionOffsets.Type;

export const CmafWriteDASHManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafWriteDASHManifest" }),
);

export type CmafWriteDASHManifest = typeof CmafWriteDASHManifest.Type;

export const CmafWriteHLSManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafWriteHLSManifest" }),
);

export type CmafWriteHLSManifest = typeof CmafWriteHLSManifest.Type;

export const CmafWriteSegmentTimelineInRepresentation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CmafWriteSegmentTimelineInRepresentation",
    }),
  );

export type CmafWriteSegmentTimelineInRepresentation =
  typeof CmafWriteSegmentTimelineInRepresentation.Type;

export const DashAdditionalManifest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    manifestNameModifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    selectedOutputs: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(isMinLength(1)))),
    ),
  }).annotate({ identifier: "DashAdditionalManifest" }),
);

export type DashAdditionalManifest = typeof DashAdditionalManifest.Type;

export const DashIsoGroupAudioChannelConfigSchemeIdUri =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DashIsoGroupAudioChannelConfigSchemeIdUri",
    }),
  );

export type DashIsoGroupAudioChannelConfigSchemeIdUri =
  typeof DashIsoGroupAudioChannelConfigSchemeIdUri.Type;

export const DashIsoHbbtvCompliance = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashIsoHbbtvCompliance" }),
);

export type DashIsoHbbtvCompliance = typeof DashIsoHbbtvCompliance.Type;

export const DashIsoImageBasedTrickPlay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashIsoImageBasedTrickPlay" }),
);

export type DashIsoImageBasedTrickPlay = typeof DashIsoImageBasedTrickPlay.Type;

export const DashIsoMpdManifestBandwidthType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DashIsoMpdManifestBandwidthType" }),
);

export type DashIsoMpdManifestBandwidthType =
  typeof DashIsoMpdManifestBandwidthType.Type;

export const DashIsoMpdProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashIsoMpdProfile" }),
);

export type DashIsoMpdProfile = typeof DashIsoMpdProfile.Type;

export const DashIsoPtsOffsetHandlingForBFrames =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DashIsoPtsOffsetHandlingForBFrames",
    }),
  );

export type DashIsoPtsOffsetHandlingForBFrames =
  typeof DashIsoPtsOffsetHandlingForBFrames.Type;

export const DashIsoSegmentControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashIsoSegmentControl" }),
);

export type DashIsoSegmentControl = typeof DashIsoSegmentControl.Type;

export const DashIsoSegmentLengthControl = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DashIsoSegmentLengthControl" }),
);

export type DashIsoSegmentLengthControl =
  typeof DashIsoSegmentLengthControl.Type;

export const DashIsoVideoCompositionOffsets = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DashIsoVideoCompositionOffsets" }),
);

export type DashIsoVideoCompositionOffsets =
  typeof DashIsoVideoCompositionOffsets.Type;

export const DashIsoWriteSegmentTimelineInRepresentation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DashIsoWriteSegmentTimelineInRepresentation",
    }),
  );

export type DashIsoWriteSegmentTimelineInRepresentation =
  typeof DashIsoWriteSegmentTimelineInRepresentation.Type;

export const HlsAdMarkers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsAdMarkers" }),
);

export type HlsAdMarkers = typeof HlsAdMarkers.Type;

export const HlsAdditionalManifest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    manifestNameModifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    selectedOutputs: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(isMinLength(1)))),
    ),
  }).annotate({ identifier: "HlsAdditionalManifest" }),
);

export type HlsAdditionalManifest = typeof HlsAdditionalManifest.Type;

export const HlsAudioOnlyHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsAudioOnlyHeader" }),
);

export type HlsAudioOnlyHeader = typeof HlsAudioOnlyHeader.Type;

export const HlsCaptionLanguageSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsCaptionLanguageSetting" }),
);

export type HlsCaptionLanguageSetting = typeof HlsCaptionLanguageSetting.Type;

export const HlsCaptionSegmentLengthControl = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "HlsCaptionSegmentLengthControl" }),
);

export type HlsCaptionSegmentLengthControl =
  typeof HlsCaptionSegmentLengthControl.Type;

export const HlsClientCache = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsClientCache" }),
);

export type HlsClientCache = typeof HlsClientCache.Type;

export const HlsCodecSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsCodecSpecification" }),
);

export type HlsCodecSpecification = typeof HlsCodecSpecification.Type;

export const HlsDirectoryStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsDirectoryStructure" }),
);

export type HlsDirectoryStructure = typeof HlsDirectoryStructure.Type;

export const HlsImageBasedTrickPlay = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsImageBasedTrickPlay" }),
);

export type HlsImageBasedTrickPlay = typeof HlsImageBasedTrickPlay.Type;

export const HlsManifestCompression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsManifestCompression" }),
);

export type HlsManifestCompression = typeof HlsManifestCompression.Type;

export const HlsManifestDurationFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsManifestDurationFormat" }),
);

export type HlsManifestDurationFormat = typeof HlsManifestDurationFormat.Type;

export const HlsOutputSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsOutputSelection" }),
);

export type HlsOutputSelection = typeof HlsOutputSelection.Type;

export const HlsProgramDateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsProgramDateTime" }),
);

export type HlsProgramDateTime = typeof HlsProgramDateTime.Type;

export const HlsProgressiveWriteHlsManifest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "HlsProgressiveWriteHlsManifest" }),
);

export type HlsProgressiveWriteHlsManifest =
  typeof HlsProgressiveWriteHlsManifest.Type;

export const HlsSegmentControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsSegmentControl" }),
);

export type HlsSegmentControl = typeof HlsSegmentControl.Type;

export const HlsSegmentLengthControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsSegmentLengthControl" }),
);

export type HlsSegmentLengthControl = typeof HlsSegmentLengthControl.Type;

export const HlsStreamInfResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsStreamInfResolution" }),
);

export type HlsStreamInfResolution = typeof HlsStreamInfResolution.Type;

export const HlsTargetDurationCompatibilityMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "HlsTargetDurationCompatibilityMode",
    }),
  );

export type HlsTargetDurationCompatibilityMode =
  typeof HlsTargetDurationCompatibilityMode.Type;

export const HlsTimedMetadataId3Frame = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsTimedMetadataId3Frame" }),
);

export type HlsTimedMetadataId3Frame = typeof HlsTimedMetadataId3Frame.Type;

export const MsSmoothAdditionalManifest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    manifestNameModifier: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    selectedOutputs: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(isMinLength(1)))),
    ),
  }).annotate({ identifier: "MsSmoothAdditionalManifest" }),
);

export type MsSmoothAdditionalManifest = typeof MsSmoothAdditionalManifest.Type;

export const MsSmoothAudioDeduplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MsSmoothAudioDeduplication" }),
);

export type MsSmoothAudioDeduplication = typeof MsSmoothAudioDeduplication.Type;

export const MsSmoothFragmentLengthControl = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MsSmoothFragmentLengthControl" }),
);

export type MsSmoothFragmentLengthControl =
  typeof MsSmoothFragmentLengthControl.Type;

export const MsSmoothManifestEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MsSmoothManifestEncoding" }),
);

export type MsSmoothManifestEncoding = typeof MsSmoothManifestEncoding.Type;

export const CaptionSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaptionSource" }),
);

export type CaptionSource = typeof CaptionSource.Type;

export const AacAudioDescriptionBroadcasterMix =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AacAudioDescriptionBroadcasterMix" }),
  );

export type AacAudioDescriptionBroadcasterMix =
  typeof AacAudioDescriptionBroadcasterMix.Type;

export const AacCodecProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacCodecProfile" }),
);

export type AacCodecProfile = typeof AacCodecProfile.Type;

export const AacCodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacCodingMode" }),
);

export type AacCodingMode = typeof AacCodingMode.Type;

export const AacLoudnessMeasurementMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacLoudnessMeasurementMode" }),
);

export type AacLoudnessMeasurementMode = typeof AacLoudnessMeasurementMode.Type;

export const AacPassthroughControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacPassthroughControl" }),
);

export type AacPassthroughControl = typeof AacPassthroughControl.Type;

export const AacRateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacRateControlMode" }),
);

export type AacRateControlMode = typeof AacRateControlMode.Type;

export const AacRawFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacRawFormat" }),
);

export type AacRawFormat = typeof AacRawFormat.Type;

export const AacSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacSpecification" }),
);

export type AacSpecification = typeof AacSpecification.Type;

export const AacVbrQuality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AacVbrQuality" }),
);

export type AacVbrQuality = typeof AacVbrQuality.Type;

export const Ac3BitstreamMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3BitstreamMode" }),
);

export type Ac3BitstreamMode = typeof Ac3BitstreamMode.Type;

export const Ac3CodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3CodingMode" }),
);

export type Ac3CodingMode = typeof Ac3CodingMode.Type;

export const Ac3DynamicRangeCompressionLine = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Ac3DynamicRangeCompressionLine" }),
);

export type Ac3DynamicRangeCompressionLine =
  typeof Ac3DynamicRangeCompressionLine.Type;

export const Ac3DynamicRangeCompressionProfile =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "Ac3DynamicRangeCompressionProfile" }),
  );

export type Ac3DynamicRangeCompressionProfile =
  typeof Ac3DynamicRangeCompressionProfile.Type;

export const Ac3DynamicRangeCompressionRf = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "Ac3DynamicRangeCompressionRf" }),
);

export type Ac3DynamicRangeCompressionRf =
  typeof Ac3DynamicRangeCompressionRf.Type;

export const Ac3LfeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3LfeFilter" }),
);

export type Ac3LfeFilter = typeof Ac3LfeFilter.Type;

export const Ac3MetadataControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac3MetadataControl" }),
);

export type Ac3MetadataControl = typeof Ac3MetadataControl.Type;

export const Ac4BitstreamMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac4BitstreamMode" }),
);

export type Ac4BitstreamMode = typeof Ac4BitstreamMode.Type;

export const Ac4CodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac4CodingMode" }),
);

export type Ac4CodingMode = typeof Ac4CodingMode.Type;

export const Ac4DynamicRangeCompressionDrcProfile =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "Ac4DynamicRangeCompressionDrcProfile",
    }),
  );

export type Ac4DynamicRangeCompressionDrcProfile =
  typeof Ac4DynamicRangeCompressionDrcProfile.Type;

export const Ac4StereoDownmix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Ac4StereoDownmix" }),
);

export type Ac4StereoDownmix = typeof Ac4StereoDownmix.Type;

export const DtsxCodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DtsxCodingMode" }),
);

export type DtsxCodingMode = typeof DtsxCodingMode.Type;

export const Eac3AtmosBitstreamMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AtmosBitstreamMode" }),
);

export type Eac3AtmosBitstreamMode = typeof Eac3AtmosBitstreamMode.Type;

export const Eac3AtmosCodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AtmosCodingMode" }),
);

export type Eac3AtmosCodingMode = typeof Eac3AtmosCodingMode.Type;

export const Eac3AtmosDialogueIntelligence = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "Eac3AtmosDialogueIntelligence" }),
);

export type Eac3AtmosDialogueIntelligence =
  typeof Eac3AtmosDialogueIntelligence.Type;

export const Eac3AtmosDownmixControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AtmosDownmixControl" }),
);

export type Eac3AtmosDownmixControl = typeof Eac3AtmosDownmixControl.Type;

export const Eac3AtmosDynamicRangeCompressionLine =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "Eac3AtmosDynamicRangeCompressionLine",
    }),
  );

export type Eac3AtmosDynamicRangeCompressionLine =
  typeof Eac3AtmosDynamicRangeCompressionLine.Type;

export const Eac3AtmosDynamicRangeCompressionRf =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "Eac3AtmosDynamicRangeCompressionRf",
    }),
  );

export type Eac3AtmosDynamicRangeCompressionRf =
  typeof Eac3AtmosDynamicRangeCompressionRf.Type;

export const Eac3AtmosDynamicRangeControl = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "Eac3AtmosDynamicRangeControl" }),
);

export type Eac3AtmosDynamicRangeControl =
  typeof Eac3AtmosDynamicRangeControl.Type;

export const Eac3AtmosMeteringMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AtmosMeteringMode" }),
);

export type Eac3AtmosMeteringMode = typeof Eac3AtmosMeteringMode.Type;

export const Eac3AtmosStereoDownmix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AtmosStereoDownmix" }),
);

export type Eac3AtmosStereoDownmix = typeof Eac3AtmosStereoDownmix.Type;

export const Eac3AtmosSurroundExMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AtmosSurroundExMode" }),
);

export type Eac3AtmosSurroundExMode = typeof Eac3AtmosSurroundExMode.Type;

export const Eac3AttenuationControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3AttenuationControl" }),
);

export type Eac3AttenuationControl = typeof Eac3AttenuationControl.Type;

export const Eac3BitstreamMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3BitstreamMode" }),
);

export type Eac3BitstreamMode = typeof Eac3BitstreamMode.Type;

export const Eac3CodingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3CodingMode" }),
);

export type Eac3CodingMode = typeof Eac3CodingMode.Type;

export const Eac3DcFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3DcFilter" }),
);

export type Eac3DcFilter = typeof Eac3DcFilter.Type;

export const Eac3DynamicRangeCompressionLine = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Eac3DynamicRangeCompressionLine" }),
);

export type Eac3DynamicRangeCompressionLine =
  typeof Eac3DynamicRangeCompressionLine.Type;

export const Eac3DynamicRangeCompressionRf = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "Eac3DynamicRangeCompressionRf" }),
);

export type Eac3DynamicRangeCompressionRf =
  typeof Eac3DynamicRangeCompressionRf.Type;

export const Eac3LfeControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3LfeControl" }),
);

export type Eac3LfeControl = typeof Eac3LfeControl.Type;

export const Eac3LfeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3LfeFilter" }),
);

export type Eac3LfeFilter = typeof Eac3LfeFilter.Type;

export const Eac3MetadataControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3MetadataControl" }),
);

export type Eac3MetadataControl = typeof Eac3MetadataControl.Type;

export const Eac3PassthroughControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3PassthroughControl" }),
);

export type Eac3PassthroughControl = typeof Eac3PassthroughControl.Type;

export const Eac3PhaseControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3PhaseControl" }),
);

export type Eac3PhaseControl = typeof Eac3PhaseControl.Type;

export const Eac3StereoDownmix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3StereoDownmix" }),
);

export type Eac3StereoDownmix = typeof Eac3StereoDownmix.Type;

export const Eac3SurroundExMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3SurroundExMode" }),
);

export type Eac3SurroundExMode = typeof Eac3SurroundExMode.Type;

export const Eac3SurroundMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Eac3SurroundMode" }),
);

export type Eac3SurroundMode = typeof Eac3SurroundMode.Type;

export const Mp2AudioDescriptionMix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mp2AudioDescriptionMix" }),
);

export type Mp2AudioDescriptionMix = typeof Mp2AudioDescriptionMix.Type;

export const Mp3RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mp3RateControlMode" }),
);

export type Mp3RateControlMode = typeof Mp3RateControlMode.Type;

export const WavFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WavFormat" }),
);

export type WavFormat = typeof WavFormat.Type;

export const OutputChannelMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputChannels: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-60).annotate({
              expected: "a value greater than or equal to -60",
            }),
            isLessThanOrEqualTo(6).annotate({
              expected: "a value less than or equal to 6",
            }),
          ),
        ),
      ),
    ),
    inputChannelsFineTune: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
  }).annotate({ identifier: "OutputChannelMapping" }),
);

export type OutputChannelMapping = typeof OutputChannelMapping.Type;

export const BurninSubtitleAlignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurninSubtitleAlignment" }),
);

export type BurninSubtitleAlignment = typeof BurninSubtitleAlignment.Type;

export const BurninSubtitleApplyFontColor = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BurninSubtitleApplyFontColor" }),
);

export type BurninSubtitleApplyFontColor =
  typeof BurninSubtitleApplyFontColor.Type;

export const BurninSubtitleBackgroundColor = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BurninSubtitleBackgroundColor" }),
);

export type BurninSubtitleBackgroundColor =
  typeof BurninSubtitleBackgroundColor.Type;

export const BurninSubtitleFallbackFont = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurninSubtitleFallbackFont" }),
);

export type BurninSubtitleFallbackFont = typeof BurninSubtitleFallbackFont.Type;

export const BurninSubtitleFontColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurninSubtitleFontColor" }),
);

export type BurninSubtitleFontColor = typeof BurninSubtitleFontColor.Type;

export const FontScript = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FontScript" }),
);

export type FontScript = typeof FontScript.Type;

export const BurninSubtitleOutlineColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurninSubtitleOutlineColor" }),
);

export type BurninSubtitleOutlineColor = typeof BurninSubtitleOutlineColor.Type;

export const RemoveRubyReserveAttributes = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RemoveRubyReserveAttributes" }),
);

export type RemoveRubyReserveAttributes =
  typeof RemoveRubyReserveAttributes.Type;

export const BurninSubtitleShadowColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BurninSubtitleShadowColor" }),
);

export type BurninSubtitleShadowColor = typeof BurninSubtitleShadowColor.Type;

export const BurnInSubtitleStylePassthrough = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "BurnInSubtitleStylePassthrough" }),
);

export type BurnInSubtitleStylePassthrough =
  typeof BurnInSubtitleStylePassthrough.Type;

export const BurninSubtitleTeletextSpacing = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BurninSubtitleTeletextSpacing" }),
);

export type BurninSubtitleTeletextSpacing =
  typeof BurninSubtitleTeletextSpacing.Type;

export const DvbSubtitleAlignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubtitleAlignment" }),
);

export type DvbSubtitleAlignment = typeof DvbSubtitleAlignment.Type;

export const DvbSubtitleApplyFontColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubtitleApplyFontColor" }),
);

export type DvbSubtitleApplyFontColor = typeof DvbSubtitleApplyFontColor.Type;

export const DvbSubtitleBackgroundColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubtitleBackgroundColor" }),
);

export type DvbSubtitleBackgroundColor = typeof DvbSubtitleBackgroundColor.Type;

export const DvbddsHandling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbddsHandling" }),
);

export type DvbddsHandling = typeof DvbddsHandling.Type;

export const DvbSubSubtitleFallbackFont = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubSubtitleFallbackFont" }),
);

export type DvbSubSubtitleFallbackFont = typeof DvbSubSubtitleFallbackFont.Type;

export const DvbSubtitleFontColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubtitleFontColor" }),
);

export type DvbSubtitleFontColor = typeof DvbSubtitleFontColor.Type;

export const DvbSubtitleOutlineColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubtitleOutlineColor" }),
);

export type DvbSubtitleOutlineColor = typeof DvbSubtitleOutlineColor.Type;

export const DvbSubtitleShadowColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubtitleShadowColor" }),
);

export type DvbSubtitleShadowColor = typeof DvbSubtitleShadowColor.Type;

export const DvbSubtitleStylePassthrough = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DvbSubtitleStylePassthrough" }),
);

export type DvbSubtitleStylePassthrough =
  typeof DvbSubtitleStylePassthrough.Type;

export const DvbSubtitlingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubtitlingType" }),
);

export type DvbSubtitlingType = typeof DvbSubtitlingType.Type;

export const DvbSubtitleTeletextSpacing = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DvbSubtitleTeletextSpacing" }),
);

export type DvbSubtitleTeletextSpacing = typeof DvbSubtitleTeletextSpacing.Type;

export const ImscAccessibilitySubs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImscAccessibilitySubs" }),
);

export type ImscAccessibilitySubs = typeof ImscAccessibilitySubs.Type;

export const ImscStylePassthrough = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImscStylePassthrough" }),
);

export type ImscStylePassthrough = typeof ImscStylePassthrough.Type;

export const SccDestinationFramerate = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SccDestinationFramerate" }),
);

export type SccDestinationFramerate = typeof SccDestinationFramerate.Type;

export const SrtStylePassthrough = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SrtStylePassthrough" }),
);

export type SrtStylePassthrough = typeof SrtStylePassthrough.Type;

export const TeletextPageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TeletextPageType" }),
);

export type TeletextPageType = typeof TeletextPageType.Type;

export const TtmlBackgroundColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TtmlBackgroundColor" }),
);

export type TtmlBackgroundColor = typeof TtmlBackgroundColor.Type;

export const TtmlFontColor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TtmlFontColor" }),
);

export type TtmlFontColor = typeof TtmlFontColor.Type;

export const TtmlFontStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TtmlFontStyle" }),
);

export type TtmlFontStyle = typeof TtmlFontStyle.Type;

export const TtmlFontWeight = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TtmlFontWeight" }),
);

export type TtmlFontWeight = typeof TtmlFontWeight.Type;

export const TtmlStylePassthrough = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TtmlStylePassthrough" }),
);

export type TtmlStylePassthrough = typeof TtmlStylePassthrough.Type;

export const TtmlTextDecoration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TtmlTextDecoration" }),
);

export type TtmlTextDecoration = typeof TtmlTextDecoration.Type;

export const WebvttAccessibilitySubs = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WebvttAccessibilitySubs" }),
);

export type WebvttAccessibilitySubs = typeof WebvttAccessibilitySubs.Type;

export const WebvttStylePassthrough = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WebvttStylePassthrough" }),
);

export type WebvttStylePassthrough = typeof WebvttStylePassthrough.Type;

export const OutputSdt = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputSdt" }),
);

export type OutputSdt = typeof OutputSdt.Type;

export const MxfXavcDurationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MxfXavcDurationMode" }),
);

export type MxfXavcDurationMode = typeof MxfXavcDurationMode.Type;

export const Av1AdaptiveQuantization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1AdaptiveQuantization" }),
);

export type Av1AdaptiveQuantization = typeof Av1AdaptiveQuantization.Type;

export const Av1BitDepth = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1BitDepth" }),
);

export type Av1BitDepth = typeof Av1BitDepth.Type;

export const Av1FastDecode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1FastDecode" }),
);

export type Av1FastDecode = typeof Av1FastDecode.Type;

export const Av1FilmGrainSynthesis = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1FilmGrainSynthesis" }),
);

export type Av1FilmGrainSynthesis = typeof Av1FilmGrainSynthesis.Type;

export const Av1FramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1FramerateControl" }),
);

export type Av1FramerateControl = typeof Av1FramerateControl.Type;

export const Av1FramerateConversionAlgorithm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Av1FramerateConversionAlgorithm" }),
);

export type Av1FramerateConversionAlgorithm =
  typeof Av1FramerateConversionAlgorithm.Type;

export const Av1GopSizeUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1GopSizeUnits" }),
);

export type Av1GopSizeUnits = typeof Av1GopSizeUnits.Type;

export const Av1QvbrSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    qvbrQualityLevel: optionalKey(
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
    qvbrQualityLevelFineTune: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Av1QvbrSettings" }),
);

export type Av1QvbrSettings = typeof Av1QvbrSettings.Type;

export const Av1RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1RateControlMode" }),
);

export type Av1RateControlMode = typeof Av1RateControlMode.Type;

export const Av1SceneChangeDetect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Av1SceneChangeDetect" }),
);

export type Av1SceneChangeDetect = typeof Av1SceneChangeDetect.Type;

export const Av1SpatialAdaptiveQuantization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Av1SpatialAdaptiveQuantization" }),
);

export type Av1SpatialAdaptiveQuantization =
  typeof Av1SpatialAdaptiveQuantization.Type;

export const Av1TemporalAdaptiveQuantization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Av1TemporalAdaptiveQuantization" }),
);

export type Av1TemporalAdaptiveQuantization =
  typeof Av1TemporalAdaptiveQuantization.Type;

export const AvcIntraClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AvcIntraClass" }),
);

export type AvcIntraClass = typeof AvcIntraClass.Type;

export const AvcIntraFramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AvcIntraFramerateControl" }),
);

export type AvcIntraFramerateControl = typeof AvcIntraFramerateControl.Type;

export const AvcIntraFramerateConversionAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AvcIntraFramerateConversionAlgorithm",
    }),
  );

export type AvcIntraFramerateConversionAlgorithm =
  typeof AvcIntraFramerateConversionAlgorithm.Type;

export const AvcIntraInterlaceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AvcIntraInterlaceMode" }),
);

export type AvcIntraInterlaceMode = typeof AvcIntraInterlaceMode.Type;

export const AvcIntraScanTypeConversionMode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AvcIntraScanTypeConversionMode" }),
);

export type AvcIntraScanTypeConversionMode =
  typeof AvcIntraScanTypeConversionMode.Type;

export const AvcIntraSlowPal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AvcIntraSlowPal" }),
);

export type AvcIntraSlowPal = typeof AvcIntraSlowPal.Type;

export const AvcIntraTelecine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AvcIntraTelecine" }),
);

export type AvcIntraTelecine = typeof AvcIntraTelecine.Type;

export const GifFramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GifFramerateControl" }),
);

export type GifFramerateControl = typeof GifFramerateControl.Type;

export const GifFramerateConversionAlgorithm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "GifFramerateConversionAlgorithm" }),
);

export type GifFramerateConversionAlgorithm =
  typeof GifFramerateConversionAlgorithm.Type;

export const H264AdaptiveQuantization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264AdaptiveQuantization" }),
);

export type H264AdaptiveQuantization = typeof H264AdaptiveQuantization.Type;

export const H264CodecLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264CodecLevel" }),
);

export type H264CodecLevel = typeof H264CodecLevel.Type;

export const H264CodecProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264CodecProfile" }),
);

export type H264CodecProfile = typeof H264CodecProfile.Type;

export const H264DynamicSubGop = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264DynamicSubGop" }),
);

export type H264DynamicSubGop = typeof H264DynamicSubGop.Type;

export const H264EndOfStreamMarkers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264EndOfStreamMarkers" }),
);

export type H264EndOfStreamMarkers = typeof H264EndOfStreamMarkers.Type;

export const H264EntropyEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264EntropyEncoding" }),
);

export type H264EntropyEncoding = typeof H264EntropyEncoding.Type;

export const H264ExplicitWeightedPrediction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "H264ExplicitWeightedPrediction" }),
);

export type H264ExplicitWeightedPrediction =
  typeof H264ExplicitWeightedPrediction.Type;

export const H264FieldEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264FieldEncoding" }),
);

export type H264FieldEncoding = typeof H264FieldEncoding.Type;

export const H264FlickerAdaptiveQuantization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "H264FlickerAdaptiveQuantization" }),
);

export type H264FlickerAdaptiveQuantization =
  typeof H264FlickerAdaptiveQuantization.Type;

export const H264FramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264FramerateControl" }),
);

export type H264FramerateControl = typeof H264FramerateControl.Type;

export const H264FramerateConversionAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "H264FramerateConversionAlgorithm" }),
  );

export type H264FramerateConversionAlgorithm =
  typeof H264FramerateConversionAlgorithm.Type;

export const H264GopBReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264GopBReference" }),
);

export type H264GopBReference = typeof H264GopBReference.Type;

export const H264GopSizeUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264GopSizeUnits" }),
);

export type H264GopSizeUnits = typeof H264GopSizeUnits.Type;

export const H264InterlaceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264InterlaceMode" }),
);

export type H264InterlaceMode = typeof H264InterlaceMode.Type;

export const H264ParControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264ParControl" }),
);

export type H264ParControl = typeof H264ParControl.Type;

export const H264QualityTuningLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264QualityTuningLevel" }),
);

export type H264QualityTuningLevel = typeof H264QualityTuningLevel.Type;

export const H264QvbrSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxAverageBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    qvbrQualityLevel: optionalKey(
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
    qvbrQualityLevelFineTune: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "H264QvbrSettings" }),
);

export type H264QvbrSettings = typeof H264QvbrSettings.Type;

export const H264RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264RateControlMode" }),
);

export type H264RateControlMode = typeof H264RateControlMode.Type;

export const H264RepeatPps = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264RepeatPps" }),
);

export type H264RepeatPps = typeof H264RepeatPps.Type;

export const H264SaliencyAwareEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264SaliencyAwareEncoding" }),
);

export type H264SaliencyAwareEncoding = typeof H264SaliencyAwareEncoding.Type;

export const H264ScanTypeConversionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264ScanTypeConversionMode" }),
);

export type H264ScanTypeConversionMode = typeof H264ScanTypeConversionMode.Type;

export const H264SceneChangeDetect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264SceneChangeDetect" }),
);

export type H264SceneChangeDetect = typeof H264SceneChangeDetect.Type;

export const H264SlowPal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264SlowPal" }),
);

export type H264SlowPal = typeof H264SlowPal.Type;

export const H264SpatialAdaptiveQuantization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "H264SpatialAdaptiveQuantization" }),
);

export type H264SpatialAdaptiveQuantization =
  typeof H264SpatialAdaptiveQuantization.Type;

export const H264Syntax = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264Syntax" }),
);

export type H264Syntax = typeof H264Syntax.Type;

export const H264Telecine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264Telecine" }),
);

export type H264Telecine = typeof H264Telecine.Type;

export const H264TemporalAdaptiveQuantization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "H264TemporalAdaptiveQuantization" }),
  );

export type H264TemporalAdaptiveQuantization =
  typeof H264TemporalAdaptiveQuantization.Type;

export const H264UnregisteredSeiTimecode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "H264UnregisteredSeiTimecode" }),
);

export type H264UnregisteredSeiTimecode =
  typeof H264UnregisteredSeiTimecode.Type;

export const H264WriteMp4PackagingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H264WriteMp4PackagingType" }),
);

export type H264WriteMp4PackagingType = typeof H264WriteMp4PackagingType.Type;

export const H265AdaptiveQuantization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265AdaptiveQuantization" }),
);

export type H265AdaptiveQuantization = typeof H265AdaptiveQuantization.Type;

export const H265AlternateTransferFunctionSei =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "H265AlternateTransferFunctionSei" }),
  );

export type H265AlternateTransferFunctionSei =
  typeof H265AlternateTransferFunctionSei.Type;

export const H265CodecLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265CodecLevel" }),
);

export type H265CodecLevel = typeof H265CodecLevel.Type;

export const H265CodecProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265CodecProfile" }),
);

export type H265CodecProfile = typeof H265CodecProfile.Type;

export const H265Deblocking = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265Deblocking" }),
);

export type H265Deblocking = typeof H265Deblocking.Type;

export const H265DynamicSubGop = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265DynamicSubGop" }),
);

export type H265DynamicSubGop = typeof H265DynamicSubGop.Type;

export const H265EndOfStreamMarkers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265EndOfStreamMarkers" }),
);

export type H265EndOfStreamMarkers = typeof H265EndOfStreamMarkers.Type;

export const H265FlickerAdaptiveQuantization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "H265FlickerAdaptiveQuantization" }),
);

export type H265FlickerAdaptiveQuantization =
  typeof H265FlickerAdaptiveQuantization.Type;

export const H265FramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265FramerateControl" }),
);

export type H265FramerateControl = typeof H265FramerateControl.Type;

export const H265FramerateConversionAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "H265FramerateConversionAlgorithm" }),
  );

export type H265FramerateConversionAlgorithm =
  typeof H265FramerateConversionAlgorithm.Type;

export const H265GopBReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265GopBReference" }),
);

export type H265GopBReference = typeof H265GopBReference.Type;

export const H265GopSizeUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265GopSizeUnits" }),
);

export type H265GopSizeUnits = typeof H265GopSizeUnits.Type;

export const H265InterlaceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265InterlaceMode" }),
);

export type H265InterlaceMode = typeof H265InterlaceMode.Type;

export const H265MvOverPictureBoundaries = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "H265MvOverPictureBoundaries" }),
);

export type H265MvOverPictureBoundaries =
  typeof H265MvOverPictureBoundaries.Type;

export const H265MvTemporalPredictor = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265MvTemporalPredictor" }),
);

export type H265MvTemporalPredictor = typeof H265MvTemporalPredictor.Type;

export const H265ParControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265ParControl" }),
);

export type H265ParControl = typeof H265ParControl.Type;

export const H265QualityTuningLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265QualityTuningLevel" }),
);

export type H265QualityTuningLevel = typeof H265QualityTuningLevel.Type;

export const H265QvbrSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxAverageBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1466400000).annotate({
            expected: "a value less than or equal to 1466400000",
          }),
        ),
      ),
    ),
    qvbrQualityLevel: optionalKey(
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
    qvbrQualityLevelFineTune: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "H265QvbrSettings" }),
);

export type H265QvbrSettings = typeof H265QvbrSettings.Type;

export const H265RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265RateControlMode" }),
);

export type H265RateControlMode = typeof H265RateControlMode.Type;

export const H265SampleAdaptiveOffsetFilterMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "H265SampleAdaptiveOffsetFilterMode",
    }),
  );

export type H265SampleAdaptiveOffsetFilterMode =
  typeof H265SampleAdaptiveOffsetFilterMode.Type;

export const H265ScanTypeConversionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265ScanTypeConversionMode" }),
);

export type H265ScanTypeConversionMode = typeof H265ScanTypeConversionMode.Type;

export const H265SceneChangeDetect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265SceneChangeDetect" }),
);

export type H265SceneChangeDetect = typeof H265SceneChangeDetect.Type;

export const H265SlowPal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265SlowPal" }),
);

export type H265SlowPal = typeof H265SlowPal.Type;

export const H265SpatialAdaptiveQuantization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "H265SpatialAdaptiveQuantization" }),
);

export type H265SpatialAdaptiveQuantization =
  typeof H265SpatialAdaptiveQuantization.Type;

export const H265Telecine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265Telecine" }),
);

export type H265Telecine = typeof H265Telecine.Type;

export const H265TemporalAdaptiveQuantization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "H265TemporalAdaptiveQuantization" }),
  );

export type H265TemporalAdaptiveQuantization =
  typeof H265TemporalAdaptiveQuantization.Type;

export const H265TemporalIds = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265TemporalIds" }),
);

export type H265TemporalIds = typeof H265TemporalIds.Type;

export const H265TilePadding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265TilePadding" }),
);

export type H265TilePadding = typeof H265TilePadding.Type;

export const H265Tiles = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265Tiles" }),
);

export type H265Tiles = typeof H265Tiles.Type;

export const H265TreeBlockSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265TreeBlockSize" }),
);

export type H265TreeBlockSize = typeof H265TreeBlockSize.Type;

export const H265UnregisteredSeiTimecode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "H265UnregisteredSeiTimecode" }),
);

export type H265UnregisteredSeiTimecode =
  typeof H265UnregisteredSeiTimecode.Type;

export const H265WriteMp4PackagingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "H265WriteMp4PackagingType" }),
);

export type H265WriteMp4PackagingType = typeof H265WriteMp4PackagingType.Type;

export const Mpeg2AdaptiveQuantization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2AdaptiveQuantization" }),
);

export type Mpeg2AdaptiveQuantization = typeof Mpeg2AdaptiveQuantization.Type;

export const Mpeg2CodecLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2CodecLevel" }),
);

export type Mpeg2CodecLevel = typeof Mpeg2CodecLevel.Type;

export const Mpeg2CodecProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2CodecProfile" }),
);

export type Mpeg2CodecProfile = typeof Mpeg2CodecProfile.Type;

export const Mpeg2DynamicSubGop = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2DynamicSubGop" }),
);

export type Mpeg2DynamicSubGop = typeof Mpeg2DynamicSubGop.Type;

export const Mpeg2FramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2FramerateControl" }),
);

export type Mpeg2FramerateControl = typeof Mpeg2FramerateControl.Type;

export const Mpeg2FramerateConversionAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "Mpeg2FramerateConversionAlgorithm" }),
  );

export type Mpeg2FramerateConversionAlgorithm =
  typeof Mpeg2FramerateConversionAlgorithm.Type;

export const Mpeg2GopSizeUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2GopSizeUnits" }),
);

export type Mpeg2GopSizeUnits = typeof Mpeg2GopSizeUnits.Type;

export const Mpeg2InterlaceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2InterlaceMode" }),
);

export type Mpeg2InterlaceMode = typeof Mpeg2InterlaceMode.Type;

export const Mpeg2IntraDcPrecision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2IntraDcPrecision" }),
);

export type Mpeg2IntraDcPrecision = typeof Mpeg2IntraDcPrecision.Type;

export const Mpeg2ParControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2ParControl" }),
);

export type Mpeg2ParControl = typeof Mpeg2ParControl.Type;

export const Mpeg2QualityTuningLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2QualityTuningLevel" }),
);

export type Mpeg2QualityTuningLevel = typeof Mpeg2QualityTuningLevel.Type;

export const Mpeg2RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2RateControlMode" }),
);

export type Mpeg2RateControlMode = typeof Mpeg2RateControlMode.Type;

export const Mpeg2ScanTypeConversionMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "Mpeg2ScanTypeConversionMode" }),
);

export type Mpeg2ScanTypeConversionMode =
  typeof Mpeg2ScanTypeConversionMode.Type;

export const Mpeg2SceneChangeDetect = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2SceneChangeDetect" }),
);

export type Mpeg2SceneChangeDetect = typeof Mpeg2SceneChangeDetect.Type;

export const Mpeg2SlowPal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2SlowPal" }),
);

export type Mpeg2SlowPal = typeof Mpeg2SlowPal.Type;

export const Mpeg2SpatialAdaptiveQuantization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "Mpeg2SpatialAdaptiveQuantization" }),
  );

export type Mpeg2SpatialAdaptiveQuantization =
  typeof Mpeg2SpatialAdaptiveQuantization.Type;

export const Mpeg2Syntax = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2Syntax" }),
);

export type Mpeg2Syntax = typeof Mpeg2Syntax.Type;

export const Mpeg2Telecine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Mpeg2Telecine" }),
);

export type Mpeg2Telecine = typeof Mpeg2Telecine.Type;

export const Mpeg2TemporalAdaptiveQuantization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "Mpeg2TemporalAdaptiveQuantization" }),
  );

export type Mpeg2TemporalAdaptiveQuantization =
  typeof Mpeg2TemporalAdaptiveQuantization.Type;

export const FrameControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FrameControl" }),
);

export type FrameControl = typeof FrameControl.Type;

export const PassthroughSegmentationMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PassthroughSegmentationMode" }),
);

export type PassthroughSegmentationMode =
  typeof PassthroughSegmentationMode.Type;

export const VideoSelectorMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VideoSelectorMode" }),
);

export type VideoSelectorMode = typeof VideoSelectorMode.Type;

export const ProresChromaSampling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProresChromaSampling" }),
);

export type ProresChromaSampling = typeof ProresChromaSampling.Type;

export const ProresCodecProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProresCodecProfile" }),
);

export type ProresCodecProfile = typeof ProresCodecProfile.Type;

export const ProresFramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProresFramerateControl" }),
);

export type ProresFramerateControl = typeof ProresFramerateControl.Type;

export const ProresFramerateConversionAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ProresFramerateConversionAlgorithm",
    }),
  );

export type ProresFramerateConversionAlgorithm =
  typeof ProresFramerateConversionAlgorithm.Type;

export const ProresInterlaceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProresInterlaceMode" }),
);

export type ProresInterlaceMode = typeof ProresInterlaceMode.Type;

export const ProresParControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProresParControl" }),
);

export type ProresParControl = typeof ProresParControl.Type;

export const ProresScanTypeConversionMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ProresScanTypeConversionMode" }),
);

export type ProresScanTypeConversionMode =
  typeof ProresScanTypeConversionMode.Type;

export const ProresSlowPal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProresSlowPal" }),
);

export type ProresSlowPal = typeof ProresSlowPal.Type;

export const ProresTelecine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProresTelecine" }),
);

export type ProresTelecine = typeof ProresTelecine.Type;

export const UncompressedFourcc = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UncompressedFourcc" }),
);

export type UncompressedFourcc = typeof UncompressedFourcc.Type;

export const UncompressedFramerateControl = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "UncompressedFramerateControl" }),
);

export type UncompressedFramerateControl =
  typeof UncompressedFramerateControl.Type;

export const UncompressedFramerateConversionAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "UncompressedFramerateConversionAlgorithm",
    }),
  );

export type UncompressedFramerateConversionAlgorithm =
  typeof UncompressedFramerateConversionAlgorithm.Type;

export const UncompressedInterlaceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UncompressedInterlaceMode" }),
);

export type UncompressedInterlaceMode = typeof UncompressedInterlaceMode.Type;

export const UncompressedScanTypeConversionMode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "UncompressedScanTypeConversionMode",
    }),
  );

export type UncompressedScanTypeConversionMode =
  typeof UncompressedScanTypeConversionMode.Type;

export const UncompressedSlowPal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UncompressedSlowPal" }),
);

export type UncompressedSlowPal = typeof UncompressedSlowPal.Type;

export const UncompressedTelecine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UncompressedTelecine" }),
);

export type UncompressedTelecine = typeof UncompressedTelecine.Type;

export const Vc3FramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vc3FramerateControl" }),
);

export type Vc3FramerateControl = typeof Vc3FramerateControl.Type;

export const Vc3FramerateConversionAlgorithm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Vc3FramerateConversionAlgorithm" }),
);

export type Vc3FramerateConversionAlgorithm =
  typeof Vc3FramerateConversionAlgorithm.Type;

export const Vc3InterlaceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vc3InterlaceMode" }),
);

export type Vc3InterlaceMode = typeof Vc3InterlaceMode.Type;

export const Vc3ScanTypeConversionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vc3ScanTypeConversionMode" }),
);

export type Vc3ScanTypeConversionMode = typeof Vc3ScanTypeConversionMode.Type;

export const Vc3SlowPal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vc3SlowPal" }),
);

export type Vc3SlowPal = typeof Vc3SlowPal.Type;

export const Vc3Telecine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vc3Telecine" }),
);

export type Vc3Telecine = typeof Vc3Telecine.Type;

export const Vc3Class = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vc3Class" }),
);

export type Vc3Class = typeof Vc3Class.Type;

export const Vp8FramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vp8FramerateControl" }),
);

export type Vp8FramerateControl = typeof Vp8FramerateControl.Type;

export const Vp8FramerateConversionAlgorithm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Vp8FramerateConversionAlgorithm" }),
);

export type Vp8FramerateConversionAlgorithm =
  typeof Vp8FramerateConversionAlgorithm.Type;

export const Vp8ParControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vp8ParControl" }),
);

export type Vp8ParControl = typeof Vp8ParControl.Type;

export const Vp8QualityTuningLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vp8QualityTuningLevel" }),
);

export type Vp8QualityTuningLevel = typeof Vp8QualityTuningLevel.Type;

export const Vp8RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vp8RateControlMode" }),
);

export type Vp8RateControlMode = typeof Vp8RateControlMode.Type;

export const Vp9FramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vp9FramerateControl" }),
);

export type Vp9FramerateControl = typeof Vp9FramerateControl.Type;

export const Vp9FramerateConversionAlgorithm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Vp9FramerateConversionAlgorithm" }),
);

export type Vp9FramerateConversionAlgorithm =
  typeof Vp9FramerateConversionAlgorithm.Type;

export const Vp9ParControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vp9ParControl" }),
);

export type Vp9ParControl = typeof Vp9ParControl.Type;

export const Vp9QualityTuningLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vp9QualityTuningLevel" }),
);

export type Vp9QualityTuningLevel = typeof Vp9QualityTuningLevel.Type;

export const Vp9RateControlMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Vp9RateControlMode" }),
);

export type Vp9RateControlMode = typeof Vp9RateControlMode.Type;

export const XavcAdaptiveQuantization = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcAdaptiveQuantization" }),
);

export type XavcAdaptiveQuantization = typeof XavcAdaptiveQuantization.Type;

export const XavcEntropyEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcEntropyEncoding" }),
);

export type XavcEntropyEncoding = typeof XavcEntropyEncoding.Type;

export const XavcFramerateControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcFramerateControl" }),
);

export type XavcFramerateControl = typeof XavcFramerateControl.Type;

export const XavcFramerateConversionAlgorithm =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "XavcFramerateConversionAlgorithm" }),
  );

export type XavcFramerateConversionAlgorithm =
  typeof XavcFramerateConversionAlgorithm.Type;

export const XavcProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcProfile" }),
);

export type XavcProfile = typeof XavcProfile.Type;

export const XavcSlowPal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcSlowPal" }),
);

export type XavcSlowPal = typeof XavcSlowPal.Type;

export const XavcSpatialAdaptiveQuantization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "XavcSpatialAdaptiveQuantization" }),
);

export type XavcSpatialAdaptiveQuantization =
  typeof XavcSpatialAdaptiveQuantization.Type;

export const XavcTemporalAdaptiveQuantization =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "XavcTemporalAdaptiveQuantization" }),
  );

export type XavcTemporalAdaptiveQuantization =
  typeof XavcTemporalAdaptiveQuantization.Type;

export const ClipLimits = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maximumRGBTolerance: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(90).annotate({
            expected: "a value greater than or equal to 90",
          }),
          isLessThanOrEqualTo(105).annotate({
            expected: "a value less than or equal to 105",
          }),
        ),
      ),
    ),
    maximumYUV: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(920).annotate({
            expected: "a value greater than or equal to 920",
          }),
          isLessThanOrEqualTo(1023).annotate({
            expected: "a value less than or equal to 1023",
          }),
        ),
      ),
    ),
    minimumRGBTolerance: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-5).annotate({
            expected: "a value greater than or equal to -5",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    minimumYUV: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ClipLimits" }),
);

export type ClipLimits = typeof ClipLimits.Type;

export const ColorSpaceConversion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColorSpaceConversion" }),
);

export type ColorSpaceConversion = typeof ColorSpaceConversion.Type;

export const HDRToSDRToneMapper = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HDRToSDRToneMapper" }),
);

export type HDRToSDRToneMapper = typeof HDRToSDRToneMapper.Type;

export const SampleRangeConversion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SampleRangeConversion" }),
);

export type SampleRangeConversion = typeof SampleRangeConversion.Type;

export const DeinterlaceAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeinterlaceAlgorithm" }),
);

export type DeinterlaceAlgorithm = typeof DeinterlaceAlgorithm.Type;

export const DeinterlacerControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeinterlacerControl" }),
);

export type DeinterlacerControl = typeof DeinterlacerControl.Type;

export const DeinterlacerMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeinterlacerMode" }),
);

export type DeinterlacerMode = typeof DeinterlacerMode.Type;

export const DolbyVisionCompatibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DolbyVisionCompatibility" }),
);

export type DolbyVisionCompatibility = typeof DolbyVisionCompatibility.Type;

export const DolbyVisionLevel6Metadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxCll: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    maxFall: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DolbyVisionLevel6Metadata" }),
);

export type DolbyVisionLevel6Metadata = typeof DolbyVisionLevel6Metadata.Type;

export const DolbyVisionLevel6Mode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DolbyVisionLevel6Mode" }),
);

export type DolbyVisionLevel6Mode = typeof DolbyVisionLevel6Mode.Type;

export const DolbyVisionMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DolbyVisionMapping" }),
);

export type DolbyVisionMapping = typeof DolbyVisionMapping.Type;

export const DolbyVisionProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DolbyVisionProfile" }),
);

export type DolbyVisionProfile = typeof DolbyVisionProfile.Type;

export const NoiseReducerFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NoiseReducerFilter" }),
);

export type NoiseReducerFilter = typeof NoiseReducerFilter.Type;

export const NoiseReducerFilterSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    strength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(3).annotate({
            expected: "a value less than or equal to 3",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NoiseReducerFilterSettings" }),
);

export type NoiseReducerFilterSettings = typeof NoiseReducerFilterSettings.Type;

export const NoiseReducerSpatialFilterSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      postFilterSharpenStrength: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(3).annotate({
              expected: "a value less than or equal to 3",
            }),
          ),
        ),
      ),
      speed: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-2).annotate({
              expected: "a value greater than or equal to -2",
            }),
            isLessThanOrEqualTo(3).annotate({
              expected: "a value less than or equal to 3",
            }),
          ),
        ),
      ),
      strength: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(16).annotate({
              expected: "a value less than or equal to 16",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "NoiseReducerSpatialFilterSettings" }),
  );

export type NoiseReducerSpatialFilterSettings =
  typeof NoiseReducerSpatialFilterSettings.Type;

export const TimecodeBurninPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimecodeBurninPosition" }),
);

export type TimecodeBurninPosition = typeof TimecodeBurninPosition.Type;

export const FrameRate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    denominator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numerator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "FrameRate" }),
);

export type FrameRate = typeof FrameRate.Type;

export const ColorPrimaries = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColorPrimaries" }),
);

export type ColorPrimaries = typeof ColorPrimaries.Type;

export const AspectRatio = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    denominator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numerator: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AspectRatio" }),
);

export type AspectRatio = typeof AspectRatio.Type;

export const MatrixCoefficients = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MatrixCoefficients" }),
);

export type MatrixCoefficients = typeof MatrixCoefficients.Type;

export const TransferCharacteristics = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TransferCharacteristics" }),
);

export type TransferCharacteristics = typeof TransferCharacteristics.Type;

export const DvbSubSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DvbSubSourceSettings" }),
);

export type DvbSubSourceSettings = typeof DvbSubSourceSettings.Type;

export const CaptionSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaptionSourceType" }),
);

export type CaptionSourceType = typeof CaptionSourceType.Type;

export const TeletextSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pageNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(3),
          schemaPattern_33,
        ),
      ),
    ),
  }).annotate({ identifier: "TeletextSourceSettings" }),
);

export type TeletextSourceSettings = typeof TeletextSourceSettings.Type;

export const TrackSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streamNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    trackNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TrackSourceSettings" }),
);

export type TrackSourceSettings = typeof TrackSourceSettings.Type;

export const ForceIncludeRenditionSize = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ForceIncludeRenditionSize" }),
);

export type ForceIncludeRenditionSize = typeof ForceIncludeRenditionSize.Type;

export const MinBottomRenditionSize = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MinBottomRenditionSize" }),
);

export type MinBottomRenditionSize = typeof MinBottomRenditionSize.Type;

export const MinTopRenditionSize = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MinTopRenditionSize" }),
);

export type MinTopRenditionSize = typeof MinTopRenditionSize.Type;

export const RuleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleType" }),
);

export type RuleType = typeof RuleType.Type;

export const CmafEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafEncryptionType" }),
);

export type CmafEncryptionType = typeof CmafEncryptionType.Type;

export const CmafInitializationVectorInManifest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CmafInitializationVectorInManifest",
    }),
  );

export type CmafInitializationVectorInManifest =
  typeof CmafInitializationVectorInManifest.Type;

export const StaticKeyProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    keyFormat: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_41)),
    ),
    keyFormatVersions: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_42)),
    ),
    staticKeyValue: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_43)),
    ),
    url: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StaticKeyProvider" }),
);

export type StaticKeyProvider = typeof StaticKeyProvider.Type;

export const CmafKeyProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafKeyProviderType" }),
);

export type CmafKeyProviderType = typeof CmafKeyProviderType.Type;

export const CmafIntervalCadence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafIntervalCadence" }),
);

export type CmafIntervalCadence = typeof CmafIntervalCadence.Type;

export const DashIsoPlaybackDeviceCompatibility =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DashIsoPlaybackDeviceCompatibility",
    }),
  );

export type DashIsoPlaybackDeviceCompatibility =
  typeof DashIsoPlaybackDeviceCompatibility.Type;

export const DashIsoIntervalCadence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashIsoIntervalCadence" }),
);

export type DashIsoIntervalCadence = typeof DashIsoIntervalCadence.Type;

export const HlsEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsEncryptionType" }),
);

export type HlsEncryptionType = typeof HlsEncryptionType.Type;

export const HlsInitializationVectorInManifest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "HlsInitializationVectorInManifest" }),
  );

export type HlsInitializationVectorInManifest =
  typeof HlsInitializationVectorInManifest.Type;

export const HlsOfflineEncrypted = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsOfflineEncrypted" }),
);

export type HlsOfflineEncrypted = typeof HlsOfflineEncrypted.Type;

export const HlsKeyProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsKeyProviderType" }),
);

export type HlsKeyProviderType = typeof HlsKeyProviderType.Type;

export const HlsIntervalCadence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsIntervalCadence" }),
);

export type HlsIntervalCadence = typeof HlsIntervalCadence.Type;

export const HlsAudioOnlyContainer = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsAudioOnlyContainer" }),
);

export type HlsAudioOnlyContainer = typeof HlsAudioOnlyContainer.Type;

export const HlsAudioTrackType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsAudioTrackType" }),
);

export type HlsAudioTrackType = typeof HlsAudioTrackType.Type;

export const HlsDescriptiveVideoServiceFlag = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "HlsDescriptiveVideoServiceFlag" }),
);

export type HlsDescriptiveVideoServiceFlag =
  typeof HlsDescriptiveVideoServiceFlag.Type;

export const HlsIFrameOnlyManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HlsIFrameOnlyManifest" }),
);

export type HlsIFrameOnlyManifest = typeof HlsIFrameOnlyManifest.Type;

export const AvcIntraUhdQualityTuningLevel = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AvcIntraUhdQualityTuningLevel" }),
);

export type AvcIntraUhdQualityTuningLevel =
  typeof AvcIntraUhdQualityTuningLevel.Type;

export const BandwidthReductionFilterSharpening =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "BandwidthReductionFilterSharpening",
    }),
  );

export type BandwidthReductionFilterSharpening =
  typeof BandwidthReductionFilterSharpening.Type;

export const BandwidthReductionFilterStrength =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "BandwidthReductionFilterStrength" }),
  );

export type BandwidthReductionFilterStrength =
  typeof BandwidthReductionFilterStrength.Type;

export const Xavc4kIntraCbgProfileClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Xavc4kIntraCbgProfileClass" }),
);

export type Xavc4kIntraCbgProfileClass = typeof Xavc4kIntraCbgProfileClass.Type;

export const Xavc4kIntraVbrProfileClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Xavc4kIntraVbrProfileClass" }),
);

export type Xavc4kIntraVbrProfileClass = typeof Xavc4kIntraVbrProfileClass.Type;

export const Xavc4kProfileBitrateClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Xavc4kProfileBitrateClass" }),
);

export type Xavc4kProfileBitrateClass = typeof Xavc4kProfileBitrateClass.Type;

export const Xavc4kProfileCodecProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Xavc4kProfileCodecProfile" }),
);

export type Xavc4kProfileCodecProfile = typeof Xavc4kProfileCodecProfile.Type;

export const XavcFlickerAdaptiveQuantization = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "XavcFlickerAdaptiveQuantization" }),
);

export type XavcFlickerAdaptiveQuantization =
  typeof XavcFlickerAdaptiveQuantization.Type;

export const XavcGopBReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcGopBReference" }),
);

export type XavcGopBReference = typeof XavcGopBReference.Type;

export const Xavc4kProfileQualityTuningLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "Xavc4kProfileQualityTuningLevel" }),
);

export type Xavc4kProfileQualityTuningLevel =
  typeof Xavc4kProfileQualityTuningLevel.Type;

export const XavcInterlaceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcInterlaceMode" }),
);

export type XavcInterlaceMode = typeof XavcInterlaceMode.Type;

export const XavcHdIntraCbgProfileClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcHdIntraCbgProfileClass" }),
);

export type XavcHdIntraCbgProfileClass = typeof XavcHdIntraCbgProfileClass.Type;

export const XavcHdProfileBitrateClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcHdProfileBitrateClass" }),
);

export type XavcHdProfileBitrateClass = typeof XavcHdProfileBitrateClass.Type;

export const XavcHdProfileQualityTuningLevel = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "XavcHdProfileQualityTuningLevel" }),
);

export type XavcHdProfileQualityTuningLevel =
  typeof XavcHdProfileQualityTuningLevel.Type;

export const XavcHdProfileTelecine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "XavcHdProfileTelecine" }),
);

export type XavcHdProfileTelecine = typeof XavcHdProfileTelecine.Type;

export const NoiseFilterPostTemporalSharpening =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "NoiseFilterPostTemporalSharpening" }),
  );

export type NoiseFilterPostTemporalSharpening =
  typeof NoiseFilterPostTemporalSharpening.Type;

export const NoiseFilterPostTemporalSharpeningStrength =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NoiseFilterPostTemporalSharpeningStrength",
    }),
  );

export type NoiseFilterPostTemporalSharpeningStrength =
  typeof NoiseFilterPostTemporalSharpeningStrength.Type;

export const WatermarkingStrength = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WatermarkingStrength" }),
);

export type WatermarkingStrength = typeof WatermarkingStrength.Type;

export const ContentLightLevel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxContentLightLevel: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxFrameAverageLightLevel: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ContentLightLevel" }),
);

export type ContentLightLevel = typeof ContentLightLevel.Type;

export const Hdr10PlusPresence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Hdr10PlusPresence" }),
);

export type Hdr10PlusPresence = typeof Hdr10PlusPresence.Type;

export const MasteringDisplayColorVolume = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bluePrimaryX: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      bluePrimaryY: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      greenPrimaryX: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      greenPrimaryY: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      maxLuminance: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      minLuminance: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      redPrimaryX: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      redPrimaryY: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      whitePointX: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      whitePointY: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "MasteringDisplayColorVolume" }),
);

export type MasteringDisplayColorVolume =
  typeof MasteringDisplayColorVolume.Type;

export const AncillaryConvert608To708 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AncillaryConvert608To708" }),
);

export type AncillaryConvert608To708 = typeof AncillaryConvert608To708.Type;

export const AncillaryTerminateCaptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AncillaryTerminateCaptions" }),
);

export type AncillaryTerminateCaptions = typeof AncillaryTerminateCaptions.Type;

export const EmbeddedConvert608To708 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmbeddedConvert608To708" }),
);

export type EmbeddedConvert608To708 = typeof EmbeddedConvert608To708.Type;

export const EmbeddedTerminateCaptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmbeddedTerminateCaptions" }),
);

export type EmbeddedTerminateCaptions = typeof EmbeddedTerminateCaptions.Type;

export const CaptionSourceByteRateLimit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaptionSourceByteRateLimit" }),
);

export type CaptionSourceByteRateLimit = typeof CaptionSourceByteRateLimit.Type;

export const FileSourceConvert608To708 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileSourceConvert608To708" }),
);

export type FileSourceConvert608To708 = typeof FileSourceConvert608To708.Type;

export const CaptionSourceConvertPaintOnToPopOn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CaptionSourceConvertPaintOnToPopOn",
    }),
  );

export type CaptionSourceConvertPaintOnToPopOn =
  typeof CaptionSourceConvertPaintOnToPopOn.Type;

export const CaptionSourceFramerate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1001).annotate({
            expected: "a value less than or equal to 1001",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(60000).annotate({
            expected: "a value less than or equal to 60000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CaptionSourceFramerate" }),
);

export type CaptionSourceFramerate = typeof CaptionSourceFramerate.Type;

export const FileSourceTimeDeltaUnits = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileSourceTimeDeltaUnits" }),
);

export type FileSourceTimeDeltaUnits = typeof FileSourceTimeDeltaUnits.Type;

export const CaptionSourceUpconvertSTLToTeletext =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CaptionSourceUpconvertSTLToTeletext",
    }),
  );

export type CaptionSourceUpconvertSTLToTeletext =
  typeof CaptionSourceUpconvertSTLToTeletext.Type;

export const RequiredFlag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequiredFlag" }),
);

export type RequiredFlag = typeof RequiredFlag.Type;

export const S3StorageClass = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3StorageClass" }),
);

export type S3StorageClass = typeof S3StorageClass.Type;

export const DolbyVisionPresence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DolbyVisionPresence" }),
);

export type DolbyVisionPresence = typeof DolbyVisionPresence.Type;

export const S3ObjectCannedAcl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3ObjectCannedAcl" }),
);

export type S3ObjectCannedAcl = typeof S3ObjectCannedAcl.Type;

export const S3ServerSideEncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3ServerSideEncryptionType" }),
);

export type S3ServerSideEncryptionType = typeof S3ServerSideEncryptionType.Type;

export const PresetSpeke20Audio = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PresetSpeke20Audio" }),
);

export type PresetSpeke20Audio = typeof PresetSpeke20Audio.Type;

export const PresetSpeke20Video = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PresetSpeke20Video" }),
);

export type PresetSpeke20Video = typeof PresetSpeke20Video.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String,
    tags: __mapOf__string,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ResourceTags = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }).annotate({ identifier: "ResourceTags" }),
);

export type ResourceTags = typeof ResourceTags.Type;

export const DescribeEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    mode: optionalKey(optionalRestJsonMember(DescribeEndpointsMode)),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DescribeEndpointsRequest = typeof DescribeEndpointsRequest.Type;

export const DescribeEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      endpoints: optionalKey(optionalRestJsonMember(Schema_Array(Endpoint))),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeEndpointsResponseContent =
  typeof DescribeEndpointsResponseContent.Type;

export const ListJobTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Category: optionalKey(optionalRestJsonMember(Schema_String)),
    ListBy: optionalKey(optionalRestJsonMember(JobTemplateListBy)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Order: optionalKey(optionalRestJsonMember(Order)),
  }),
);

export type ListJobTemplatesRequest = typeof ListJobTemplatesRequest.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Order: optionalKey(optionalRestJsonMember(Order)),
    Queue: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(JobStatus)),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const SearchJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputFile: optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Order: optionalKey(optionalRestJsonMember(Order)),
    Queue: optionalKey(optionalRestJsonMember(Schema_String)),
    Status: optionalKey(optionalRestJsonMember(JobStatus)),
  }),
);

export type SearchJobsRequest = typeof SearchJobsRequest.Type;

export const ListPresetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Category: optionalKey(optionalRestJsonMember(Schema_String)),
    ListBy: optionalKey(optionalRestJsonMember(PresetListBy)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Order: optionalKey(optionalRestJsonMember(Order)),
  }),
);

export type ListPresetsRequest = typeof ListPresetsRequest.Type;

export const ListQueuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ListBy: optionalKey(optionalRestJsonMember(QueueListBy)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    Order: optionalKey(optionalRestJsonMember(Order)),
  }),
);

export type ListQueuesRequest = typeof ListQueuesRequest.Type;

export const ListVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      versions: optionalKey(
        optionalRestJsonMember(Schema_Array(JobEngineVersion)),
      ),
    }),
);

export type ListVersionsResponseContent =
  typeof ListVersionsResponseContent.Type;

export const ProbeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputFiles: optionalKey(
      optionalRestJsonMember(Schema_Array(ProbeInputFile)),
    ),
  }),
);

export type ProbeRequest = typeof ProbeRequest.Type;

export const AccelerationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    mode: AccelerationMode,
  }).annotate({ identifier: "AccelerationSettings" }),
);

export type AccelerationSettings = typeof AccelerationSettings.Type;

export const ElementalInferenceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    feedConfigurationSource: optionalKey(
      optionalRestJsonMember(ElementalInferenceFeedConfigurationSource),
    ),
  }).annotate({ identifier: "ElementalInferenceSettings" }),
);

export type ElementalInferenceSettings = typeof ElementalInferenceSettings.Type;

export const ReservationPlanSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    commitment: Commitment,
    renewalType: RenewalType,
    reservedSlots: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ReservationPlanSettings" }),
);

export type ReservationPlanSettings = typeof ReservationPlanSettings.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    httpInputs: optionalKey(optionalRestJsonMember(InputPolicy)),
    httpsInputs: optionalKey(optionalRestJsonMember(InputPolicy)),
    s3Inputs: optionalKey(optionalRestJsonMember(InputPolicy)),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = typeof Policy.Type;

export const JobsQueryFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: optionalKey(optionalRestJsonMember(JobsQueryFilterKey)),
    values: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(100)),
        ),
      ),
    ),
  }).annotate({ identifier: "JobsQueryFilter" }),
);

export type JobsQueryFilter = typeof JobsQueryFilter.Type;

export const ColorConversion3DLUTSetting = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fileInput: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(14), schemaPattern_3),
        ),
      ),
      inputColorSpace: optionalKey(optionalRestJsonMember(ColorSpace)),
      inputMasteringLuminance: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
      outputColorSpace: optionalKey(optionalRestJsonMember(ColorSpace)),
      outputMasteringLuminance: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ColorConversion3DLUTSetting" }),
);

export type ColorConversion3DLUTSetting =
  typeof ColorConversion3DLUTSetting.Type;

export const EsamSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    manifestConfirmConditionNotification: optionalKey(
      optionalRestJsonMember(EsamManifestConfirmConditionNotification),
    ),
    responseSignalPreroll: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
    signalProcessingNotification: optionalKey(
      optionalRestJsonMember(EsamSignalProcessingNotification),
    ),
  }).annotate({ identifier: "EsamSettings" }),
);

export type EsamSettings = typeof EsamSettings.Type;

export const ExtendedDataServices = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    copyProtectionAction: optionalKey(
      optionalRestJsonMember(CopyProtectionAction),
    ),
    vchipAction: optionalKey(optionalRestJsonMember(VchipAction)),
  }).annotate({ identifier: "ExtendedDataServices" }),
);

export type ExtendedDataServices = typeof ExtendedDataServices.Type;

export const MotionImageInserter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    framerate: optionalKey(
      optionalRestJsonMember(MotionImageInsertionFramerate),
    ),
    input: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(14), schemaPattern_12),
      ),
    ),
    insertionMode: optionalKey(
      optionalRestJsonMember(MotionImageInsertionMode),
    ),
    offset: optionalKey(optionalRestJsonMember(MotionImageInsertionOffset)),
    playback: optionalKey(optionalRestJsonMember(MotionImagePlayback)),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(11),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "MotionImageInserter" }),
);

export type MotionImageInserter = typeof MotionImageInserter.Type;

export const NielsenNonLinearWatermarkSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      activeWatermarkProcess: optionalKey(
        optionalRestJsonMember(NielsenActiveWatermarkProcessType),
      ),
      adiFilename: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      assetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
        ),
      ),
      assetName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
        ),
      ),
      cbetSourceId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_13)),
      ),
      episodeId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
        ),
      ),
      metadataDestination: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
      ),
      sourceId: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(65534).annotate({
              expected: "a value less than or equal to 65534",
            }),
          ),
        ),
      ),
      sourceWatermarkStatus: optionalKey(
        optionalRestJsonMember(NielsenSourceWatermarkStatusType),
      ),
      ticServerUrl: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      uniqueTicPerAudioTrack: optionalKey(
        optionalRestJsonMember(NielsenUniqueTicPerAudioTrackType),
      ),
    }).annotate({ identifier: "NielsenNonLinearWatermarkSettings" }),
  );

export type NielsenNonLinearWatermarkSettings =
  typeof NielsenNonLinearWatermarkSettings.Type;

export const TimecodeConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    anchor: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    source: optionalKey(optionalRestJsonMember(TimecodeSource)),
    start: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    timestampOffset: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_16)),
    ),
  }).annotate({ identifier: "TimecodeConfig" }),
);

export type TimecodeConfig = typeof TimecodeConfig.Type;

export const TimedMetadataInsertion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id3Insertions: optionalKey(
      optionalRestJsonMember(Schema_Array(Id3Insertion)),
    ),
  }).annotate({ identifier: "TimedMetadataInsertion" }),
);

export type TimedMetadataInsertion = typeof TimedMetadataInsertion.Type;

export const HlsRenditionGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    renditionGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    renditionLanguageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    renditionName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HlsRenditionGroupSettings" }),
);

export type HlsRenditionGroupSettings = typeof HlsRenditionGroupSettings.Type;

export const HlsCaptionLanguageMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    captionChannel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    customLanguageCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(3),
          schemaPattern_30,
        ),
      ),
    ),
    languageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    languageDescription: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HlsCaptionLanguageMapping" }),
);

export type HlsCaptionLanguageMapping = typeof HlsCaptionLanguageMapping.Type;

export const WebvttHlsSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    renditionGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    renditionLanguageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    renditionName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "WebvttHlsSourceSettings" }),
);

export type WebvttHlsSourceSettings = typeof WebvttHlsSourceSettings.Type;

export const ReservationPlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    commitment: optionalKey(optionalRestJsonMember(Commitment)),
    expiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    purchasedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    renewalType: optionalKey(optionalRestJsonMember(RenewalType)),
    reservedSlots: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    status: optionalKey(optionalRestJsonMember(ReservationPlanStatus)),
  }).annotate({ identifier: "ReservationPlan" }),
);

export type ReservationPlan = typeof ReservationPlan.Type;

export const AdvancedInputFilterSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      addTexture: optionalKey(
        optionalRestJsonMember(AdvancedInputFilterAddTexture),
      ),
      sharpening: optionalKey(
        optionalRestJsonMember(AdvancedInputFilterSharpen),
      ),
    }).annotate({ identifier: "AdvancedInputFilterSettings" }),
);

export type AdvancedInputFilterSettings =
  typeof AdvancedInputFilterSettings.Type;

export const __mapOfAudioSelectorGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AudioSelectorGroup).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "__mapOfAudioSelectorGroup",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOfAudioSelectorGroup = typeof __mapOfAudioSelectorGroup.Type;

export const InputDecryptionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    decryptionMode: optionalKey(optionalRestJsonMember(DecryptionMode)),
    encryptedDecryptionKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(24),
          isMaxCodePoints(512),
          schemaPattern_22,
        ),
      ),
    ),
    initializationVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(16),
          isMaxCodePoints(24),
          schemaPattern_23,
        ),
      ),
    ),
    kmsKeyRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(9),
          isMaxCodePoints(19),
          schemaPattern_24,
        ),
      ),
    ),
  }).annotate({ identifier: "InputDecryptionSettings" }),
);

export type InputDecryptionSettings = typeof InputDecryptionSettings.Type;

export const ImageInserter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    insertableImages: optionalKey(
      optionalRestJsonMember(Schema_Array(InsertableImage)),
    ),
    sdrReferenceWhiteLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ImageInserter" }),
);

export type ImageInserter = typeof ImageInserter.Type;

export const MultiViewSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    input: optionalKey(optionalRestJsonMember(MultiViewInput)),
  }).annotate({ identifier: "MultiViewSettings" }),
);

export type MultiViewSettings = typeof MultiViewSettings.Type;

export const InputTamsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authConnectionArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_26)),
    ),
    gapHandling: optionalKey(optionalRestJsonMember(TamsGapHandling)),
    sourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    timerange: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_27)),
    ),
  }).annotate({ identifier: "InputTamsSettings" }),
);

export type InputTamsSettings = typeof InputTamsSettings.Type;

export const VideoSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alphaBehavior: optionalKey(optionalRestJsonMember(AlphaBehavior)),
    colorSpace: optionalKey(optionalRestJsonMember(ColorSpace)),
    colorSpaceUsage: optionalKey(optionalRestJsonMember(ColorSpaceUsage)),
    embeddedTimecodeOverride: optionalKey(
      optionalRestJsonMember(EmbeddedTimecodeOverride),
    ),
    hdr10Metadata: optionalKey(optionalRestJsonMember(Hdr10Metadata)),
    maxLuminance: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    padVideo: optionalKey(optionalRestJsonMember(PadVideo)),
    pid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    programNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    rotate: optionalKey(optionalRestJsonMember(InputRotate)),
    sampleRange: optionalKey(optionalRestJsonMember(InputSampleRange)),
    selectorType: optionalKey(optionalRestJsonMember(VideoSelectorType)),
    streams: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "VideoSelector" }),
);

export type VideoSelector = typeof VideoSelector.Type;

export const ElementalInferenceFeed = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    feedManagementState: optionalKey(
      optionalRestJsonMember(ElementalInferenceFeedManagementState),
    ),
  }).annotate({ identifier: "ElementalInferenceFeed" }),
);

export type ElementalInferenceFeed = typeof ElementalInferenceFeed.Type;

export const OutputDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    durationInMs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    videoDetails: optionalKey(optionalRestJsonMember(VideoDetail)),
  }).annotate({ identifier: "OutputDetail" }),
);

export type OutputDetail = typeof OutputDetail.Type;

export const AudioChannelTaggingSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelTag: optionalKey(optionalRestJsonMember(AudioChannelTag)),
      channelTags: optionalKey(
        optionalRestJsonMember(Schema_Array(AudioChannelTag)),
      ),
    }).annotate({ identifier: "AudioChannelTaggingSettings" }),
);

export type AudioChannelTaggingSettings =
  typeof AudioChannelTaggingSettings.Type;

export const AudioNormalizationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: optionalKey(optionalRestJsonMember(AudioNormalizationAlgorithm)),
    algorithmControl: optionalKey(
      optionalRestJsonMember(AudioNormalizationAlgorithmControl),
    ),
    correctionGateLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-70).annotate({
            expected: "a value greater than or equal to -70",
          }),
          isLessThanOrEqualTo(0).annotate({
            expected: "a value less than or equal to 0",
          }),
        ),
      ),
    ),
    loudnessLogging: optionalKey(
      optionalRestJsonMember(AudioNormalizationLoudnessLogging),
    ),
    peakCalculation: optionalKey(
      optionalRestJsonMember(AudioNormalizationPeakCalculation),
    ),
    targetLkfs: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    truePeakLimiterThreshold: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AudioNormalizationSettings" }),
);

export type AudioNormalizationSettings = typeof AudioNormalizationSettings.Type;

export const AudioPitchCorrectionSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      slowPalPitchCorrection: optionalKey(
        optionalRestJsonMember(SlowPalPitchCorrection),
      ),
    }).annotate({ identifier: "AudioPitchCorrectionSettings" }),
);

export type AudioPitchCorrectionSettings =
  typeof AudioPitchCorrectionSettings.Type;

export const CmfcSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDuration: optionalKey(optionalRestJsonMember(CmfcAudioDuration)),
    audioGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    audioRenditionSets: optionalKey(optionalRestJsonMember(Schema_String)),
    audioTrackType: optionalKey(optionalRestJsonMember(CmfcAudioTrackType)),
    c2paManifest: optionalKey(optionalRestJsonMember(CmfcC2paManifest)),
    certificateSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    descriptiveVideoServiceFlag: optionalKey(
      optionalRestJsonMember(CmfcDescriptiveVideoServiceFlag),
    ),
    iFrameOnlyManifest: optionalKey(
      optionalRestJsonMember(CmfcIFrameOnlyManifest),
    ),
    klvMetadata: optionalKey(optionalRestJsonMember(CmfcKlvMetadata)),
    manifestMetadataSignaling: optionalKey(
      optionalRestJsonMember(CmfcManifestMetadataSignaling),
    ),
    scte35Esam: optionalKey(optionalRestJsonMember(CmfcScte35Esam)),
    scte35Source: optionalKey(optionalRestJsonMember(CmfcScte35Source)),
    signingKmsKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_29),
      ),
    ),
    timedMetadata: optionalKey(optionalRestJsonMember(CmfcTimedMetadata)),
    timedMetadataBoxVersion: optionalKey(
      optionalRestJsonMember(CmfcTimedMetadataBoxVersion),
    ),
    timedMetadataSchemeIdUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
      ),
    ),
    timedMetadataValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
      ),
    ),
  }).annotate({ identifier: "CmfcSettings" }),
);

export type CmfcSettings = typeof CmfcSettings.Type;

export const F4vSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    moovPlacement: optionalKey(optionalRestJsonMember(F4vMoovPlacement)),
  }).annotate({ identifier: "F4vSettings" }),
);

export type F4vSettings = typeof F4vSettings.Type;

export const M3u8Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDuration: optionalKey(optionalRestJsonMember(M3u8AudioDuration)),
    audioFramesPerPes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    audioPids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(32).annotate({
              expected: "a value greater than or equal to 32",
            }),
            isLessThanOrEqualTo(8182).annotate({
              expected: "a value less than or equal to 8182",
            }),
          ),
        ),
      ),
    ),
    audioPtsOffsetDelta: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-10000).annotate({
            expected: "a value greater than or equal to -10000",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    dataPTSControl: optionalKey(optionalRestJsonMember(M3u8DataPtsControl)),
    maxPcrInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    nielsenId3: optionalKey(optionalRestJsonMember(M3u8NielsenId3)),
    patInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    pcrControl: optionalKey(optionalRestJsonMember(M3u8PcrControl)),
    pcrPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    pmtInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    pmtPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    privateMetadataPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    programNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    ptsOffset: optionalKey(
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
    ptsOffsetMode: optionalKey(optionalRestJsonMember(TsPtsOffset)),
    scte35Pid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    scte35Source: optionalKey(optionalRestJsonMember(M3u8Scte35Source)),
    timedMetadata: optionalKey(optionalRestJsonMember(TimedMetadata)),
    timedMetadataPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    transportStreamId: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    videoPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "M3u8Settings" }),
);

export type M3u8Settings = typeof M3u8Settings.Type;

export const MovSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDuration: optionalKey(optionalRestJsonMember(CmfcAudioDuration)),
    clapAtom: optionalKey(optionalRestJsonMember(MovClapAtom)),
    cslgAtom: optionalKey(optionalRestJsonMember(MovCslgAtom)),
    mpeg2FourCCControl: optionalKey(
      optionalRestJsonMember(MovMpeg2FourCCControl),
    ),
    paddingControl: optionalKey(optionalRestJsonMember(MovPaddingControl)),
    reference: optionalKey(optionalRestJsonMember(MovReference)),
  }).annotate({ identifier: "MovSettings" }),
);

export type MovSettings = typeof MovSettings.Type;

export const Mp4Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDuration: optionalKey(optionalRestJsonMember(CmfcAudioDuration)),
    c2paManifest: optionalKey(optionalRestJsonMember(Mp4C2paManifest)),
    certificateSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    cslgAtom: optionalKey(optionalRestJsonMember(Mp4CslgAtom)),
    cttsVersion: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    freeSpaceBox: optionalKey(optionalRestJsonMember(Mp4FreeSpaceBox)),
    moovPlacement: optionalKey(optionalRestJsonMember(Mp4MoovPlacement)),
    mp4MajorBrand: optionalKey(optionalRestJsonMember(Schema_String)),
    signingKmsKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_29),
      ),
    ),
  }).annotate({ identifier: "Mp4Settings" }),
);

export type Mp4Settings = typeof Mp4Settings.Type;

export const MpdSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessibilityCaptionHints: optionalKey(
      optionalRestJsonMember(MpdAccessibilityCaptionHints),
    ),
    audioDuration: optionalKey(optionalRestJsonMember(MpdAudioDuration)),
    c2paManifest: optionalKey(optionalRestJsonMember(MpdC2paManifest)),
    captionContainerType: optionalKey(
      optionalRestJsonMember(MpdCaptionContainerType),
    ),
    certificateSecret: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_9,
        ),
      ),
    ),
    klvMetadata: optionalKey(optionalRestJsonMember(MpdKlvMetadata)),
    manifestMetadataSignaling: optionalKey(
      optionalRestJsonMember(MpdManifestMetadataSignaling),
    ),
    scte35Esam: optionalKey(optionalRestJsonMember(MpdScte35Esam)),
    scte35Source: optionalKey(optionalRestJsonMember(MpdScte35Source)),
    signingKmsKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), schemaPattern_29),
      ),
    ),
    timedMetadata: optionalKey(optionalRestJsonMember(MpdTimedMetadata)),
    timedMetadataBoxVersion: optionalKey(
      optionalRestJsonMember(MpdTimedMetadataBoxVersion),
    ),
    timedMetadataSchemeIdUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
      ),
    ),
    timedMetadataValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
      ),
    ),
  }).annotate({ identifier: "MpdSettings" }),
);

export type MpdSettings = typeof MpdSettings.Type;

export const DynamicMultiviewSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(
      optionalRestJsonMember(DynamicMultiviewSettingsEnabled),
    ),
    regions: optionalKey(optionalRestJsonMember(Schema_Array(Rectangle))),
  }).annotate({ identifier: "DynamicMultiviewSettings" }),
);

export type DynamicMultiviewSettings = typeof DynamicMultiviewSettings.Type;

export const DynamicAudioSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDurationCorrection: optionalKey(
      optionalRestJsonMember(AudioDurationCorrection),
    ),
    externalAudioFileInput: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    languageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    offset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    selectorType: optionalKey(optionalRestJsonMember(DynamicAudioSelectorType)),
  }).annotate({ identifier: "DynamicAudioSelector" }),
);

export type DynamicAudioSelector = typeof DynamicAudioSelector.Type;

export const VideoOverlayCrop = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    unit: optionalKey(optionalRestJsonMember(VideoOverlayUnit)),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    x: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    y: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "VideoOverlayCrop" }),
);

export type VideoOverlayCrop = typeof VideoOverlayCrop.Type;

export const VideoOverlayPosition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    opacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    unit: optionalKey(optionalRestJsonMember(VideoOverlayUnit)),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1).annotate({
            expected: "a value greater than or equal to -1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    xPosition: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    yPosition: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "VideoOverlayPosition" }),
);

export type VideoOverlayPosition = typeof VideoOverlayPosition.Type;

export const AacSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDescriptionBroadcasterMix: optionalKey(
      optionalRestJsonMember(AacAudioDescriptionBroadcasterMix),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(6000).annotate({
            expected: "a value greater than or equal to 6000",
          }),
          isLessThanOrEqualTo(1024000).annotate({
            expected: "a value less than or equal to 1024000",
          }),
        ),
      ),
    ),
    codecProfile: optionalKey(optionalRestJsonMember(AacCodecProfile)),
    codingMode: optionalKey(optionalRestJsonMember(AacCodingMode)),
    loudnessMeasurementMode: optionalKey(
      optionalRestJsonMember(AacLoudnessMeasurementMode),
    ),
    passthroughControl: optionalKey(
      optionalRestJsonMember(AacPassthroughControl),
    ),
    rapInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2000).annotate({
            expected: "a value greater than or equal to 2000",
          }),
          isLessThanOrEqualTo(30000).annotate({
            expected: "a value less than or equal to 30000",
          }),
        ),
      ),
    ),
    rateControlMode: optionalKey(optionalRestJsonMember(AacRateControlMode)),
    rawFormat: optionalKey(optionalRestJsonMember(AacRawFormat)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(8000).annotate({
            expected: "a value greater than or equal to 8000",
          }),
          isLessThanOrEqualTo(96000).annotate({
            expected: "a value less than or equal to 96000",
          }),
        ),
      ),
    ),
    specification: optionalKey(optionalRestJsonMember(AacSpecification)),
    targetLoudnessRange: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(6).annotate({
            expected: "a value greater than or equal to 6",
          }),
          isLessThanOrEqualTo(16).annotate({
            expected: "a value less than or equal to 16",
          }),
        ),
      ),
    ),
    vbrQuality: optionalKey(optionalRestJsonMember(AacVbrQuality)),
  }).annotate({ identifier: "AacSettings" }),
);

export type AacSettings = typeof AacSettings.Type;

export const Ac3Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(64000).annotate({
            expected: "a value greater than or equal to 64000",
          }),
          isLessThanOrEqualTo(640000).annotate({
            expected: "a value less than or equal to 640000",
          }),
        ),
      ),
    ),
    bitstreamMode: optionalKey(optionalRestJsonMember(Ac3BitstreamMode)),
    codingMode: optionalKey(optionalRestJsonMember(Ac3CodingMode)),
    dialnorm: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(31).annotate({
            expected: "a value less than or equal to 31",
          }),
        ),
      ),
    ),
    dynamicRangeCompressionLine: optionalKey(
      optionalRestJsonMember(Ac3DynamicRangeCompressionLine),
    ),
    dynamicRangeCompressionProfile: optionalKey(
      optionalRestJsonMember(Ac3DynamicRangeCompressionProfile),
    ),
    dynamicRangeCompressionRf: optionalKey(
      optionalRestJsonMember(Ac3DynamicRangeCompressionRf),
    ),
    lfeFilter: optionalKey(optionalRestJsonMember(Ac3LfeFilter)),
    metadataControl: optionalKey(optionalRestJsonMember(Ac3MetadataControl)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(48000).annotate({
            expected: "a value greater than or equal to 48000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Ac3Settings" }),
);

export type Ac3Settings = typeof Ac3Settings.Type;

export const Ac4Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(48000).annotate({
            expected: "a value greater than or equal to 48000",
          }),
          isLessThanOrEqualTo(768000).annotate({
            expected: "a value less than or equal to 768000",
          }),
        ),
      ),
    ),
    bitstreamMode: optionalKey(optionalRestJsonMember(Ac4BitstreamMode)),
    codingMode: optionalKey(optionalRestJsonMember(Ac4CodingMode)),
    dynamicRangeCompressionFlatPanelTv: optionalKey(
      optionalRestJsonMember(Ac4DynamicRangeCompressionDrcProfile),
    ),
    dynamicRangeCompressionHomeTheater: optionalKey(
      optionalRestJsonMember(Ac4DynamicRangeCompressionDrcProfile),
    ),
    dynamicRangeCompressionPortableHeadphones: optionalKey(
      optionalRestJsonMember(Ac4DynamicRangeCompressionDrcProfile),
    ),
    dynamicRangeCompressionPortableSpeakers: optionalKey(
      optionalRestJsonMember(Ac4DynamicRangeCompressionDrcProfile),
    ),
    loRoCenterMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    loRoSurroundMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ltRtCenterMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ltRtSurroundMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(48000).annotate({
            expected: "a value greater than or equal to 48000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
    stereoDownmix: optionalKey(optionalRestJsonMember(Ac4StereoDownmix)),
  }).annotate({ identifier: "Ac4Settings" }),
);

export type Ac4Settings = typeof Ac4Settings.Type;

export const DtsxSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(160000).annotate({
            expected: "a value greater than or equal to 160000",
          }),
          isLessThanOrEqualTo(448000).annotate({
            expected: "a value less than or equal to 448000",
          }),
        ),
      ),
    ),
    codingMode: optionalKey(optionalRestJsonMember(DtsxCodingMode)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(48000).annotate({
            expected: "a value greater than or equal to 48000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DtsxSettings" }),
);

export type DtsxSettings = typeof DtsxSettings.Type;

export const Eac3AtmosSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(384000).annotate({
            expected: "a value greater than or equal to 384000",
          }),
          isLessThanOrEqualTo(1024000).annotate({
            expected: "a value less than or equal to 1024000",
          }),
        ),
      ),
    ),
    bitstreamMode: optionalKey(optionalRestJsonMember(Eac3AtmosBitstreamMode)),
    codingMode: optionalKey(optionalRestJsonMember(Eac3AtmosCodingMode)),
    dialogueIntelligence: optionalKey(
      optionalRestJsonMember(Eac3AtmosDialogueIntelligence),
    ),
    downmixControl: optionalKey(
      optionalRestJsonMember(Eac3AtmosDownmixControl),
    ),
    dynamicRangeCompressionLine: optionalKey(
      optionalRestJsonMember(Eac3AtmosDynamicRangeCompressionLine),
    ),
    dynamicRangeCompressionRf: optionalKey(
      optionalRestJsonMember(Eac3AtmosDynamicRangeCompressionRf),
    ),
    dynamicRangeControl: optionalKey(
      optionalRestJsonMember(Eac3AtmosDynamicRangeControl),
    ),
    loRoCenterMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    loRoSurroundMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ltRtCenterMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ltRtSurroundMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    meteringMode: optionalKey(optionalRestJsonMember(Eac3AtmosMeteringMode)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(48000).annotate({
            expected: "a value greater than or equal to 48000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
    speechThreshold: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    stereoDownmix: optionalKey(optionalRestJsonMember(Eac3AtmosStereoDownmix)),
    surroundExMode: optionalKey(
      optionalRestJsonMember(Eac3AtmosSurroundExMode),
    ),
  }).annotate({ identifier: "Eac3AtmosSettings" }),
);

export type Eac3AtmosSettings = typeof Eac3AtmosSettings.Type;

export const Eac3Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    attenuationControl: optionalKey(
      optionalRestJsonMember(Eac3AttenuationControl),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32000).annotate({
            expected: "a value greater than or equal to 32000",
          }),
          isLessThanOrEqualTo(3024000).annotate({
            expected: "a value less than or equal to 3024000",
          }),
        ),
      ),
    ),
    bitstreamMode: optionalKey(optionalRestJsonMember(Eac3BitstreamMode)),
    codingMode: optionalKey(optionalRestJsonMember(Eac3CodingMode)),
    dcFilter: optionalKey(optionalRestJsonMember(Eac3DcFilter)),
    dialnorm: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(31).annotate({
            expected: "a value less than or equal to 31",
          }),
        ),
      ),
    ),
    dynamicRangeCompressionLine: optionalKey(
      optionalRestJsonMember(Eac3DynamicRangeCompressionLine),
    ),
    dynamicRangeCompressionRf: optionalKey(
      optionalRestJsonMember(Eac3DynamicRangeCompressionRf),
    ),
    lfeControl: optionalKey(optionalRestJsonMember(Eac3LfeControl)),
    lfeFilter: optionalKey(optionalRestJsonMember(Eac3LfeFilter)),
    loRoCenterMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    loRoSurroundMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ltRtCenterMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ltRtSurroundMixLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    metadataControl: optionalKey(optionalRestJsonMember(Eac3MetadataControl)),
    passthroughControl: optionalKey(
      optionalRestJsonMember(Eac3PassthroughControl),
    ),
    phaseControl: optionalKey(optionalRestJsonMember(Eac3PhaseControl)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(48000).annotate({
            expected: "a value greater than or equal to 48000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
    stereoDownmix: optionalKey(optionalRestJsonMember(Eac3StereoDownmix)),
    surroundExMode: optionalKey(optionalRestJsonMember(Eac3SurroundExMode)),
    surroundMode: optionalKey(optionalRestJsonMember(Eac3SurroundMode)),
  }).annotate({ identifier: "Eac3Settings" }),
);

export type Eac3Settings = typeof Eac3Settings.Type;

export const Mp2Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDescriptionMix: optionalKey(
      optionalRestJsonMember(Mp2AudioDescriptionMix),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32000).annotate({
            expected: "a value greater than or equal to 32000",
          }),
          isLessThanOrEqualTo(384000).annotate({
            expected: "a value less than or equal to 384000",
          }),
        ),
      ),
    ),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32000).annotate({
            expected: "a value greater than or equal to 32000",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Mp2Settings" }),
);

export type Mp2Settings = typeof Mp2Settings.Type;

export const Mp3Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(16000).annotate({
            expected: "a value greater than or equal to 16000",
          }),
          isLessThanOrEqualTo(320000).annotate({
            expected: "a value less than or equal to 320000",
          }),
        ),
      ),
    ),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    rateControlMode: optionalKey(optionalRestJsonMember(Mp3RateControlMode)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(22050).annotate({
            expected: "a value greater than or equal to 22050",
          }),
          isLessThanOrEqualTo(48000).annotate({
            expected: "a value less than or equal to 48000",
          }),
        ),
      ),
    ),
    vbrQuality: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(9).annotate({
            expected: "a value less than or equal to 9",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Mp3Settings" }),
);

export type Mp3Settings = typeof Mp3Settings.Type;

export const WavSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitDepth: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(16).annotate({
            expected: "a value greater than or equal to 16",
          }),
          isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
    ),
    channels: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(64).annotate({
            expected: "a value less than or equal to 64",
          }),
        ),
      ),
    ),
    format: optionalKey(optionalRestJsonMember(WavFormat)),
    sampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(8000).annotate({
            expected: "a value greater than or equal to 8000",
          }),
          isLessThanOrEqualTo(192000).annotate({
            expected: "a value less than or equal to 192000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WavSettings" }),
);

export type WavSettings = typeof WavSettings.Type;

export const ChannelMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputChannels: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputChannelMapping)),
    ),
  }).annotate({ identifier: "ChannelMapping" }),
);

export type ChannelMapping = typeof ChannelMapping.Type;

export const BurninDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alignment: optionalKey(optionalRestJsonMember(BurninSubtitleAlignment)),
    applyFontColor: optionalKey(
      optionalRestJsonMember(BurninSubtitleApplyFontColor),
    ),
    backgroundColor: optionalKey(
      optionalRestJsonMember(BurninSubtitleBackgroundColor),
    ),
    backgroundOpacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    fallbackFont: optionalKey(
      optionalRestJsonMember(BurninSubtitleFallbackFont),
    ),
    fontColor: optionalKey(optionalRestJsonMember(BurninSubtitleFontColor)),
    fontFileBold: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
    fontFileBoldItalic: optionalKey(optionalRestJsonMember(Schema_String)),
    fontFileItalic: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
    fontFileRegular: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
    fontOpacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    fontResolution: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(96).annotate({
            expected: "a value greater than or equal to 96",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    fontScript: optionalKey(optionalRestJsonMember(FontScript)),
    fontSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(96).annotate({
            expected: "a value less than or equal to 96",
          }),
        ),
      ),
    ),
    hexFontColor: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(8),
          schemaPattern_32,
        ),
      ),
    ),
    outlineColor: optionalKey(
      optionalRestJsonMember(BurninSubtitleOutlineColor),
    ),
    outlineSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    removeRubyReserveAttributes: optionalKey(
      optionalRestJsonMember(RemoveRubyReserveAttributes),
    ),
    shadowColor: optionalKey(optionalRestJsonMember(BurninSubtitleShadowColor)),
    shadowOpacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    shadowXOffset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    shadowYOffset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    stylePassthrough: optionalKey(
      optionalRestJsonMember(BurnInSubtitleStylePassthrough),
    ),
    teletextSpacing: optionalKey(
      optionalRestJsonMember(BurninSubtitleTeletextSpacing),
    ),
    xPosition: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    yPosition: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BurninDestinationSettings" }),
);

export type BurninDestinationSettings = typeof BurninDestinationSettings.Type;

export const DvbSubDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alignment: optionalKey(optionalRestJsonMember(DvbSubtitleAlignment)),
    applyFontColor: optionalKey(
      optionalRestJsonMember(DvbSubtitleApplyFontColor),
    ),
    backgroundColor: optionalKey(
      optionalRestJsonMember(DvbSubtitleBackgroundColor),
    ),
    backgroundOpacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    ddsHandling: optionalKey(optionalRestJsonMember(DvbddsHandling)),
    ddsXCoordinate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    ddsYCoordinate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    fallbackFont: optionalKey(
      optionalRestJsonMember(DvbSubSubtitleFallbackFont),
    ),
    fontColor: optionalKey(optionalRestJsonMember(DvbSubtitleFontColor)),
    fontFileBold: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
    fontFileBoldItalic: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
    fontFileItalic: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
    fontFileRegular: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_31)),
    ),
    fontOpacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    fontResolution: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(96).annotate({
            expected: "a value greater than or equal to 96",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    fontScript: optionalKey(optionalRestJsonMember(FontScript)),
    fontSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(96).annotate({
            expected: "a value less than or equal to 96",
          }),
        ),
      ),
    ),
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    hexFontColor: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(8),
          schemaPattern_32,
        ),
      ),
    ),
    outlineColor: optionalKey(optionalRestJsonMember(DvbSubtitleOutlineColor)),
    outlineSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    shadowColor: optionalKey(optionalRestJsonMember(DvbSubtitleShadowColor)),
    shadowOpacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    shadowXOffset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    shadowYOffset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    stylePassthrough: optionalKey(
      optionalRestJsonMember(DvbSubtitleStylePassthrough),
    ),
    subtitlingType: optionalKey(optionalRestJsonMember(DvbSubtitlingType)),
    teletextSpacing: optionalKey(
      optionalRestJsonMember(DvbSubtitleTeletextSpacing),
    ),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    xPosition: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    yPosition: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DvbSubDestinationSettings" }),
);

export type DvbSubDestinationSettings = typeof DvbSubDestinationSettings.Type;

export const ImscDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessibility: optionalKey(optionalRestJsonMember(ImscAccessibilitySubs)),
    stylePassthrough: optionalKey(optionalRestJsonMember(ImscStylePassthrough)),
  }).annotate({ identifier: "ImscDestinationSettings" }),
);

export type ImscDestinationSettings = typeof ImscDestinationSettings.Type;

export const SccDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    framerate: optionalKey(optionalRestJsonMember(SccDestinationFramerate)),
  }).annotate({ identifier: "SccDestinationSettings" }),
);

export type SccDestinationSettings = typeof SccDestinationSettings.Type;

export const SrtDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    stylePassthrough: optionalKey(optionalRestJsonMember(SrtStylePassthrough)),
  }).annotate({ identifier: "SrtDestinationSettings" }),
);

export type SrtDestinationSettings = typeof SrtDestinationSettings.Type;

export const TeletextDestinationSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      pageNumber: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(3),
            schemaPattern_33,
          ),
        ),
      ),
      pageTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(TeletextPageType)),
      ),
    }).annotate({ identifier: "TeletextDestinationSettings" }),
);

export type TeletextDestinationSettings =
  typeof TeletextDestinationSettings.Type;

export const TtmlDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    backgroundColor: optionalKey(optionalRestJsonMember(TtmlBackgroundColor)),
    backgroundOpacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    fontColor: optionalKey(optionalRestJsonMember(TtmlFontColor)),
    fontOpacity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    fontSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(96).annotate({
            expected: "a value less than or equal to 96",
          }),
        ),
      ),
    ),
    fontStyle: optionalKey(optionalRestJsonMember(TtmlFontStyle)),
    fontWeight: optionalKey(optionalRestJsonMember(TtmlFontWeight)),
    stylePassthrough: optionalKey(optionalRestJsonMember(TtmlStylePassthrough)),
    textDecoration: optionalKey(optionalRestJsonMember(TtmlTextDecoration)),
  }).annotate({ identifier: "TtmlDestinationSettings" }),
);

export type TtmlDestinationSettings = typeof TtmlDestinationSettings.Type;

export const WebvttDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessibility: optionalKey(optionalRestJsonMember(WebvttAccessibilitySubs)),
    stylePassthrough: optionalKey(
      optionalRestJsonMember(WebvttStylePassthrough),
    ),
  }).annotate({ identifier: "WebvttDestinationSettings" }),
);

export type WebvttDestinationSettings = typeof WebvttDestinationSettings.Type;

export const DvbSdtSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputSdt: optionalKey(optionalRestJsonMember(OutputSdt)),
    sdtInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(25).annotate({
            expected: "a value greater than or equal to 25",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    serviceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    serviceProviderName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "DvbSdtSettings" }),
);

export type DvbSdtSettings = typeof DvbSdtSettings.Type;

export const MxfXavcProfileSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    durationMode: optionalKey(optionalRestJsonMember(MxfXavcDurationMode)),
    maxAncDataSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MxfXavcProfileSettings" }),
);

export type MxfXavcProfileSettings = typeof MxfXavcProfileSettings.Type;

export const Av1Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adaptiveQuantization: optionalKey(
      optionalRestJsonMember(Av1AdaptiveQuantization),
    ),
    bitDepth: optionalKey(optionalRestJsonMember(Av1BitDepth)),
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    fastDecode: optionalKey(optionalRestJsonMember(Av1FastDecode)),
    filmGrainSynthesis: optionalKey(
      optionalRestJsonMember(Av1FilmGrainSynthesis),
    ),
    framerateControl: optionalKey(optionalRestJsonMember(Av1FramerateControl)),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(Av1FramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    gopSizeUnits: optionalKey(optionalRestJsonMember(Av1GopSizeUnits)),
    maxBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    numberBFramesBetweenReferenceFrames: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    perFrameMetrics: optionalKey(
      optionalRestJsonMember(Schema_Array(FrameMetricType)),
    ),
    qvbrSettings: optionalKey(optionalRestJsonMember(Av1QvbrSettings)),
    rateControlMode: optionalKey(optionalRestJsonMember(Av1RateControlMode)),
    sceneChangeDetect: optionalKey(
      optionalRestJsonMember(Av1SceneChangeDetect),
    ),
    slices: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(32).annotate({
            expected: "a value less than or equal to 32",
          }),
        ),
      ),
    ),
    slidingWindowMs: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(3000).annotate({
            expected: "a value less than or equal to 3000",
          }),
        ),
      ),
    ),
    slidingWindowPeakBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    spatialAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(Av1SpatialAdaptiveQuantization),
    ),
    temporalAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(Av1TemporalAdaptiveQuantization),
    ),
  }).annotate({ identifier: "Av1Settings" }),
);

export type Av1Settings = typeof Av1Settings.Type;

export const GifSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    framerateControl: optionalKey(optionalRestJsonMember(GifFramerateControl)),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(GifFramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "GifSettings" }),
);

export type GifSettings = typeof GifSettings.Type;

export const Mpeg2Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adaptiveQuantization: optionalKey(
      optionalRestJsonMember(Mpeg2AdaptiveQuantization),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(288000000).annotate({
            expected: "a value less than or equal to 288000000",
          }),
        ),
      ),
    ),
    codecLevel: optionalKey(optionalRestJsonMember(Mpeg2CodecLevel)),
    codecProfile: optionalKey(optionalRestJsonMember(Mpeg2CodecProfile)),
    dynamicSubGop: optionalKey(optionalRestJsonMember(Mpeg2DynamicSubGop)),
    framerateControl: optionalKey(
      optionalRestJsonMember(Mpeg2FramerateControl),
    ),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(Mpeg2FramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1001).annotate({
            expected: "a value less than or equal to 1001",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(24).annotate({
            expected: "a value greater than or equal to 24",
          }),
          isLessThanOrEqualTo(60000).annotate({
            expected: "a value less than or equal to 60000",
          }),
        ),
      ),
    ),
    gopClosedCadence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    gopSizeUnits: optionalKey(optionalRestJsonMember(Mpeg2GopSizeUnits)),
    hrdBufferFinalFillPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    hrdBufferInitialFillPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    hrdBufferSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(47185920).annotate({
            expected: "a value less than or equal to 47185920",
          }),
        ),
      ),
    ),
    interlaceMode: optionalKey(optionalRestJsonMember(Mpeg2InterlaceMode)),
    intraDcPrecision: optionalKey(
      optionalRestJsonMember(Mpeg2IntraDcPrecision),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(300000000).annotate({
            expected: "a value less than or equal to 300000000",
          }),
        ),
      ),
    ),
    minIInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
    numberBFramesBetweenReferenceFrames: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(7).annotate({
            expected: "a value less than or equal to 7",
          }),
        ),
      ),
    ),
    parControl: optionalKey(optionalRestJsonMember(Mpeg2ParControl)),
    parDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    parNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    perFrameMetrics: optionalKey(
      optionalRestJsonMember(Schema_Array(FrameMetricType)),
    ),
    qualityTuningLevel: optionalKey(
      optionalRestJsonMember(Mpeg2QualityTuningLevel),
    ),
    rateControlMode: optionalKey(optionalRestJsonMember(Mpeg2RateControlMode)),
    scanTypeConversionMode: optionalKey(
      optionalRestJsonMember(Mpeg2ScanTypeConversionMode),
    ),
    sceneChangeDetect: optionalKey(
      optionalRestJsonMember(Mpeg2SceneChangeDetect),
    ),
    slidingWindowMs: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(3000).annotate({
            expected: "a value less than or equal to 3000",
          }),
        ),
      ),
    ),
    slidingWindowPeakBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(300000000).annotate({
            expected: "a value less than or equal to 300000000",
          }),
        ),
      ),
    ),
    slowPal: optionalKey(optionalRestJsonMember(Mpeg2SlowPal)),
    softness: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
    ),
    spatialAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(Mpeg2SpatialAdaptiveQuantization),
    ),
    syntax: optionalKey(optionalRestJsonMember(Mpeg2Syntax)),
    telecine: optionalKey(optionalRestJsonMember(Mpeg2Telecine)),
    temporalAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(Mpeg2TemporalAdaptiveQuantization),
    ),
  }).annotate({ identifier: "Mpeg2Settings" }),
);

export type Mpeg2Settings = typeof Mpeg2Settings.Type;

export const PassthroughSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    frameControl: optionalKey(optionalRestJsonMember(FrameControl)),
    gopsPerSegment: optionalKey(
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
    segmentationMode: optionalKey(
      optionalRestJsonMember(PassthroughSegmentationMode),
    ),
    videoSelectorMode: optionalKey(optionalRestJsonMember(VideoSelectorMode)),
  }).annotate({ identifier: "PassthroughSettings" }),
);

export type PassthroughSettings = typeof PassthroughSettings.Type;

export const ProresSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    chromaSampling: optionalKey(optionalRestJsonMember(ProresChromaSampling)),
    codecProfile: optionalKey(optionalRestJsonMember(ProresCodecProfile)),
    framerateControl: optionalKey(
      optionalRestJsonMember(ProresFramerateControl),
    ),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(ProresFramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    interlaceMode: optionalKey(optionalRestJsonMember(ProresInterlaceMode)),
    parControl: optionalKey(optionalRestJsonMember(ProresParControl)),
    parDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    parNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    perFrameMetrics: optionalKey(
      optionalRestJsonMember(Schema_Array(FrameMetricType)),
    ),
    scanTypeConversionMode: optionalKey(
      optionalRestJsonMember(ProresScanTypeConversionMode),
    ),
    slowPal: optionalKey(optionalRestJsonMember(ProresSlowPal)),
    telecine: optionalKey(optionalRestJsonMember(ProresTelecine)),
  }).annotate({ identifier: "ProresSettings" }),
);

export type ProresSettings = typeof ProresSettings.Type;

export const UncompressedSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fourcc: optionalKey(optionalRestJsonMember(UncompressedFourcc)),
    framerateControl: optionalKey(
      optionalRestJsonMember(UncompressedFramerateControl),
    ),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(UncompressedFramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    interlaceMode: optionalKey(
      optionalRestJsonMember(UncompressedInterlaceMode),
    ),
    scanTypeConversionMode: optionalKey(
      optionalRestJsonMember(UncompressedScanTypeConversionMode),
    ),
    slowPal: optionalKey(optionalRestJsonMember(UncompressedSlowPal)),
    telecine: optionalKey(optionalRestJsonMember(UncompressedTelecine)),
  }).annotate({ identifier: "UncompressedSettings" }),
);

export type UncompressedSettings = typeof UncompressedSettings.Type;

export const Vc3Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    framerateControl: optionalKey(optionalRestJsonMember(Vc3FramerateControl)),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(Vc3FramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1001).annotate({
            expected: "a value less than or equal to 1001",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(24).annotate({
            expected: "a value greater than or equal to 24",
          }),
          isLessThanOrEqualTo(60000).annotate({
            expected: "a value less than or equal to 60000",
          }),
        ),
      ),
    ),
    interlaceMode: optionalKey(optionalRestJsonMember(Vc3InterlaceMode)),
    scanTypeConversionMode: optionalKey(
      optionalRestJsonMember(Vc3ScanTypeConversionMode),
    ),
    slowPal: optionalKey(optionalRestJsonMember(Vc3SlowPal)),
    telecine: optionalKey(optionalRestJsonMember(Vc3Telecine)),
    vc3Class: optionalKey(optionalRestJsonMember(Vc3Class)),
  }).annotate({ identifier: "Vc3Settings" }),
);

export type Vc3Settings = typeof Vc3Settings.Type;

export const Vp8Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    framerateControl: optionalKey(optionalRestJsonMember(Vp8FramerateControl)),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(Vp8FramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    hrdBufferSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(47185920).annotate({
            expected: "a value less than or equal to 47185920",
          }),
        ),
      ),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    parControl: optionalKey(optionalRestJsonMember(Vp8ParControl)),
    parDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    parNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    qualityTuningLevel: optionalKey(
      optionalRestJsonMember(Vp8QualityTuningLevel),
    ),
    rateControlMode: optionalKey(optionalRestJsonMember(Vp8RateControlMode)),
  }).annotate({ identifier: "Vp8Settings" }),
);

export type Vp8Settings = typeof Vp8Settings.Type;

export const Vp9Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(480000000).annotate({
            expected: "a value less than or equal to 480000000",
          }),
        ),
      ),
    ),
    framerateControl: optionalKey(optionalRestJsonMember(Vp9FramerateControl)),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(Vp9FramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    hrdBufferSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(47185920).annotate({
            expected: "a value less than or equal to 47185920",
          }),
        ),
      ),
    ),
    maxBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(480000000).annotate({
            expected: "a value less than or equal to 480000000",
          }),
        ),
      ),
    ),
    parControl: optionalKey(optionalRestJsonMember(Vp9ParControl)),
    parDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    parNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    qualityTuningLevel: optionalKey(
      optionalRestJsonMember(Vp9QualityTuningLevel),
    ),
    rateControlMode: optionalKey(optionalRestJsonMember(Vp9RateControlMode)),
  }).annotate({ identifier: "Vp9Settings" }),
);

export type Vp9Settings = typeof Vp9Settings.Type;

export const ColorCorrector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    brightness: optionalKey(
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
    clipLimits: optionalKey(optionalRestJsonMember(ClipLimits)),
    colorSpaceConversion: optionalKey(
      optionalRestJsonMember(ColorSpaceConversion),
    ),
    contrast: optionalKey(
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
    hdr10Metadata: optionalKey(optionalRestJsonMember(Hdr10Metadata)),
    hdrToSdrToneMapper: optionalKey(optionalRestJsonMember(HDRToSDRToneMapper)),
    hue: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-180).annotate({
            expected: "a value greater than or equal to -180",
          }),
          isLessThanOrEqualTo(180).annotate({
            expected: "a value less than or equal to 180",
          }),
        ),
      ),
    ),
    maxLuminance: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    sampleRangeConversion: optionalKey(
      optionalRestJsonMember(SampleRangeConversion),
    ),
    saturation: optionalKey(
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
    sdrReferenceWhiteLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ColorCorrector" }),
);

export type ColorCorrector = typeof ColorCorrector.Type;

export const Deinterlacer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    algorithm: optionalKey(optionalRestJsonMember(DeinterlaceAlgorithm)),
    control: optionalKey(optionalRestJsonMember(DeinterlacerControl)),
    mode: optionalKey(optionalRestJsonMember(DeinterlacerMode)),
  }).annotate({ identifier: "Deinterlacer" }),
);

export type Deinterlacer = typeof Deinterlacer.Type;

export const DolbyVision = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    compatibility: optionalKey(
      optionalRestJsonMember(DolbyVisionCompatibility),
    ),
    l6Metadata: optionalKey(optionalRestJsonMember(DolbyVisionLevel6Metadata)),
    l6Mode: optionalKey(optionalRestJsonMember(DolbyVisionLevel6Mode)),
    mapping: optionalKey(optionalRestJsonMember(DolbyVisionMapping)),
    profile: optionalKey(optionalRestJsonMember(DolbyVisionProfile)),
  }).annotate({ identifier: "DolbyVision" }),
);

export type DolbyVision = typeof DolbyVision.Type;

export const TimecodeBurnin = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fontSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(10).annotate({
            expected: "a value greater than or equal to 10",
          }),
          isLessThanOrEqualTo(48).annotate({
            expected: "a value less than or equal to 48",
          }),
        ),
      ),
    ),
    position: optionalKey(optionalRestJsonMember(TimecodeBurninPosition)),
    prefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_34)),
    ),
  }).annotate({ identifier: "TimecodeBurnin" }),
);

export type TimecodeBurnin = typeof TimecodeBurnin.Type;

export const AudioProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitDepth: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bitRate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    channelLayout: optionalKey(optionalRestJsonMember(Schema_String)),
    channels: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    frameRate: optionalKey(optionalRestJsonMember(FrameRate)),
    languageCode: optionalKey(optionalRestJsonMember(Schema_String)),
    objectCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sampleRate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AudioProperties" }),
);

export type AudioProperties = typeof AudioProperties.Type;

export const CmafImageBasedTrickPlaySettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      intervalCadence: optionalKey(optionalRestJsonMember(CmafIntervalCadence)),
      thumbnailHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      thumbnailInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      thumbnailWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8).annotate({
              expected: "a value greater than or equal to 8",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      tileHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2048).annotate({
              expected: "a value less than or equal to 2048",
            }),
          ),
        ),
      ),
      tileWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(512).annotate({
              expected: "a value less than or equal to 512",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "CmafImageBasedTrickPlaySettings" }),
);

export type CmafImageBasedTrickPlaySettings =
  typeof CmafImageBasedTrickPlaySettings.Type;

export const CmafImageBasedTrickPlayVariant = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      intervalCadence: optionalKey(optionalRestJsonMember(CmafIntervalCadence)),
      thumbnailHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      thumbnailInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      thumbnailWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8).annotate({
              expected: "a value greater than or equal to 8",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      tileHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2048).annotate({
              expected: "a value less than or equal to 2048",
            }),
          ),
        ),
      ),
      tileWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(512).annotate({
              expected: "a value less than or equal to 512",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "CmafImageBasedTrickPlayVariant" }),
);

export type CmafImageBasedTrickPlayVariant =
  typeof CmafImageBasedTrickPlayVariant.Type;

export const DashIsoImageBasedTrickPlaySettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      intervalCadence: optionalKey(
        optionalRestJsonMember(DashIsoIntervalCadence),
      ),
      thumbnailHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      thumbnailInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      thumbnailWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8).annotate({
              expected: "a value greater than or equal to 8",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      tileHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2048).annotate({
              expected: "a value less than or equal to 2048",
            }),
          ),
        ),
      ),
      tileWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(512).annotate({
              expected: "a value less than or equal to 512",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DashIsoImageBasedTrickPlaySettings" }),
  );

export type DashIsoImageBasedTrickPlaySettings =
  typeof DashIsoImageBasedTrickPlaySettings.Type;

export const DashIsoImageBasedTrickPlayVariant =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      intervalCadence: optionalKey(
        optionalRestJsonMember(DashIsoIntervalCadence),
      ),
      thumbnailHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      thumbnailInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      thumbnailWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8).annotate({
              expected: "a value greater than or equal to 8",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      tileHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2048).annotate({
              expected: "a value less than or equal to 2048",
            }),
          ),
        ),
      ),
      tileWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(512).annotate({
              expected: "a value less than or equal to 512",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "DashIsoImageBasedTrickPlayVariant" }),
  );

export type DashIsoImageBasedTrickPlayVariant =
  typeof DashIsoImageBasedTrickPlayVariant.Type;

export const HlsImageBasedTrickPlaySettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      intervalCadence: optionalKey(optionalRestJsonMember(HlsIntervalCadence)),
      thumbnailHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      thumbnailInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      thumbnailWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8).annotate({
              expected: "a value greater than or equal to 8",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      tileHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2048).annotate({
              expected: "a value less than or equal to 2048",
            }),
          ),
        ),
      ),
      tileWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(512).annotate({
              expected: "a value less than or equal to 512",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "HlsImageBasedTrickPlaySettings" }),
);

export type HlsImageBasedTrickPlaySettings =
  typeof HlsImageBasedTrickPlaySettings.Type;

export const HlsImageBasedTrickPlayVariant = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      intervalCadence: optionalKey(optionalRestJsonMember(HlsIntervalCadence)),
      thumbnailHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      thumbnailInterval: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      thumbnailWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(8).annotate({
              expected: "a value greater than or equal to 8",
            }),
            isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
      tileHeight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2048).annotate({
              expected: "a value less than or equal to 2048",
            }),
          ),
        ),
      ),
      tileWidth: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(512).annotate({
              expected: "a value less than or equal to 512",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "HlsImageBasedTrickPlayVariant" }),
);

export type HlsImageBasedTrickPlayVariant =
  typeof HlsImageBasedTrickPlayVariant.Type;

export const HlsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
    audioOnlyContainer: optionalKey(
      optionalRestJsonMember(HlsAudioOnlyContainer),
    ),
    audioRenditionSets: optionalKey(optionalRestJsonMember(Schema_String)),
    audioTrackType: optionalKey(optionalRestJsonMember(HlsAudioTrackType)),
    descriptiveVideoServiceFlag: optionalKey(
      optionalRestJsonMember(HlsDescriptiveVideoServiceFlag),
    ),
    iFrameOnlyManifest: optionalKey(
      optionalRestJsonMember(HlsIFrameOnlyManifest),
    ),
    segmentModifier: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "HlsSettings" }),
);

export type HlsSettings = typeof HlsSettings.Type;

export const AvcIntraUhdSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    qualityTuningLevel: optionalKey(
      optionalRestJsonMember(AvcIntraUhdQualityTuningLevel),
    ),
  }).annotate({ identifier: "AvcIntraUhdSettings" }),
);

export type AvcIntraUhdSettings = typeof AvcIntraUhdSettings.Type;

export const BandwidthReductionFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sharpening: optionalKey(
      optionalRestJsonMember(BandwidthReductionFilterSharpening),
    ),
    strength: optionalKey(
      optionalRestJsonMember(BandwidthReductionFilterStrength),
    ),
  }).annotate({ identifier: "BandwidthReductionFilter" }),
);

export type BandwidthReductionFilter = typeof BandwidthReductionFilter.Type;

export const Xavc4kIntraCbgProfileSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      xavcClass: optionalKey(
        optionalRestJsonMember(Xavc4kIntraCbgProfileClass),
      ),
    }).annotate({ identifier: "Xavc4kIntraCbgProfileSettings" }),
);

export type Xavc4kIntraCbgProfileSettings =
  typeof Xavc4kIntraCbgProfileSettings.Type;

export const Xavc4kIntraVbrProfileSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      xavcClass: optionalKey(
        optionalRestJsonMember(Xavc4kIntraVbrProfileClass),
      ),
    }).annotate({ identifier: "Xavc4kIntraVbrProfileSettings" }),
);

export type Xavc4kIntraVbrProfileSettings =
  typeof Xavc4kIntraVbrProfileSettings.Type;

export const Xavc4kProfileSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrateClass: optionalKey(
      optionalRestJsonMember(Xavc4kProfileBitrateClass),
    ),
    codecProfile: optionalKey(
      optionalRestJsonMember(Xavc4kProfileCodecProfile),
    ),
    flickerAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(XavcFlickerAdaptiveQuantization),
    ),
    gopBReference: optionalKey(optionalRestJsonMember(XavcGopBReference)),
    gopClosedCadence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    hrdBufferSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    qualityTuningLevel: optionalKey(
      optionalRestJsonMember(Xavc4kProfileQualityTuningLevel),
    ),
    slices: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(8).annotate({
            expected: "a value greater than or equal to 8",
          }),
          isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Xavc4kProfileSettings" }),
);

export type Xavc4kProfileSettings = typeof Xavc4kProfileSettings.Type;

export const XavcHdIntraCbgProfileSettings = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      interlaceMode: optionalKey(optionalRestJsonMember(XavcInterlaceMode)),
      xavcClass: optionalKey(
        optionalRestJsonMember(XavcHdIntraCbgProfileClass),
      ),
    }).annotate({ identifier: "XavcHdIntraCbgProfileSettings" }),
);

export type XavcHdIntraCbgProfileSettings =
  typeof XavcHdIntraCbgProfileSettings.Type;

export const XavcHdProfileSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitrateClass: optionalKey(
      optionalRestJsonMember(XavcHdProfileBitrateClass),
    ),
    flickerAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(XavcFlickerAdaptiveQuantization),
    ),
    gopBReference: optionalKey(optionalRestJsonMember(XavcGopBReference)),
    gopClosedCadence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    hrdBufferSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    interlaceMode: optionalKey(optionalRestJsonMember(XavcInterlaceMode)),
    qualityTuningLevel: optionalKey(
      optionalRestJsonMember(XavcHdProfileQualityTuningLevel),
    ),
    slices: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(4).annotate({
            expected: "a value greater than or equal to 4",
          }),
          isLessThanOrEqualTo(12).annotate({
            expected: "a value less than or equal to 12",
          }),
        ),
      ),
    ),
    telecine: optionalKey(optionalRestJsonMember(XavcHdProfileTelecine)),
  }).annotate({ identifier: "XavcHdProfileSettings" }),
);

export type XavcHdProfileSettings = typeof XavcHdProfileSettings.Type;

export const NoiseReducerTemporalFilterSettings =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      aggressiveMode: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(4).annotate({
              expected: "a value less than or equal to 4",
            }),
          ),
        ),
      ),
      postTemporalSharpening: optionalKey(
        optionalRestJsonMember(NoiseFilterPostTemporalSharpening),
      ),
      postTemporalSharpeningStrength: optionalKey(
        optionalRestJsonMember(NoiseFilterPostTemporalSharpeningStrength),
      ),
      speed: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(3).annotate({
              expected: "a value less than or equal to 3",
            }),
          ),
        ),
      ),
      strength: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(16).annotate({
              expected: "a value less than or equal to 16",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "NoiseReducerTemporalFilterSettings" }),
  );

export type NoiseReducerTemporalFilterSettings =
  typeof NoiseReducerTemporalFilterSettings.Type;

export const NexGuardFileMarkerSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    license: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(100000)),
      ),
    ),
    payload: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(4194303).annotate({
            expected: "a value less than or equal to 4194303",
          }),
        ),
      ),
    ),
    preset: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    strength: optionalKey(optionalRestJsonMember(WatermarkingStrength)),
  }).annotate({ identifier: "NexGuardFileMarkerSettings" }),
);

export type NexGuardFileMarkerSettings = typeof NexGuardFileMarkerSettings.Type;

export const HdrMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentLightLevel: optionalKey(optionalRestJsonMember(ContentLightLevel)),
    masteringDisplayColorVolume: optionalKey(
      optionalRestJsonMember(MasteringDisplayColorVolume),
    ),
  }).annotate({ identifier: "HdrMetadata" }),
);

export type HdrMetadata = typeof HdrMetadata.Type;

export const AncillarySourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    convert608To708: optionalKey(
      optionalRestJsonMember(AncillaryConvert608To708),
    ),
    sourceAncillaryChannelNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
    ),
    terminateCaptions: optionalKey(
      optionalRestJsonMember(AncillaryTerminateCaptions),
    ),
  }).annotate({ identifier: "AncillarySourceSettings" }),
);

export type AncillarySourceSettings = typeof AncillarySourceSettings.Type;

export const EmbeddedSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    convert608To708: optionalKey(
      optionalRestJsonMember(EmbeddedConvert608To708),
    ),
    source608ChannelNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(4).annotate({
            expected: "a value less than or equal to 4",
          }),
        ),
      ),
    ),
    source608TrackNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    terminateCaptions: optionalKey(
      optionalRestJsonMember(EmbeddedTerminateCaptions),
    ),
  }).annotate({ identifier: "EmbeddedSourceSettings" }),
);

export type EmbeddedSourceSettings = typeof EmbeddedSourceSettings.Type;

export const FileSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    byteRateLimit: optionalKey(
      optionalRestJsonMember(CaptionSourceByteRateLimit),
    ),
    convert608To708: optionalKey(
      optionalRestJsonMember(FileSourceConvert608To708),
    ),
    convertPaintToPop: optionalKey(
      optionalRestJsonMember(CaptionSourceConvertPaintOnToPopOn),
    ),
    framerate: optionalKey(optionalRestJsonMember(CaptionSourceFramerate)),
    sourceFile: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(14), schemaPattern_36),
      ),
    ),
    timeDelta: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    timeDeltaUnits: optionalKey(
      optionalRestJsonMember(FileSourceTimeDeltaUnits),
    ),
    upconvertSTLToTeletext: optionalKey(
      optionalRestJsonMember(CaptionSourceUpconvertSTLToTeletext),
    ),
  }).annotate({ identifier: "FileSourceSettings" }),
);

export type FileSourceSettings = typeof FileSourceSettings.Type;

export const AllowedRenditionSize = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
    required: optionalKey(optionalRestJsonMember(RequiredFlag)),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AllowedRenditionSize" }),
);

export type AllowedRenditionSize = typeof AllowedRenditionSize.Type;

export const DolbyVisionMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    baseLayer: optionalKey(optionalRestJsonMember(DolbyVisionPresence)),
    enhancementLayer: optionalKey(optionalRestJsonMember(DolbyVisionPresence)),
    level: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    profile: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    rpu: optionalKey(optionalRestJsonMember(DolbyVisionPresence)),
  }).annotate({ identifier: "DolbyVisionMetadata" }),
);

export type DolbyVisionMetadata = typeof DolbyVisionMetadata.Type;

export const S3DestinationAccessControl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cannedAcl: optionalKey(optionalRestJsonMember(S3ObjectCannedAcl)),
  }).annotate({ identifier: "S3DestinationAccessControl" }),
);

export type S3DestinationAccessControl = typeof S3DestinationAccessControl.Type;

export const S3EncryptionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionType: optionalKey(
      optionalRestJsonMember(S3ServerSideEncryptionType),
    ),
    kmsEncryptionContext: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_22)),
    ),
    kmsKeyArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_44)),
    ),
  }).annotate({ identifier: "S3EncryptionSettings" }),
);

export type S3EncryptionSettings = typeof S3EncryptionSettings.Type;

export const EncryptionContractConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      spekeAudioPreset: optionalKey(optionalRestJsonMember(PresetSpeke20Audio)),
      spekeVideoPreset: optionalKey(optionalRestJsonMember(PresetSpeke20Video)),
    }).annotate({ identifier: "EncryptionContractConfiguration" }),
);

export type EncryptionContractConfiguration =
  typeof EncryptionContractConfiguration.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceTags: optionalKey(optionalRestJsonMember(ResourceTags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const CreateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    concurrentJobs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    maximumConcurrentFeeds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    name: Schema_String,
    pricingPlan: optionalKey(optionalRestJsonMember(PricingPlan)),
    reservationPlanSettings: optionalKey(
      optionalRestJsonMember(ReservationPlanSettings),
    ),
    status: optionalKey(optionalRestJsonMember(QueueStatus)),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateQueueRequest = typeof CreateQueueRequest.Type;

export const UpdateQueueRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    concurrentJobs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    maximumConcurrentFeeds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Name: Schema_String,
    reservationPlanSettings: optionalKey(
      optionalRestJsonMember(ReservationPlanSettings),
    ),
    status: optionalKey(optionalRestJsonMember(QueueStatus)),
  }),
);

export type UpdateQueueRequest = typeof UpdateQueueRequest.Type;

export const GetPolicyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policy: optionalKey(optionalRestJsonMember(Policy)),
  }),
);

export type GetPolicyResponseContent = typeof GetPolicyResponseContent.Type;

export const PutPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policy: Policy,
  }),
);

export type PutPolicyRequest = typeof PutPolicyRequest.Type;

export const PutPolicyResponseContent = GetPolicyResponseContent;

export type PutPolicyResponseContent = typeof PutPolicyResponseContent.Type;

export const StartJobsQueryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterList: optionalKey(
      optionalRestJsonMember(Schema_Array(JobsQueryFilter)),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    order: optionalKey(optionalRestJsonMember(Order)),
  }),
);

export type StartJobsQueryRequest = typeof StartJobsQueryRequest.Type;

export const Queue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    concurrentJobs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    lastUpdated: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maximumConcurrentFeeds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    name: Schema_String,
    pricingPlan: optionalKey(optionalRestJsonMember(PricingPlan)),
    progressingJobsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    reservationPlan: optionalKey(optionalRestJsonMember(ReservationPlan)),
    serviceOverrides: optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceOverride)),
    ),
    status: optionalKey(optionalRestJsonMember(QueueStatus)),
    submittedJobsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    type: optionalKey(optionalRestJsonMember(Type)),
  }).annotate({ identifier: "Queue" }),
);

export type Queue = typeof Queue.Type;

export const ElementalInferenceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      features: optionalKey(
        optionalRestJsonMember(Schema_Array(ElementalInferenceFeature)),
      ),
      feeds: optionalKey(
        optionalRestJsonMember(Schema_Array(ElementalInferenceFeed)),
      ),
    }).annotate({ identifier: "ElementalInferenceConfiguration" }),
);

export type ElementalInferenceConfiguration =
  typeof ElementalInferenceConfiguration.Type;

export const OutputGroupDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    outputDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputDetail)),
    ),
  }).annotate({ identifier: "OutputGroupDetail" }),
);

export type OutputGroupDetail = typeof OutputGroupDetail.Type;

export const __mapOfDynamicAudioSelector = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, DynamicAudioSelector).check(
      isPropertyNames(Schema_String).annotate({
        identifier: "__mapOfDynamicAudioSelector",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type __mapOfDynamicAudioSelector =
  typeof __mapOfDynamicAudioSelector.Type;

export const VideoOverlayTransition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endPosition: optionalKey(optionalRestJsonMember(VideoOverlayPosition)),
    endTimecode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    startTimecode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
  }).annotate({ identifier: "VideoOverlayTransition" }),
);

export type VideoOverlayTransition = typeof VideoOverlayTransition.Type;

export const AudioCodecSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aacSettings: optionalKey(optionalRestJsonMember(AacSettings)),
    ac3Settings: optionalKey(optionalRestJsonMember(Ac3Settings)),
    ac4Settings: optionalKey(optionalRestJsonMember(Ac4Settings)),
    aiffSettings: optionalKey(optionalRestJsonMember(AiffSettings)),
    codec: optionalKey(optionalRestJsonMember(AudioCodec)),
    dtscSettings: optionalKey(optionalRestJsonMember(DtscSettings)),
    dtsxSettings: optionalKey(optionalRestJsonMember(DtsxSettings)),
    eac3AtmosSettings: optionalKey(optionalRestJsonMember(Eac3AtmosSettings)),
    eac3Settings: optionalKey(optionalRestJsonMember(Eac3Settings)),
    flacSettings: optionalKey(optionalRestJsonMember(FlacSettings)),
    mp2Settings: optionalKey(optionalRestJsonMember(Mp2Settings)),
    mp3Settings: optionalKey(optionalRestJsonMember(Mp3Settings)),
    opusSettings: optionalKey(optionalRestJsonMember(OpusSettings)),
    vorbisSettings: optionalKey(optionalRestJsonMember(VorbisSettings)),
    wavSettings: optionalKey(optionalRestJsonMember(WavSettings)),
  }).annotate({ identifier: "AudioCodecSettings" }),
);

export type AudioCodecSettings = typeof AudioCodecSettings.Type;

export const RemixSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDescriptionAudioChannel: optionalKey(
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
    audioDescriptionDataChannel: optionalKey(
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
    channelMapping: optionalKey(optionalRestJsonMember(ChannelMapping)),
    channelsIn: optionalKey(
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
    channelsOut: optionalKey(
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
  }).annotate({ identifier: "RemixSettings" }),
);

export type RemixSettings = typeof RemixSettings.Type;

export const CaptionDestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    burninDestinationSettings: optionalKey(
      optionalRestJsonMember(BurninDestinationSettings),
    ),
    destinationType: optionalKey(
      optionalRestJsonMember(CaptionDestinationType),
    ),
    dvbSubDestinationSettings: optionalKey(
      optionalRestJsonMember(DvbSubDestinationSettings),
    ),
    embeddedDestinationSettings: optionalKey(
      optionalRestJsonMember(EmbeddedDestinationSettings),
    ),
    imscDestinationSettings: optionalKey(
      optionalRestJsonMember(ImscDestinationSettings),
    ),
    sccDestinationSettings: optionalKey(
      optionalRestJsonMember(SccDestinationSettings),
    ),
    srtDestinationSettings: optionalKey(
      optionalRestJsonMember(SrtDestinationSettings),
    ),
    teletextDestinationSettings: optionalKey(
      optionalRestJsonMember(TeletextDestinationSettings),
    ),
    ttmlDestinationSettings: optionalKey(
      optionalRestJsonMember(TtmlDestinationSettings),
    ),
    webvttDestinationSettings: optionalKey(
      optionalRestJsonMember(WebvttDestinationSettings),
    ),
  }).annotate({ identifier: "CaptionDestinationSettings" }),
);

export type CaptionDestinationSettings = typeof CaptionDestinationSettings.Type;

export const M2tsSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioBufferModel: optionalKey(optionalRestJsonMember(M2tsAudioBufferModel)),
    audioDuration: optionalKey(optionalRestJsonMember(M2tsAudioDuration)),
    audioFramesPerPes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    audioPids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(32).annotate({
              expected: "a value greater than or equal to 32",
            }),
            isLessThanOrEqualTo(8182).annotate({
              expected: "a value less than or equal to 8182",
            }),
          ),
        ),
      ),
    ),
    audioPtsOffsetDelta: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-10000).annotate({
            expected: "a value greater than or equal to -10000",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    bufferModel: optionalKey(optionalRestJsonMember(M2tsBufferModel)),
    dataPTSControl: optionalKey(optionalRestJsonMember(M2tsDataPtsControl)),
    dvbNitSettings: optionalKey(optionalRestJsonMember(DvbNitSettings)),
    dvbSdtSettings: optionalKey(optionalRestJsonMember(DvbSdtSettings)),
    dvbSubPids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(32).annotate({
              expected: "a value greater than or equal to 32",
            }),
            isLessThanOrEqualTo(8182).annotate({
              expected: "a value less than or equal to 8182",
            }),
          ),
        ),
      ),
    ),
    dvbTdtSettings: optionalKey(optionalRestJsonMember(DvbTdtSettings)),
    dvbTeletextPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    ebpAudioInterval: optionalKey(optionalRestJsonMember(M2tsEbpAudioInterval)),
    ebpPlacement: optionalKey(optionalRestJsonMember(M2tsEbpPlacement)),
    esRateInPes: optionalKey(optionalRestJsonMember(M2tsEsRateInPes)),
    forceTsVideoEbpOrder: optionalKey(
      optionalRestJsonMember(M2tsForceTsVideoEbpOrder),
    ),
    fragmentTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    klvMetadata: optionalKey(optionalRestJsonMember(M2tsKlvMetadata)),
    maxPcrInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    minEbpInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    nielsenId3: optionalKey(optionalRestJsonMember(M2tsNielsenId3)),
    nullPacketBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    patInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    pcrControl: optionalKey(optionalRestJsonMember(M2tsPcrControl)),
    pcrPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    pmtInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    pmtPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    preventBufferUnderflow: optionalKey(
      optionalRestJsonMember(M2tsPreventBufferUnderflow),
    ),
    privateMetadataPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    programNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    ptsOffset: optionalKey(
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
    ptsOffsetMode: optionalKey(optionalRestJsonMember(TsPtsOffset)),
    rateMode: optionalKey(optionalRestJsonMember(M2tsRateMode)),
    scte35Esam: optionalKey(optionalRestJsonMember(M2tsScte35Esam)),
    scte35Pid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    scte35Source: optionalKey(optionalRestJsonMember(M2tsScte35Source)),
    segmentationMarkers: optionalKey(
      optionalRestJsonMember(M2tsSegmentationMarkers),
    ),
    segmentationStyle: optionalKey(
      optionalRestJsonMember(M2tsSegmentationStyle),
    ),
    segmentationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    timedMetadataPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
    transportStreamId: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    videoPid: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8182).annotate({
            expected: "a value less than or equal to 8182",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "M2tsSettings" }),
);

export type M2tsSettings = typeof M2tsSettings.Type;

export const MxfSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    afdSignaling: optionalKey(optionalRestJsonMember(MxfAfdSignaling)),
    profile: optionalKey(optionalRestJsonMember(MxfProfile)),
    uncompressedAudioWrapping: optionalKey(
      optionalRestJsonMember(MxfUncompressedAudioWrapping),
    ),
    xavcProfileSettings: optionalKey(
      optionalRestJsonMember(MxfXavcProfileSettings),
    ),
  }).annotate({ identifier: "MxfSettings" }),
);

export type MxfSettings = typeof MxfSettings.Type;

export const OutputSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hlsSettings: optionalKey(optionalRestJsonMember(HlsSettings)),
  }).annotate({ identifier: "OutputSettings" }),
);

export type OutputSettings = typeof OutputSettings.Type;

export const AvcIntraSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    avcIntraClass: optionalKey(optionalRestJsonMember(AvcIntraClass)),
    avcIntraUhdSettings: optionalKey(
      optionalRestJsonMember(AvcIntraUhdSettings),
    ),
    framerateControl: optionalKey(
      optionalRestJsonMember(AvcIntraFramerateControl),
    ),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(AvcIntraFramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1001).annotate({
            expected: "a value less than or equal to 1001",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(24).annotate({
            expected: "a value greater than or equal to 24",
          }),
          isLessThanOrEqualTo(60000).annotate({
            expected: "a value less than or equal to 60000",
          }),
        ),
      ),
    ),
    interlaceMode: optionalKey(optionalRestJsonMember(AvcIntraInterlaceMode)),
    perFrameMetrics: optionalKey(
      optionalRestJsonMember(Schema_Array(FrameMetricType)),
    ),
    scanTypeConversionMode: optionalKey(
      optionalRestJsonMember(AvcIntraScanTypeConversionMode),
    ),
    slowPal: optionalKey(optionalRestJsonMember(AvcIntraSlowPal)),
    telecine: optionalKey(optionalRestJsonMember(AvcIntraTelecine)),
  }).annotate({ identifier: "AvcIntraSettings" }),
);

export type AvcIntraSettings = typeof AvcIntraSettings.Type;

export const H264Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adaptiveQuantization: optionalKey(
      optionalRestJsonMember(H264AdaptiveQuantization),
    ),
    bandwidthReductionFilter: optionalKey(
      optionalRestJsonMember(BandwidthReductionFilter),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    codecLevel: optionalKey(optionalRestJsonMember(H264CodecLevel)),
    codecProfile: optionalKey(optionalRestJsonMember(H264CodecProfile)),
    dynamicSubGop: optionalKey(optionalRestJsonMember(H264DynamicSubGop)),
    endOfStreamMarkers: optionalKey(
      optionalRestJsonMember(H264EndOfStreamMarkers),
    ),
    entropyEncoding: optionalKey(optionalRestJsonMember(H264EntropyEncoding)),
    explicitWeightedPrediction: optionalKey(
      optionalRestJsonMember(H264ExplicitWeightedPrediction),
    ),
    fieldEncoding: optionalKey(optionalRestJsonMember(H264FieldEncoding)),
    flickerAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(H264FlickerAdaptiveQuantization),
    ),
    framerateControl: optionalKey(optionalRestJsonMember(H264FramerateControl)),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(H264FramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    gopBReference: optionalKey(optionalRestJsonMember(H264GopBReference)),
    gopClosedCadence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    gopSizeUnits: optionalKey(optionalRestJsonMember(H264GopSizeUnits)),
    hrdBufferFinalFillPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    hrdBufferInitialFillPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    hrdBufferSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    interlaceMode: optionalKey(optionalRestJsonMember(H264InterlaceMode)),
    maxBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    minIInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
    numberBFramesBetweenReferenceFrames: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(7).annotate({
            expected: "a value less than or equal to 7",
          }),
        ),
      ),
    ),
    numberReferenceFrames: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
    ),
    parControl: optionalKey(optionalRestJsonMember(H264ParControl)),
    parDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    parNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    perFrameMetrics: optionalKey(
      optionalRestJsonMember(Schema_Array(FrameMetricType)),
    ),
    qualityTuningLevel: optionalKey(
      optionalRestJsonMember(H264QualityTuningLevel),
    ),
    qvbrSettings: optionalKey(optionalRestJsonMember(H264QvbrSettings)),
    rateControlMode: optionalKey(optionalRestJsonMember(H264RateControlMode)),
    repeatPps: optionalKey(optionalRestJsonMember(H264RepeatPps)),
    saliencyAwareEncoding: optionalKey(
      optionalRestJsonMember(H264SaliencyAwareEncoding),
    ),
    scanTypeConversionMode: optionalKey(
      optionalRestJsonMember(H264ScanTypeConversionMode),
    ),
    sceneChangeDetect: optionalKey(
      optionalRestJsonMember(H264SceneChangeDetect),
    ),
    slices: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(32).annotate({
            expected: "a value less than or equal to 32",
          }),
        ),
      ),
    ),
    slidingWindowMs: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(3000).annotate({
            expected: "a value less than or equal to 3000",
          }),
        ),
      ),
    ),
    slidingWindowPeakBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1152000000).annotate({
            expected: "a value less than or equal to 1152000000",
          }),
        ),
      ),
    ),
    slowPal: optionalKey(optionalRestJsonMember(H264SlowPal)),
    softness: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
    ),
    spatialAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(H264SpatialAdaptiveQuantization),
    ),
    syntax: optionalKey(optionalRestJsonMember(H264Syntax)),
    telecine: optionalKey(optionalRestJsonMember(H264Telecine)),
    temporalAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(H264TemporalAdaptiveQuantization),
    ),
    unregisteredSeiTimecode: optionalKey(
      optionalRestJsonMember(H264UnregisteredSeiTimecode),
    ),
    writeMp4PackagingType: optionalKey(
      optionalRestJsonMember(H264WriteMp4PackagingType),
    ),
  }).annotate({ identifier: "H264Settings" }),
);

export type H264Settings = typeof H264Settings.Type;

export const H265Settings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adaptiveQuantization: optionalKey(
      optionalRestJsonMember(H265AdaptiveQuantization),
    ),
    alternateTransferFunctionSei: optionalKey(
      optionalRestJsonMember(H265AlternateTransferFunctionSei),
    ),
    bandwidthReductionFilter: optionalKey(
      optionalRestJsonMember(BandwidthReductionFilter),
    ),
    bitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1466400000).annotate({
            expected: "a value less than or equal to 1466400000",
          }),
        ),
      ),
    ),
    codecLevel: optionalKey(optionalRestJsonMember(H265CodecLevel)),
    codecProfile: optionalKey(optionalRestJsonMember(H265CodecProfile)),
    deblocking: optionalKey(optionalRestJsonMember(H265Deblocking)),
    dynamicSubGop: optionalKey(optionalRestJsonMember(H265DynamicSubGop)),
    endOfStreamMarkers: optionalKey(
      optionalRestJsonMember(H265EndOfStreamMarkers),
    ),
    flickerAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(H265FlickerAdaptiveQuantization),
    ),
    framerateControl: optionalKey(optionalRestJsonMember(H265FramerateControl)),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(H265FramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    gopBReference: optionalKey(optionalRestJsonMember(H265GopBReference)),
    gopClosedCadence: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    gopSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    gopSizeUnits: optionalKey(optionalRestJsonMember(H265GopSizeUnits)),
    hrdBufferFinalFillPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    hrdBufferInitialFillPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    hrdBufferSize: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1466400000).annotate({
            expected: "a value less than or equal to 1466400000",
          }),
        ),
      ),
    ),
    interlaceMode: optionalKey(optionalRestJsonMember(H265InterlaceMode)),
    maxBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1466400000).annotate({
            expected: "a value less than or equal to 1466400000",
          }),
        ),
      ),
    ),
    minIInterval: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
    mvOverPictureBoundaries: optionalKey(
      optionalRestJsonMember(H265MvOverPictureBoundaries),
    ),
    mvTemporalPredictor: optionalKey(
      optionalRestJsonMember(H265MvTemporalPredictor),
    ),
    numberBFramesBetweenReferenceFrames: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(7).annotate({
            expected: "a value less than or equal to 7",
          }),
        ),
      ),
    ),
    numberReferenceFrames: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(6).annotate({
            expected: "a value less than or equal to 6",
          }),
        ),
      ),
    ),
    parControl: optionalKey(optionalRestJsonMember(H265ParControl)),
    parDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    parNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    perFrameMetrics: optionalKey(
      optionalRestJsonMember(Schema_Array(FrameMetricType)),
    ),
    qualityTuningLevel: optionalKey(
      optionalRestJsonMember(H265QualityTuningLevel),
    ),
    qvbrSettings: optionalKey(optionalRestJsonMember(H265QvbrSettings)),
    rateControlMode: optionalKey(optionalRestJsonMember(H265RateControlMode)),
    sampleAdaptiveOffsetFilterMode: optionalKey(
      optionalRestJsonMember(H265SampleAdaptiveOffsetFilterMode),
    ),
    scanTypeConversionMode: optionalKey(
      optionalRestJsonMember(H265ScanTypeConversionMode),
    ),
    sceneChangeDetect: optionalKey(
      optionalRestJsonMember(H265SceneChangeDetect),
    ),
    slices: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(32).annotate({
            expected: "a value less than or equal to 32",
          }),
        ),
      ),
    ),
    slidingWindowMs: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(3000).annotate({
            expected: "a value less than or equal to 3000",
          }),
        ),
      ),
    ),
    slidingWindowPeakBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1000).annotate({
            expected: "a value greater than or equal to 1000",
          }),
          isLessThanOrEqualTo(1466400000).annotate({
            expected: "a value less than or equal to 1466400000",
          }),
        ),
      ),
    ),
    slowPal: optionalKey(optionalRestJsonMember(H265SlowPal)),
    spatialAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(H265SpatialAdaptiveQuantization),
    ),
    telecine: optionalKey(optionalRestJsonMember(H265Telecine)),
    temporalAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(H265TemporalAdaptiveQuantization),
    ),
    temporalIds: optionalKey(optionalRestJsonMember(H265TemporalIds)),
    tileHeight: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(64).annotate({
            expected: "a value greater than or equal to 64",
          }),
          isLessThanOrEqualTo(2160).annotate({
            expected: "a value less than or equal to 2160",
          }),
        ),
      ),
    ),
    tilePadding: optionalKey(optionalRestJsonMember(H265TilePadding)),
    tileWidth: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(256).annotate({
            expected: "a value greater than or equal to 256",
          }),
          isLessThanOrEqualTo(3840).annotate({
            expected: "a value less than or equal to 3840",
          }),
        ),
      ),
    ),
    tiles: optionalKey(optionalRestJsonMember(H265Tiles)),
    treeBlockSize: optionalKey(optionalRestJsonMember(H265TreeBlockSize)),
    unregisteredSeiTimecode: optionalKey(
      optionalRestJsonMember(H265UnregisteredSeiTimecode),
    ),
    writeMp4PackagingType: optionalKey(
      optionalRestJsonMember(H265WriteMp4PackagingType),
    ),
  }).annotate({ identifier: "H265Settings" }),
);

export type H265Settings = typeof H265Settings.Type;

export const XavcSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adaptiveQuantization: optionalKey(
      optionalRestJsonMember(XavcAdaptiveQuantization),
    ),
    entropyEncoding: optionalKey(optionalRestJsonMember(XavcEntropyEncoding)),
    framerateControl: optionalKey(optionalRestJsonMember(XavcFramerateControl)),
    framerateConversionAlgorithm: optionalKey(
      optionalRestJsonMember(XavcFramerateConversionAlgorithm),
    ),
    framerateDenominator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1001).annotate({
            expected: "a value less than or equal to 1001",
          }),
        ),
      ),
    ),
    framerateNumerator: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(24).annotate({
            expected: "a value greater than or equal to 24",
          }),
          isLessThanOrEqualTo(60000).annotate({
            expected: "a value less than or equal to 60000",
          }),
        ),
      ),
    ),
    perFrameMetrics: optionalKey(
      optionalRestJsonMember(Schema_Array(FrameMetricType)),
    ),
    profile: optionalKey(optionalRestJsonMember(XavcProfile)),
    slowPal: optionalKey(optionalRestJsonMember(XavcSlowPal)),
    softness: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
    ),
    spatialAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(XavcSpatialAdaptiveQuantization),
    ),
    temporalAdaptiveQuantization: optionalKey(
      optionalRestJsonMember(XavcTemporalAdaptiveQuantization),
    ),
    xavc4kIntraCbgProfileSettings: optionalKey(
      optionalRestJsonMember(Xavc4kIntraCbgProfileSettings),
    ),
    xavc4kIntraVbrProfileSettings: optionalKey(
      optionalRestJsonMember(Xavc4kIntraVbrProfileSettings),
    ),
    xavc4kProfileSettings: optionalKey(
      optionalRestJsonMember(Xavc4kProfileSettings),
    ),
    xavcHdIntraCbgProfileSettings: optionalKey(
      optionalRestJsonMember(XavcHdIntraCbgProfileSettings),
    ),
    xavcHdProfileSettings: optionalKey(
      optionalRestJsonMember(XavcHdProfileSettings),
    ),
  }).annotate({ identifier: "XavcSettings" }),
);

export type XavcSettings = typeof XavcSettings.Type;

export const NoiseReducer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filter: optionalKey(optionalRestJsonMember(NoiseReducerFilter)),
    filterSettings: optionalKey(
      optionalRestJsonMember(NoiseReducerFilterSettings),
    ),
    spatialFilterSettings: optionalKey(
      optionalRestJsonMember(NoiseReducerSpatialFilterSettings),
    ),
    temporalFilterSettings: optionalKey(
      optionalRestJsonMember(NoiseReducerTemporalFilterSettings),
    ),
  }).annotate({ identifier: "NoiseReducer" }),
);

export type NoiseReducer = typeof NoiseReducer.Type;

export const PartnerWatermarking = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nexguardFileMarkerSettings: optionalKey(
      optionalRestJsonMember(NexGuardFileMarkerSettings),
    ),
  }).annotate({ identifier: "PartnerWatermarking" }),
);

export type PartnerWatermarking = typeof PartnerWatermarking.Type;

export const CaptionSourceSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ancillarySourceSettings: optionalKey(
      optionalRestJsonMember(AncillarySourceSettings),
    ),
    dvbSubSourceSettings: optionalKey(
      optionalRestJsonMember(DvbSubSourceSettings),
    ),
    embeddedSourceSettings: optionalKey(
      optionalRestJsonMember(EmbeddedSourceSettings),
    ),
    fileSourceSettings: optionalKey(optionalRestJsonMember(FileSourceSettings)),
    sourceType: optionalKey(optionalRestJsonMember(CaptionSourceType)),
    teletextSourceSettings: optionalKey(
      optionalRestJsonMember(TeletextSourceSettings),
    ),
    trackSourceSettings: optionalKey(
      optionalRestJsonMember(TrackSourceSettings),
    ),
    webvttHlsSourceSettings: optionalKey(
      optionalRestJsonMember(WebvttHlsSourceSettings),
    ),
  }).annotate({ identifier: "CaptionSourceSettings" }),
);

export type CaptionSourceSettings = typeof CaptionSourceSettings.Type;

export const AutomatedAbrRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    allowedRenditions: optionalKey(
      optionalRestJsonMember(Schema_Array(AllowedRenditionSize)),
    ),
    forceIncludeRenditions: optionalKey(
      optionalRestJsonMember(Schema_Array(ForceIncludeRenditionSize)),
    ),
    minBottomRenditionSize: optionalKey(
      optionalRestJsonMember(MinBottomRenditionSize),
    ),
    minTopRenditionSize: optionalKey(
      optionalRestJsonMember(MinTopRenditionSize),
    ),
    type: optionalKey(optionalRestJsonMember(RuleType)),
  }).annotate({ identifier: "AutomatedAbrRule" }),
);

export type AutomatedAbrRule = typeof AutomatedAbrRule.Type;

export const CodecMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitDepth: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    chromaSubsampling: optionalKey(optionalRestJsonMember(Schema_String)),
    codedFrameRate: optionalKey(optionalRestJsonMember(FrameRate)),
    colorPrimaries: optionalKey(optionalRestJsonMember(ColorPrimaries)),
    contentLightLevel: optionalKey(optionalRestJsonMember(ContentLightLevel)),
    displayAspectRatio: optionalKey(optionalRestJsonMember(AspectRatio)),
    dolbyVision: optionalKey(optionalRestJsonMember(DolbyVisionMetadata)),
    fieldOrder: optionalKey(optionalRestJsonMember(Schema_String)),
    hdr10PlusPresence: optionalKey(optionalRestJsonMember(Hdr10PlusPresence)),
    height: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    level: optionalKey(optionalRestJsonMember(Schema_String)),
    matrixCoefficients: optionalKey(optionalRestJsonMember(MatrixCoefficients)),
    profile: optionalKey(optionalRestJsonMember(Schema_String)),
    rotation: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sampleAspectRatio: optionalKey(optionalRestJsonMember(AspectRatio)),
    scanType: optionalKey(optionalRestJsonMember(Schema_String)),
    transferCharacteristics: optionalKey(
      optionalRestJsonMember(TransferCharacteristics),
    ),
    width: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CodecMetadata" }),
);

export type CodecMetadata = typeof CodecMetadata.Type;

export const S3DestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accessControl: optionalKey(
      optionalRestJsonMember(S3DestinationAccessControl),
    ),
    encryption: optionalKey(optionalRestJsonMember(S3EncryptionSettings)),
    storageClass: optionalKey(optionalRestJsonMember(S3StorageClass)),
  }).annotate({ identifier: "S3DestinationSettings" }),
);

export type S3DestinationSettings = typeof S3DestinationSettings.Type;

export const SpekeKeyProviderCmaf = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_37)),
    ),
    dashSignaledSystemIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_38,
          ),
        ),
      ),
    ),
    encryptionContractConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionContractConfiguration),
    ),
    hlsSignaledSystemIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_38,
          ),
        ),
      ),
    ),
    resourceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_39)),
    ),
    url: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_40)),
    ),
  }).annotate({ identifier: "SpekeKeyProviderCmaf" }),
);

export type SpekeKeyProviderCmaf = typeof SpekeKeyProviderCmaf.Type;

export const SpekeKeyProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    certificateArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_37)),
    ),
    encryptionContractConfiguration: optionalKey(
      optionalRestJsonMember(EncryptionContractConfiguration),
    ),
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    systemIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_38)),
      ),
    ),
    url: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_40)),
    ),
  }).annotate({ identifier: "SpekeKeyProvider" }),
);

export type SpekeKeyProvider = typeof SpekeKeyProvider.Type;

export const CreateQueueResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    queue: optionalKey(optionalRestJsonMember(Queue)),
  }),
);

export type CreateQueueResponseContent = typeof CreateQueueResponseContent.Type;

export const GetQueueResponseContent = CreateQueueResponseContent;

export type GetQueueResponseContent = typeof GetQueueResponseContent.Type;

export const ListQueuesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    queues: optionalKey(optionalRestJsonMember(Schema_Array(Queue))),
    totalConcurrentJobs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    unallocatedConcurrentJobs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListQueuesResponseContent = typeof ListQueuesResponseContent.Type;

export const UpdateQueueResponseContent = CreateQueueResponseContent;

export type UpdateQueueResponseContent = typeof UpdateQueueResponseContent.Type;

export const AudioDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioChannelTaggingSettings: optionalKey(
      optionalRestJsonMember(AudioChannelTaggingSettings),
    ),
    audioNormalizationSettings: optionalKey(
      optionalRestJsonMember(AudioNormalizationSettings),
    ),
    audioPitchCorrectionSettings: optionalKey(
      optionalRestJsonMember(AudioPitchCorrectionSettings),
    ),
    audioSourceName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
    audioType: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    audioTypeControl: optionalKey(optionalRestJsonMember(AudioTypeControl)),
    codecSettings: optionalKey(optionalRestJsonMember(AudioCodecSettings)),
    customLanguageCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
    ),
    languageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    languageCodeControl: optionalKey(
      optionalRestJsonMember(AudioLanguageCodeControl),
    ),
    remixSettings: optionalKey(optionalRestJsonMember(RemixSettings)),
    streamName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_18)),
    ),
  }).annotate({ identifier: "AudioDescription" }),
);

export type AudioDescription = typeof AudioDescription.Type;

export const AudioSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDurationCorrection: optionalKey(
      optionalRestJsonMember(AudioDurationCorrection),
    ),
    customLanguageCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(3),
          schemaPattern_30,
        ),
      ),
    ),
    defaultSelection: optionalKey(
      optionalRestJsonMember(AudioDefaultSelection),
    ),
    externalAudioFileInput: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    hlsRenditionGroupSettings: optionalKey(
      optionalRestJsonMember(HlsRenditionGroupSettings),
    ),
    languageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    offset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    pids: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    ),
    programSelection: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(8).annotate({
            expected: "a value less than or equal to 8",
          }),
        ),
      ),
    ),
    remixSettings: optionalKey(optionalRestJsonMember(RemixSettings)),
    selectorType: optionalKey(optionalRestJsonMember(AudioSelectorType)),
    smpte337Passthrough: optionalKey(
      optionalRestJsonMember(AudioSmpte337Passthrough),
    ),
    streams: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    ),
    tracks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(2147483647).annotate({
              expected: "a value less than or equal to 2147483647",
            }),
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "AudioSelector" }),
);

export type AudioSelector = typeof AudioSelector.Type;

export const CaptionDescriptionPreset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    customLanguageCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    destinationSettings: optionalKey(
      optionalRestJsonMember(CaptionDestinationSettings),
    ),
    languageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    languageDescription: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CaptionDescriptionPreset" }),
);

export type CaptionDescriptionPreset = typeof CaptionDescriptionPreset.Type;

export const CaptionDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioSourceNames: optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String.check(isMinLength(1)))),
    ),
    captionSelectorName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    customLanguageCode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    destinationSettings: optionalKey(
      optionalRestJsonMember(CaptionDestinationSettings),
    ),
    languageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    languageDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    source: optionalKey(optionalRestJsonMember(CaptionSource)),
  }).annotate({ identifier: "CaptionDescription" }),
);

export type CaptionDescription = typeof CaptionDescription.Type;

export const ContainerSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cmfcSettings: optionalKey(optionalRestJsonMember(CmfcSettings)),
    container: optionalKey(optionalRestJsonMember(ContainerType)),
    f4vSettings: optionalKey(optionalRestJsonMember(F4vSettings)),
    m2tsSettings: optionalKey(optionalRestJsonMember(M2tsSettings)),
    m3u8Settings: optionalKey(optionalRestJsonMember(M3u8Settings)),
    movSettings: optionalKey(optionalRestJsonMember(MovSettings)),
    mp4Settings: optionalKey(optionalRestJsonMember(Mp4Settings)),
    mpdSettings: optionalKey(optionalRestJsonMember(MpdSettings)),
    mxfSettings: optionalKey(optionalRestJsonMember(MxfSettings)),
  }).annotate({ identifier: "ContainerSettings" }),
);

export type ContainerSettings = typeof ContainerSettings.Type;

export const VideoCodecSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    av1Settings: optionalKey(optionalRestJsonMember(Av1Settings)),
    avcIntraSettings: optionalKey(optionalRestJsonMember(AvcIntraSettings)),
    codec: optionalKey(optionalRestJsonMember(VideoCodec)),
    frameCaptureSettings: optionalKey(
      optionalRestJsonMember(FrameCaptureSettings),
    ),
    gifSettings: optionalKey(optionalRestJsonMember(GifSettings)),
    h264Settings: optionalKey(optionalRestJsonMember(H264Settings)),
    h265Settings: optionalKey(optionalRestJsonMember(H265Settings)),
    mpeg2Settings: optionalKey(optionalRestJsonMember(Mpeg2Settings)),
    passthroughSettings: optionalKey(
      optionalRestJsonMember(PassthroughSettings),
    ),
    proresSettings: optionalKey(optionalRestJsonMember(ProresSettings)),
    uncompressedSettings: optionalKey(
      optionalRestJsonMember(UncompressedSettings),
    ),
    vc3Settings: optionalKey(optionalRestJsonMember(Vc3Settings)),
    vp8Settings: optionalKey(optionalRestJsonMember(Vp8Settings)),
    vp9Settings: optionalKey(optionalRestJsonMember(Vp9Settings)),
    xavcSettings: optionalKey(optionalRestJsonMember(XavcSettings)),
  }).annotate({ identifier: "VideoCodecSettings" }),
);

export type VideoCodecSettings = typeof VideoCodecSettings.Type;

export const VideoPreprocessor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    colorCorrector: optionalKey(optionalRestJsonMember(ColorCorrector)),
    deinterlacer: optionalKey(optionalRestJsonMember(Deinterlacer)),
    dolbyVision: optionalKey(optionalRestJsonMember(DolbyVision)),
    durationControl: optionalKey(optionalRestJsonMember(DurationControl)),
    hdr10Plus: optionalKey(optionalRestJsonMember(Hdr10Plus)),
    imageInserter: optionalKey(optionalRestJsonMember(ImageInserter)),
    noiseReducer: optionalKey(optionalRestJsonMember(NoiseReducer)),
    partnerWatermarking: optionalKey(
      optionalRestJsonMember(PartnerWatermarking),
    ),
    timecodeBurnin: optionalKey(optionalRestJsonMember(TimecodeBurnin)),
  }).annotate({ identifier: "VideoPreprocessor" }),
);

export type VideoPreprocessor = typeof VideoPreprocessor.Type;

export const CaptionSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    customLanguageCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(3),
          schemaPattern_30,
        ),
      ),
    ),
    languageCode: optionalKey(optionalRestJsonMember(LanguageCode)),
    sourceSettings: optionalKey(optionalRestJsonMember(CaptionSourceSettings)),
  }).annotate({ identifier: "CaptionSelector" }),
);

export type CaptionSelector = typeof CaptionSelector.Type;

export const AutomatedAbrSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxAbrBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100000).annotate({
            expected: "a value greater than or equal to 100000",
          }),
          isLessThanOrEqualTo(100000000).annotate({
            expected: "a value less than or equal to 100000000",
          }),
        ),
      ),
    ),
    maxQualityLevel: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxRenditions: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    minAbrBitrate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100000).annotate({
            expected: "a value greater than or equal to 100000",
          }),
          isLessThanOrEqualTo(100000000).annotate({
            expected: "a value less than or equal to 100000000",
          }),
        ),
      ),
    ),
    rules: optionalKey(optionalRestJsonMember(Schema_Array(AutomatedAbrRule))),
  }).annotate({ identifier: "AutomatedAbrSettings" }),
);

export type AutomatedAbrSettings = typeof AutomatedAbrSettings.Type;

export const VideoProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitDepth: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bitRate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    codecMetadata: optionalKey(optionalRestJsonMember(CodecMetadata)),
    colorPrimaries: optionalKey(optionalRestJsonMember(ColorPrimaries)),
    displayAspectRatio: optionalKey(optionalRestJsonMember(AspectRatio)),
    frameRate: optionalKey(optionalRestJsonMember(FrameRate)),
    hdrMetadata: optionalKey(optionalRestJsonMember(HdrMetadata)),
    height: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    matrixCoefficients: optionalKey(optionalRestJsonMember(MatrixCoefficients)),
    rotation: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    sampleAspectRatio: optionalKey(optionalRestJsonMember(AspectRatio)),
    transferCharacteristics: optionalKey(
      optionalRestJsonMember(TransferCharacteristics),
    ),
    width: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "VideoProperties" }),
);

export type VideoProperties = typeof VideoProperties.Type;

export const DestinationSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3Settings: optionalKey(optionalRestJsonMember(S3DestinationSettings)),
  }).annotate({ identifier: "DestinationSettings" }),
);

export type DestinationSettings = typeof DestinationSettings.Type;

export const CmafEncryptionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clearLeadSegments: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(9999).annotate({
            expected: "a value less than or equal to 9999",
          }),
        ),
      ),
    ),
    constantInitializationVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_35,
        ),
      ),
    ),
    encryptionMethod: optionalKey(optionalRestJsonMember(CmafEncryptionType)),
    initializationVectorInManifest: optionalKey(
      optionalRestJsonMember(CmafInitializationVectorInManifest),
    ),
    spekeKeyProvider: optionalKey(optionalRestJsonMember(SpekeKeyProviderCmaf)),
    staticKeyProvider: optionalKey(optionalRestJsonMember(StaticKeyProvider)),
    type: optionalKey(optionalRestJsonMember(CmafKeyProviderType)),
  }).annotate({ identifier: "CmafEncryptionSettings" }),
);

export type CmafEncryptionSettings = typeof CmafEncryptionSettings.Type;

export const DashIsoEncryptionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    playbackDeviceCompatibility: optionalKey(
      optionalRestJsonMember(DashIsoPlaybackDeviceCompatibility),
    ),
    spekeKeyProvider: optionalKey(optionalRestJsonMember(SpekeKeyProvider)),
  }).annotate({ identifier: "DashIsoEncryptionSettings" }),
);

export type DashIsoEncryptionSettings = typeof DashIsoEncryptionSettings.Type;

export const HlsEncryptionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    constantInitializationVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_35,
        ),
      ),
    ),
    encryptionMethod: optionalKey(optionalRestJsonMember(HlsEncryptionType)),
    initializationVectorInManifest: optionalKey(
      optionalRestJsonMember(HlsInitializationVectorInManifest),
    ),
    offlineEncrypted: optionalKey(optionalRestJsonMember(HlsOfflineEncrypted)),
    spekeKeyProvider: optionalKey(optionalRestJsonMember(SpekeKeyProvider)),
    staticKeyProvider: optionalKey(optionalRestJsonMember(StaticKeyProvider)),
    type: optionalKey(optionalRestJsonMember(HlsKeyProviderType)),
  }).annotate({ identifier: "HlsEncryptionSettings" }),
);

export type HlsEncryptionSettings = typeof HlsEncryptionSettings.Type;

export const MsSmoothEncryptionSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    spekeKeyProvider: optionalKey(optionalRestJsonMember(SpekeKeyProvider)),
  }).annotate({ identifier: "MsSmoothEncryptionSettings" }),
);

export type MsSmoothEncryptionSettings = typeof MsSmoothEncryptionSettings.Type;

export const __mapOfAudioSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AudioSelector).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "__mapOfAudioSelector",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOfAudioSelector = typeof __mapOfAudioSelector.Type;

export const VideoDescription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    afdSignaling: optionalKey(optionalRestJsonMember(AfdSignaling)),
    antiAlias: optionalKey(optionalRestJsonMember(AntiAlias)),
    chromaPositionMode: optionalKey(optionalRestJsonMember(ChromaPositionMode)),
    codecSettings: optionalKey(optionalRestJsonMember(VideoCodecSettings)),
    colorMetadata: optionalKey(optionalRestJsonMember(ColorMetadata)),
    crop: optionalKey(optionalRestJsonMember(Rectangle)),
    dropFrameTimecode: optionalKey(optionalRestJsonMember(DropFrameTimecode)),
    dynamicMultiviewSettings: optionalKey(
      optionalRestJsonMember(DynamicMultiviewSettings),
    ),
    fixedAfd: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(15).annotate({
            expected: "a value less than or equal to 15",
          }),
        ),
      ),
    ),
    height: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
    position: optionalKey(optionalRestJsonMember(Rectangle)),
    respondToAfd: optionalKey(optionalRestJsonMember(RespondToAfd)),
    scalingBehavior: optionalKey(optionalRestJsonMember(ScalingBehavior)),
    sharpness: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    timecodeInsertion: optionalKey(
      optionalRestJsonMember(VideoTimecodeInsertion),
    ),
    timecodeTrack: optionalKey(optionalRestJsonMember(TimecodeTrack)),
    videoPreprocessors: optionalKey(optionalRestJsonMember(VideoPreprocessor)),
    width: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(32).annotate({
            expected: "a value greater than or equal to 32",
          }),
          isLessThanOrEqualTo(8192).annotate({
            expected: "a value less than or equal to 8192",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "VideoDescription" }),
);

export type VideoDescription = typeof VideoDescription.Type;

export const __mapOfCaptionSelector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CaptionSelector).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "__mapOfCaptionSelector",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOfCaptionSelector = typeof __mapOfCaptionSelector.Type;

export const AutomatedEncodingSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    abrSettings: optionalKey(optionalRestJsonMember(AutomatedAbrSettings)),
  }).annotate({ identifier: "AutomatedEncodingSettings" }),
);

export type AutomatedEncodingSettings = typeof AutomatedEncodingSettings.Type;

export const Track = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioProperties: optionalKey(optionalRestJsonMember(AudioProperties)),
    codec: optionalKey(optionalRestJsonMember(Codec)),
    dataProperties: optionalKey(optionalRestJsonMember(DataProperties)),
    duration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    index: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    trackType: optionalKey(optionalRestJsonMember(TrackType)),
    videoProperties: optionalKey(optionalRestJsonMember(VideoProperties)),
  }).annotate({ identifier: "Track" }),
);

export type Track = typeof Track.Type;

export const FileGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    destination: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    destinationSettings: optionalKey(
      optionalRestJsonMember(DestinationSettings),
    ),
  }).annotate({ identifier: "FileGroupSettings" }),
);

export type FileGroupSettings = typeof FileGroupSettings.Type;

export const CmafGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    additionalManifests: optionalKey(
      optionalRestJsonMember(Schema_Array(CmafAdditionalManifest)),
    ),
    baseUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    clientCache: optionalKey(optionalRestJsonMember(CmafClientCache)),
    codecSpecification: optionalKey(
      optionalRestJsonMember(CmafCodecSpecification),
    ),
    dashAdaptationSetGrouping: optionalKey(
      optionalRestJsonMember(Schema_Array(DashAdaptationSetGrouping)),
    ),
    dashIFrameTrickPlayNameModifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    dashManifestStyle: optionalKey(optionalRestJsonMember(DashManifestStyle)),
    destination: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    destinationSettings: optionalKey(
      optionalRestJsonMember(DestinationSettings),
    ),
    encryption: optionalKey(optionalRestJsonMember(CmafEncryptionSettings)),
    fragmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    imageBasedTrickPlay: optionalKey(
      optionalRestJsonMember(CmafImageBasedTrickPlay),
    ),
    imageBasedTrickPlaySettings: optionalKey(
      optionalRestJsonMember(CmafImageBasedTrickPlaySettings),
    ),
    imageBasedTrickPlayVariants: optionalKey(
      optionalRestJsonMember(Schema_Array(CmafImageBasedTrickPlayVariant)),
    ),
    manifestCompression: optionalKey(
      optionalRestJsonMember(CmafManifestCompression),
    ),
    manifestDurationFormat: optionalKey(
      optionalRestJsonMember(CmafManifestDurationFormat),
    ),
    minBufferTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    minFinalSegmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    mpdManifestBandwidthType: optionalKey(
      optionalRestJsonMember(CmafMpdManifestBandwidthType),
    ),
    mpdProfile: optionalKey(optionalRestJsonMember(CmafMpdProfile)),
    ptsOffsetHandlingForBFrames: optionalKey(
      optionalRestJsonMember(CmafPtsOffsetHandlingForBFrames),
    ),
    segmentControl: optionalKey(optionalRestJsonMember(CmafSegmentControl)),
    segmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    segmentLengthControl: optionalKey(
      optionalRestJsonMember(CmafSegmentLengthControl),
    ),
    streamInfResolution: optionalKey(
      optionalRestJsonMember(CmafStreamInfResolution),
    ),
    targetDurationCompatibilityMode: optionalKey(
      optionalRestJsonMember(CmafTargetDurationCompatibilityMode),
    ),
    videoCompositionOffsets: optionalKey(
      optionalRestJsonMember(CmafVideoCompositionOffsets),
    ),
    writeDashManifest: optionalKey(
      optionalRestJsonMember(CmafWriteDASHManifest),
    ),
    writeHlsManifest: optionalKey(optionalRestJsonMember(CmafWriteHLSManifest)),
    writeSegmentTimelineInRepresentation: optionalKey(
      optionalRestJsonMember(CmafWriteSegmentTimelineInRepresentation),
    ),
  }).annotate({ identifier: "CmafGroupSettings" }),
);

export type CmafGroupSettings = typeof CmafGroupSettings.Type;

export const DashIsoGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    additionalManifests: optionalKey(
      optionalRestJsonMember(Schema_Array(DashAdditionalManifest)),
    ),
    audioChannelConfigSchemeIdUri: optionalKey(
      optionalRestJsonMember(DashIsoGroupAudioChannelConfigSchemeIdUri),
    ),
    baseUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    dashAdaptationSetGrouping: optionalKey(
      optionalRestJsonMember(Schema_Array(DashAdaptationSetGrouping)),
    ),
    dashIFrameTrickPlayNameModifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    dashManifestStyle: optionalKey(optionalRestJsonMember(DashManifestStyle)),
    destination: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    destinationSettings: optionalKey(
      optionalRestJsonMember(DestinationSettings),
    ),
    encryption: optionalKey(optionalRestJsonMember(DashIsoEncryptionSettings)),
    fragmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    hbbtvCompliance: optionalKey(
      optionalRestJsonMember(DashIsoHbbtvCompliance),
    ),
    imageBasedTrickPlay: optionalKey(
      optionalRestJsonMember(DashIsoImageBasedTrickPlay),
    ),
    imageBasedTrickPlaySettings: optionalKey(
      optionalRestJsonMember(DashIsoImageBasedTrickPlaySettings),
    ),
    imageBasedTrickPlayVariants: optionalKey(
      optionalRestJsonMember(Schema_Array(DashIsoImageBasedTrickPlayVariant)),
    ),
    minBufferTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    minFinalSegmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    mpdManifestBandwidthType: optionalKey(
      optionalRestJsonMember(DashIsoMpdManifestBandwidthType),
    ),
    mpdProfile: optionalKey(optionalRestJsonMember(DashIsoMpdProfile)),
    ptsOffsetHandlingForBFrames: optionalKey(
      optionalRestJsonMember(DashIsoPtsOffsetHandlingForBFrames),
    ),
    segmentControl: optionalKey(optionalRestJsonMember(DashIsoSegmentControl)),
    segmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    segmentLengthControl: optionalKey(
      optionalRestJsonMember(DashIsoSegmentLengthControl),
    ),
    videoCompositionOffsets: optionalKey(
      optionalRestJsonMember(DashIsoVideoCompositionOffsets),
    ),
    writeSegmentTimelineInRepresentation: optionalKey(
      optionalRestJsonMember(DashIsoWriteSegmentTimelineInRepresentation),
    ),
  }).annotate({ identifier: "DashIsoGroupSettings" }),
);

export type DashIsoGroupSettings = typeof DashIsoGroupSettings.Type;

export const HlsGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adMarkers: optionalKey(optionalRestJsonMember(Schema_Array(HlsAdMarkers))),
    additionalManifests: optionalKey(
      optionalRestJsonMember(Schema_Array(HlsAdditionalManifest)),
    ),
    audioOnlyHeader: optionalKey(optionalRestJsonMember(HlsAudioOnlyHeader)),
    baseUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    captionLanguageMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(HlsCaptionLanguageMapping)),
    ),
    captionLanguageSetting: optionalKey(
      optionalRestJsonMember(HlsCaptionLanguageSetting),
    ),
    captionSegmentLengthControl: optionalKey(
      optionalRestJsonMember(HlsCaptionSegmentLengthControl),
    ),
    clientCache: optionalKey(optionalRestJsonMember(HlsClientCache)),
    codecSpecification: optionalKey(
      optionalRestJsonMember(HlsCodecSpecification),
    ),
    destination: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    destinationSettings: optionalKey(
      optionalRestJsonMember(DestinationSettings),
    ),
    directoryStructure: optionalKey(
      optionalRestJsonMember(HlsDirectoryStructure),
    ),
    encryption: optionalKey(optionalRestJsonMember(HlsEncryptionSettings)),
    imageBasedTrickPlay: optionalKey(
      optionalRestJsonMember(HlsImageBasedTrickPlay),
    ),
    imageBasedTrickPlaySettings: optionalKey(
      optionalRestJsonMember(HlsImageBasedTrickPlaySettings),
    ),
    imageBasedTrickPlayVariants: optionalKey(
      optionalRestJsonMember(Schema_Array(HlsImageBasedTrickPlayVariant)),
    ),
    manifestCompression: optionalKey(
      optionalRestJsonMember(HlsManifestCompression),
    ),
    manifestDurationFormat: optionalKey(
      optionalRestJsonMember(HlsManifestDurationFormat),
    ),
    minFinalSegmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    minSegmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    outputSelection: optionalKey(optionalRestJsonMember(HlsOutputSelection)),
    programDateTime: optionalKey(optionalRestJsonMember(HlsProgramDateTime)),
    programDateTimePeriod: optionalKey(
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
    progressiveWriteHlsManifest: optionalKey(
      optionalRestJsonMember(HlsProgressiveWriteHlsManifest),
    ),
    segmentControl: optionalKey(optionalRestJsonMember(HlsSegmentControl)),
    segmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    segmentLengthControl: optionalKey(
      optionalRestJsonMember(HlsSegmentLengthControl),
    ),
    segmentsPerSubdirectory: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    streamInfResolution: optionalKey(
      optionalRestJsonMember(HlsStreamInfResolution),
    ),
    targetDurationCompatibilityMode: optionalKey(
      optionalRestJsonMember(HlsTargetDurationCompatibilityMode),
    ),
    timedMetadataId3Frame: optionalKey(
      optionalRestJsonMember(HlsTimedMetadataId3Frame),
    ),
    timedMetadataId3Period: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    timestampDeltaMilliseconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-2147483648).annotate({
            expected: "a value greater than or equal to -2147483648",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "HlsGroupSettings" }),
);

export type HlsGroupSettings = typeof HlsGroupSettings.Type;

export const MsSmoothGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    additionalManifests: optionalKey(
      optionalRestJsonMember(Schema_Array(MsSmoothAdditionalManifest)),
    ),
    audioDeduplication: optionalKey(
      optionalRestJsonMember(MsSmoothAudioDeduplication),
    ),
    destination: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    destinationSettings: optionalKey(
      optionalRestJsonMember(DestinationSettings),
    ),
    encryption: optionalKey(optionalRestJsonMember(MsSmoothEncryptionSettings)),
    fragmentLength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    fragmentLengthControl: optionalKey(
      optionalRestJsonMember(MsSmoothFragmentLengthControl),
    ),
    manifestEncoding: optionalKey(
      optionalRestJsonMember(MsSmoothManifestEncoding),
    ),
  }).annotate({ identifier: "MsSmoothGroupSettings" }),
);

export type MsSmoothGroupSettings = typeof MsSmoothGroupSettings.Type;

export const VideoOverlayInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioSelectors: optionalKey(optionalRestJsonMember(__mapOfAudioSelector)),
    fileInput: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    inputClippings: optionalKey(
      optionalRestJsonMember(Schema_Array(VideoOverlayInputClipping)),
    ),
    timecodeSource: optionalKey(optionalRestJsonMember(InputTimecodeSource)),
    timecodeStart: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(11),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "VideoOverlayInput" }),
);

export type VideoOverlayInput = typeof VideoOverlayInput.Type;

export const PresetSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDescriptions: optionalKey(
      optionalRestJsonMember(Schema_Array(AudioDescription)),
    ),
    captionDescriptions: optionalKey(
      optionalRestJsonMember(Schema_Array(CaptionDescriptionPreset)),
    ),
    containerSettings: optionalKey(optionalRestJsonMember(ContainerSettings)),
    videoDescription: optionalKey(optionalRestJsonMember(VideoDescription)),
  }).annotate({ identifier: "PresetSettings" }),
);

export type PresetSettings = typeof PresetSettings.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    audioDescriptions: optionalKey(
      optionalRestJsonMember(Schema_Array(AudioDescription)),
    ),
    captionDescriptions: optionalKey(
      optionalRestJsonMember(Schema_Array(CaptionDescription)),
    ),
    containerSettings: optionalKey(optionalRestJsonMember(ContainerSettings)),
    extension: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
      ),
    ),
    nameModifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    outputSettings: optionalKey(optionalRestJsonMember(OutputSettings)),
    preset: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinCodePoints(0))),
    ),
    videoDescription: optionalKey(optionalRestJsonMember(VideoDescription)),
  }).annotate({ identifier: "Output" }),
);

export type Output = typeof Output.Type;

export const Container = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bitRate: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    duration: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    format: optionalKey(optionalRestJsonMember(Format)),
    startTimecode: optionalKey(optionalRestJsonMember(Schema_String)),
    tracks: optionalKey(optionalRestJsonMember(Schema_Array(Track))),
  }).annotate({ identifier: "Container" }),
);

export type Container = typeof Container.Type;

export const OutputGroupSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cmafGroupSettings: optionalKey(optionalRestJsonMember(CmafGroupSettings)),
    dashIsoGroupSettings: optionalKey(
      optionalRestJsonMember(DashIsoGroupSettings),
    ),
    fileGroupSettings: optionalKey(optionalRestJsonMember(FileGroupSettings)),
    hlsGroupSettings: optionalKey(optionalRestJsonMember(HlsGroupSettings)),
    msSmoothGroupSettings: optionalKey(
      optionalRestJsonMember(MsSmoothGroupSettings),
    ),
    perFrameMetrics: optionalKey(
      optionalRestJsonMember(Schema_Array(FrameMetricType)),
    ),
    type: optionalKey(optionalRestJsonMember(OutputGroupType)),
  }).annotate({ identifier: "OutputGroupSettings" }),
);

export type OutputGroupSettings = typeof OutputGroupSettings.Type;

export const VideoOverlay = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    crop: optionalKey(optionalRestJsonMember(VideoOverlayCrop)),
    endTimecode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    initialPosition: optionalKey(optionalRestJsonMember(VideoOverlayPosition)),
    input: optionalKey(optionalRestJsonMember(VideoOverlayInput)),
    playback: optionalKey(optionalRestJsonMember(VideoOverlayPlayBackMode)),
    startTimecode: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_15)),
    ),
    transitions: optionalKey(
      optionalRestJsonMember(Schema_Array(VideoOverlayTransition)),
    ),
  }).annotate({ identifier: "VideoOverlay" }),
);

export type VideoOverlay = typeof VideoOverlay.Type;

export const CreatePresetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    name: Schema_String,
    settings: PresetSettings,
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreatePresetRequest = typeof CreatePresetRequest.Type;

export const UpdatePresetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_String,
    settings: optionalKey(optionalRestJsonMember(PresetSettings)),
  }),
);

export type UpdatePresetRequest = typeof UpdatePresetRequest.Type;

export const Preset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    category: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    lastUpdated: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    name: Schema_String,
    settings: PresetSettings,
    type: optionalKey(optionalRestJsonMember(Type)),
  }).annotate({ identifier: "Preset" }),
);

export type Preset = typeof Preset.Type;

export const ProbeResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    container: optionalKey(optionalRestJsonMember(Container)),
    metadata: optionalKey(optionalRestJsonMember(Metadata)),
    trackMappings: optionalKey(
      optionalRestJsonMember(Schema_Array(TrackMapping)),
    ),
  }).annotate({ identifier: "ProbeResult" }),
);

export type ProbeResult = typeof ProbeResult.Type;

export const OutputGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    automatedEncodingSettings: optionalKey(
      optionalRestJsonMember(AutomatedEncodingSettings),
    ),
    customName: optionalKey(optionalRestJsonMember(Schema_String)),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(2048)),
      ),
    ),
    outputGroupSettings: optionalKey(
      optionalRestJsonMember(OutputGroupSettings),
    ),
    outputs: optionalKey(optionalRestJsonMember(Schema_Array(Output))),
  }).annotate({ identifier: "OutputGroup" }),
);

export type OutputGroup = typeof OutputGroup.Type;

export const Input = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    advancedInputFilter: optionalKey(
      optionalRestJsonMember(AdvancedInputFilter),
    ),
    advancedInputFilterSettings: optionalKey(
      optionalRestJsonMember(AdvancedInputFilterSettings),
    ),
    audioSelectorGroups: optionalKey(
      optionalRestJsonMember(__mapOfAudioSelectorGroup),
    ),
    audioSelectors: optionalKey(optionalRestJsonMember(__mapOfAudioSelector)),
    captionSelectors: optionalKey(
      optionalRestJsonMember(__mapOfCaptionSelector),
    ),
    crop: optionalKey(optionalRestJsonMember(Rectangle)),
    deblockFilter: optionalKey(optionalRestJsonMember(InputDeblockFilter)),
    decryptionSettings: optionalKey(
      optionalRestJsonMember(InputDecryptionSettings),
    ),
    denoiseFilter: optionalKey(optionalRestJsonMember(InputDenoiseFilter)),
    dolbyVisionMetadataXml: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(14), schemaPattern_4),
      ),
    ),
    dynamicAudioSelectors: optionalKey(
      optionalRestJsonMember(__mapOfDynamicAudioSelector),
    ),
    fileInput: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    filterEnable: optionalKey(optionalRestJsonMember(InputFilterEnable)),
    filterStrength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    imageInserter: optionalKey(optionalRestJsonMember(ImageInserter)),
    inputClippings: optionalKey(
      optionalRestJsonMember(Schema_Array(InputClipping)),
    ),
    inputScanType: optionalKey(optionalRestJsonMember(InputScanType)),
    multiViewSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(MultiViewSettings)),
    ),
    position: optionalKey(optionalRestJsonMember(Rectangle)),
    programNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    psiControl: optionalKey(optionalRestJsonMember(InputPsiControl)),
    supplementalImps: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_6)),
      ),
    ),
    tamsSettings: optionalKey(optionalRestJsonMember(InputTamsSettings)),
    timecodeSource: optionalKey(optionalRestJsonMember(InputTimecodeSource)),
    timecodeStart: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(11),
          schemaPattern_7,
        ),
      ),
    ),
    videoGenerator: optionalKey(optionalRestJsonMember(InputVideoGenerator)),
    videoOverlays: optionalKey(
      optionalRestJsonMember(Schema_Array(VideoOverlay)),
    ),
    videoSelector: optionalKey(optionalRestJsonMember(VideoSelector)),
  }).annotate({ identifier: "Input" }),
);

export type Input = typeof Input.Type;

export const InputTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    advancedInputFilter: optionalKey(
      optionalRestJsonMember(AdvancedInputFilter),
    ),
    advancedInputFilterSettings: optionalKey(
      optionalRestJsonMember(AdvancedInputFilterSettings),
    ),
    audioSelectorGroups: optionalKey(
      optionalRestJsonMember(__mapOfAudioSelectorGroup),
    ),
    audioSelectors: optionalKey(optionalRestJsonMember(__mapOfAudioSelector)),
    captionSelectors: optionalKey(
      optionalRestJsonMember(__mapOfCaptionSelector),
    ),
    crop: optionalKey(optionalRestJsonMember(Rectangle)),
    deblockFilter: optionalKey(optionalRestJsonMember(InputDeblockFilter)),
    denoiseFilter: optionalKey(optionalRestJsonMember(InputDenoiseFilter)),
    dolbyVisionMetadataXml: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(14), schemaPattern_4),
      ),
    ),
    dynamicAudioSelectors: optionalKey(
      optionalRestJsonMember(__mapOfDynamicAudioSelector),
    ),
    filterEnable: optionalKey(optionalRestJsonMember(InputFilterEnable)),
    filterStrength: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    imageInserter: optionalKey(optionalRestJsonMember(ImageInserter)),
    inputClippings: optionalKey(
      optionalRestJsonMember(Schema_Array(InputClipping)),
    ),
    inputScanType: optionalKey(optionalRestJsonMember(InputScanType)),
    multiViewSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(MultiViewSettings)),
    ),
    position: optionalKey(optionalRestJsonMember(Rectangle)),
    programNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2147483647).annotate({
            expected: "a value less than or equal to 2147483647",
          }),
        ),
      ),
    ),
    psiControl: optionalKey(optionalRestJsonMember(InputPsiControl)),
    timecodeSource: optionalKey(optionalRestJsonMember(InputTimecodeSource)),
    timecodeStart: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(11),
          schemaPattern_7,
        ),
      ),
    ),
    videoOverlays: optionalKey(
      optionalRestJsonMember(Schema_Array(VideoOverlay)),
    ),
    videoSelector: optionalKey(optionalRestJsonMember(VideoSelector)),
  }).annotate({ identifier: "InputTemplate" }),
);

export type InputTemplate = typeof InputTemplate.Type;

export const CreatePresetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      preset: optionalKey(optionalRestJsonMember(Preset)),
    }),
);

export type CreatePresetResponseContent =
  typeof CreatePresetResponseContent.Type;

export const GetPresetResponseContent = CreatePresetResponseContent;

export type GetPresetResponseContent = typeof GetPresetResponseContent.Type;

export const ListPresetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    presets: optionalKey(optionalRestJsonMember(Schema_Array(Preset))),
  }),
);

export type ListPresetsResponseContent = typeof ListPresetsResponseContent.Type;

export const UpdatePresetResponseContent = CreatePresetResponseContent;

export type UpdatePresetResponseContent =
  typeof UpdatePresetResponseContent.Type;

export const ProbeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    probeResults: optionalKey(
      optionalRestJsonMember(Schema_Array(ProbeResult)),
    ),
  }),
);

export type ProbeResponseContent = typeof ProbeResponseContent.Type;

export const JobSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adAvailOffset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1000).annotate({
            expected: "a value greater than or equal to -1000",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    availBlanking: optionalKey(optionalRestJsonMember(AvailBlanking)),
    colorConversion3DLUTSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(ColorConversion3DLUTSetting)),
    ),
    esam: optionalKey(optionalRestJsonMember(EsamSettings)),
    extendedDataServices: optionalKey(
      optionalRestJsonMember(ExtendedDataServices),
    ),
    followSource: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(150).annotate({
            expected: "a value less than or equal to 150",
          }),
        ),
      ),
    ),
    inputs: optionalKey(optionalRestJsonMember(Schema_Array(Input))),
    kantarWatermark: optionalKey(
      optionalRestJsonMember(KantarWatermarkSettings),
    ),
    motionImageInserter: optionalKey(
      optionalRestJsonMember(MotionImageInserter),
    ),
    motionImageInserters: optionalKey(
      optionalRestJsonMember(Schema_Array(MotionImageInserter)),
    ),
    nielsenConfiguration: optionalKey(
      optionalRestJsonMember(NielsenConfiguration),
    ),
    nielsenNonLinearWatermark: optionalKey(
      optionalRestJsonMember(NielsenNonLinearWatermarkSettings),
    ),
    outputGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputGroup)),
    ),
    timecodeConfig: optionalKey(optionalRestJsonMember(TimecodeConfig)),
    timedMetadataInsertion: optionalKey(
      optionalRestJsonMember(TimedMetadataInsertion),
    ),
  }).annotate({ identifier: "JobSettings" }),
);

export type JobSettings = typeof JobSettings.Type;

export const JobTemplateSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    adAvailOffset: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-1000).annotate({
            expected: "a value greater than or equal to -1000",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    availBlanking: optionalKey(optionalRestJsonMember(AvailBlanking)),
    colorConversion3DLUTSettings: optionalKey(
      optionalRestJsonMember(Schema_Array(ColorConversion3DLUTSetting)),
    ),
    esam: optionalKey(optionalRestJsonMember(EsamSettings)),
    extendedDataServices: optionalKey(
      optionalRestJsonMember(ExtendedDataServices),
    ),
    followSource: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(150).annotate({
            expected: "a value less than or equal to 150",
          }),
        ),
      ),
    ),
    inputs: optionalKey(optionalRestJsonMember(Schema_Array(InputTemplate))),
    kantarWatermark: optionalKey(
      optionalRestJsonMember(KantarWatermarkSettings),
    ),
    motionImageInserter: optionalKey(
      optionalRestJsonMember(MotionImageInserter),
    ),
    motionImageInserters: optionalKey(
      optionalRestJsonMember(Schema_Array(MotionImageInserter)),
    ),
    nielsenConfiguration: optionalKey(
      optionalRestJsonMember(NielsenConfiguration),
    ),
    nielsenNonLinearWatermark: optionalKey(
      optionalRestJsonMember(NielsenNonLinearWatermarkSettings),
    ),
    outputGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputGroup)),
    ),
    timecodeConfig: optionalKey(optionalRestJsonMember(TimecodeConfig)),
    timedMetadataInsertion: optionalKey(
      optionalRestJsonMember(TimedMetadataInsertion),
    ),
  }).annotate({ identifier: "JobTemplateSettings" }),
);

export type JobTemplateSettings = typeof JobTemplateSettings.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accelerationSettings: optionalKey(
      optionalRestJsonMember(AccelerationSettings),
    ),
    billingTagsSource: optionalKey(optionalRestJsonMember(BillingTagsSource)),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    elementalInferenceSettings: optionalKey(
      optionalRestJsonMember(ElementalInferenceSettings),
    ),
    hopDestinations: optionalKey(
      optionalRestJsonMember(Schema_Array(HopDestination)),
    ),
    jobEngineVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    jobTemplate: optionalKey(optionalRestJsonMember(Schema_String)),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-50).annotate({
            expected: "a value greater than or equal to -50",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    queue: optionalKey(optionalRestJsonMember(Schema_String)),
    role: Schema_String,
    settings: JobSettings,
    simulateReservedQueue: optionalKey(
      optionalRestJsonMember(SimulateReservedQueue),
    ),
    statusUpdateInterval: optionalKey(
      optionalRestJsonMember(StatusUpdateInterval),
    ),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
    userMetadata: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accelerationSettings: optionalKey(
      optionalRestJsonMember(AccelerationSettings),
    ),
    accelerationStatus: optionalKey(optionalRestJsonMember(AccelerationStatus)),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    billingTagsSource: optionalKey(optionalRestJsonMember(BillingTagsSource)),
    clientRequestToken: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    currentPhase: optionalKey(optionalRestJsonMember(JobPhase)),
    elementalInferenceConfiguration: optionalKey(
      optionalRestJsonMember(ElementalInferenceConfiguration),
    ),
    elementalInferenceSettings: optionalKey(
      optionalRestJsonMember(ElementalInferenceSettings),
    ),
    errorCode: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    hopDestinations: optionalKey(
      optionalRestJsonMember(Schema_Array(HopDestination)),
    ),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    jobEngineVersionRequested: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    jobEngineVersionUsed: optionalKey(optionalRestJsonMember(Schema_String)),
    jobPercentComplete: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    jobTemplate: optionalKey(optionalRestJsonMember(Schema_String)),
    lastShareDetails: optionalKey(optionalRestJsonMember(Schema_String)),
    messages: optionalKey(optionalRestJsonMember(JobMessages)),
    outputGroupDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(OutputGroupDetail)),
    ),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-50).annotate({
            expected: "a value greater than or equal to -50",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    queue: optionalKey(optionalRestJsonMember(Schema_String)),
    queueTransitions: optionalKey(
      optionalRestJsonMember(Schema_Array(QueueTransition)),
    ),
    retryCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    role: Schema_String,
    settings: JobSettings,
    shareStatus: optionalKey(optionalRestJsonMember(ShareStatus)),
    simulateReservedQueue: optionalKey(
      optionalRestJsonMember(SimulateReservedQueue),
    ),
    status: optionalKey(optionalRestJsonMember(JobStatus)),
    statusUpdateInterval: optionalKey(
      optionalRestJsonMember(StatusUpdateInterval),
    ),
    timing: optionalKey(optionalRestJsonMember(Timing)),
    userMetadata: optionalKey(optionalRestJsonMember(__mapOf__string)),
    warnings: optionalKey(optionalRestJsonMember(Schema_Array(WarningGroup))),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const CreateJobTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accelerationSettings: optionalKey(
      optionalRestJsonMember(AccelerationSettings),
    ),
    category: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    elementalInferenceSettings: optionalKey(
      optionalRestJsonMember(ElementalInferenceSettings),
    ),
    hopDestinations: optionalKey(
      optionalRestJsonMember(Schema_Array(HopDestination)),
    ),
    name: Schema_String,
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-50).annotate({
            expected: "a value greater than or equal to -50",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    queue: optionalKey(optionalRestJsonMember(Schema_String)),
    settings: JobTemplateSettings,
    statusUpdateInterval: optionalKey(
      optionalRestJsonMember(StatusUpdateInterval),
    ),
    tags: optionalKey(optionalRestJsonMember(__mapOf__string)),
  }),
);

export type CreateJobTemplateRequest = typeof CreateJobTemplateRequest.Type;

export const UpdateJobTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accelerationSettings: optionalKey(
      optionalRestJsonMember(AccelerationSettings),
    ),
    category: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    elementalInferenceSettings: optionalKey(
      optionalRestJsonMember(ElementalInferenceSettings),
    ),
    hopDestinations: optionalKey(
      optionalRestJsonMember(Schema_Array(HopDestination)),
    ),
    Name: Schema_String,
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-50).annotate({
            expected: "a value greater than or equal to -50",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    queue: optionalKey(optionalRestJsonMember(Schema_String)),
    settings: optionalKey(optionalRestJsonMember(JobTemplateSettings)),
    statusUpdateInterval: optionalKey(
      optionalRestJsonMember(StatusUpdateInterval),
    ),
  }),
);

export type UpdateJobTemplateRequest = typeof UpdateJobTemplateRequest.Type;

export const JobTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accelerationSettings: optionalKey(
      optionalRestJsonMember(AccelerationSettings),
    ),
    arn: optionalKey(optionalRestJsonMember(Schema_String)),
    category: optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    elementalInferenceSettings: optionalKey(
      optionalRestJsonMember(ElementalInferenceSettings),
    ),
    hopDestinations: optionalKey(
      optionalRestJsonMember(Schema_Array(HopDestination)),
    ),
    lastUpdated: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    name: Schema_String,
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(-50).annotate({
            expected: "a value greater than or equal to -50",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    queue: optionalKey(optionalRestJsonMember(Schema_String)),
    settings: JobTemplateSettings,
    statusUpdateInterval: optionalKey(
      optionalRestJsonMember(StatusUpdateInterval),
    ),
    type: optionalKey(optionalRestJsonMember(Type)),
  }).annotate({ identifier: "JobTemplate" }),
);

export type JobTemplate = typeof JobTemplate.Type;

export const CreateJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    job: optionalKey(optionalRestJsonMember(Job)),
  }),
);

export type CreateJobResponseContent = typeof CreateJobResponseContent.Type;

export const GetJobResponseContent = CreateJobResponseContent;

export type GetJobResponseContent = typeof GetJobResponseContent.Type;

export const GetJobsQueryResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobs: optionalKey(optionalRestJsonMember(Schema_Array(Job))),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      status: optionalKey(optionalRestJsonMember(JobsQueryStatus)),
    }),
  );

export type GetJobsQueryResultsResponseContent =
  typeof GetJobsQueryResultsResponseContent.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jobs: optionalKey(optionalRestJsonMember(Schema_Array(Job))),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const SearchJobsResponseContent = ListJobsResponseContent;

export type SearchJobsResponseContent = typeof SearchJobsResponseContent.Type;

export const CreateJobTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      jobTemplate: optionalKey(optionalRestJsonMember(JobTemplate)),
    }),
  );

export type CreateJobTemplateResponseContent =
  typeof CreateJobTemplateResponseContent.Type;

export const GetJobTemplateResponseContent = CreateJobTemplateResponseContent;

export type GetJobTemplateResponseContent =
  typeof GetJobTemplateResponseContent.Type;

export const ListJobTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      jobTemplates: optionalKey(
        optionalRestJsonMember(Schema_Array(JobTemplate)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListJobTemplatesResponseContent =
  typeof ListJobTemplatesResponseContent.Type;

export const UpdateJobTemplateResponseContent =
  CreateJobTemplateResponseContent;

export type UpdateJobTemplateResponseContent =
  typeof UpdateJobTemplateResponseContent.Type;
