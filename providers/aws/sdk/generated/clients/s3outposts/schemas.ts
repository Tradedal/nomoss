// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(op-[a-f0-9]{17}|\\d{12}|ec2)$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^subnet-([0-9a-f]{8}|[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^sg-([0-9a-f]{8}|[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^ipv4pool-coip-([0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]*:[0-9]{12}:outpost\\/(op-[a-f0-9]{17}|ec2)\\/endpoint\\/[a-zA-Z0-9]{19}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]{19}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9\\+:\\/=\\?#-_]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):outposts:[a-z\\-0-9]*:[0-9]{12}:outpost\\/(op-[a-f0-9]{17}|ec2)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):s3-outposts:[a-z\\-0-9]*:[0-9]{12}:outpost\\/(op-[a-f0-9]{17}|\\d{12})\\/s3$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

export const CreateEndpointResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EndpointArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
);

export type CreateEndpointResponseContent =
  typeof CreateEndpointResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const OutpostOfflineException = AccessDeniedException;

export type OutpostOfflineException = typeof OutpostOfflineException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointId: Schema_String.check(schemaPattern_6),
    OutpostId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteEndpointRequest = typeof DeleteEndpointRequest.Type;

export const ListEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListEndpointsRequest = typeof ListEndpointsRequest.Type;

export const ListOutpostsWithS3Request = ListEndpointsRequest;

export type ListOutpostsWithS3Request = typeof ListOutpostsWithS3Request.Type;

export const ListSharedEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_7,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    OutpostId: Schema_String.check(schemaPattern),
  }),
);

export type ListSharedEndpointsRequest = typeof ListSharedEndpointsRequest.Type;

export const EndpointAccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointAccessType" }),
);

export type EndpointAccessType = typeof EndpointAccessType.Type;

export const Outpost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    S3OutpostArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    OutpostId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    OwnerId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
    CapacityInBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Outpost" }),
);

export type Outpost = typeof Outpost.Type;

export const EndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointStatus" }),
);

export type EndpointStatus = typeof EndpointStatus.Type;

export const NetworkInterface = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkInterfaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "NetworkInterface" }),
);

export type NetworkInterface = typeof NetworkInterface.Type;

export const FailedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FailedReason" }),
);

export type FailedReason = typeof FailedReason.Type;

export const CreateEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutpostId: Schema_String.check(schemaPattern),
    SubnetId: Schema_String.check(schemaPattern_2),
    SecurityGroupId: Schema_String.check(schemaPattern_3),
    AccessType: Schema_optionalKey(optionalRestJsonMember(EndpointAccessType)),
    CustomerOwnedIpv4Pool: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }),
);

export type CreateEndpointRequest = typeof CreateEndpointRequest.Type;

export const ListOutpostsWithS3ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Outposts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Outpost)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type ListOutpostsWithS3ResponseContent =
  typeof ListOutpostsWithS3ResponseContent.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    OutpostsId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    CidrBlock: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: Schema_optionalKey(optionalRestJsonMember(EndpointStatus)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    NetworkInterfaces: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkInterface)),
    ),
    VpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SubnetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    SecurityGroupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    AccessType: Schema_optionalKey(optionalRestJsonMember(EndpointAccessType)),
    CustomerOwnedIpv4Pool: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    FailedReason: Schema_optionalKey(optionalRestJsonMember(FailedReason)),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const ListEndpointsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Endpoints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Endpoint)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListEndpointsResponseContent =
  typeof ListEndpointsResponseContent.Type;

export const ListSharedEndpointsResponseContent = ListEndpointsResponseContent;

export type ListSharedEndpointsResponseContent =
  typeof ListSharedEndpointsResponseContent.Type;
