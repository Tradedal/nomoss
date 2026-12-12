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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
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
  Schema_isPattern(new globalThis.RegExp("^attachment-([0-9a-f]{8,17})$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^connect-peer-([0-9a-f]{8,17})$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^core-network-([0-9a-f]{8,17})$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:subnet\\/subnet-[0-9a-f]{8,17}$|^$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:directconnect::[^:]{0,63}:dx-gateway\\/[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\\/vpn-[0-9a-f]{8,17}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^peering-([0-9a-f]{8,17})$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\\/vpc-[0-9a-f]{8,17}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^tgw-attach-([0-9a-f]{8,17})$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?-]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z\\.-]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^o-([0-9a-f]{8,17})$", "u")),
);

export const AcceptAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttachmentId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
  }),
);

export type AcceptAttachmentRequest = typeof AcceptAttachmentRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceType: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    RetryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const AssociateConnectPeerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ConnectPeerId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_3,
      ),
      DeviceId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      LinkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type AssociateConnectPeerRequest =
  typeof AssociateConnectPeerRequest.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
      ResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10000000),
            schemaPattern_2,
          ),
        ),
      ),
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10000000),
            schemaPattern_2,
          ),
        ),
      ),
      LimitCode: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
      ServiceCode: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AssociateCustomerGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CustomerGatewayArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      DeviceId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      LinkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type AssociateCustomerGatewayRequest =
  typeof AssociateCustomerGatewayRequest.Type;

export const AssociateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type AssociateLinkRequest = typeof AssociateLinkRequest.Type;

export const AssociateTransitGatewayConnectPeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayConnectPeerArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
      DeviceId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      LinkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type AssociateTransitGatewayConnectPeerRequest =
  typeof AssociateTransitGatewayConnectPeerRequest.Type;

export const CreateCoreNetworkPrefixListAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      PrefixListArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
      PrefixListAlias: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateCoreNetworkPrefixListAssociationRequest =
  typeof CreateCoreNetworkPrefixListAssociationRequest.Type;

export const CreateCoreNetworkPrefixListAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ),
      ),
      PrefixListArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      PrefixListAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateCoreNetworkPrefixListAssociationResponseContent =
  typeof CreateCoreNetworkPrefixListAssociationResponseContent.Type;

export const DeleteAttachmentRequest = AcceptAttachmentRequest;

export type DeleteAttachmentRequest = typeof DeleteAttachmentRequest.Type;

export const DeleteConnectPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectPeerId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_3,
    ),
  }),
);

export type DeleteConnectPeerRequest = typeof DeleteConnectPeerRequest.Type;

export const DeleteConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ConnectionId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const DeleteCoreNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_4,
    ),
  }),
);

export type DeleteCoreNetworkRequest = typeof DeleteCoreNetworkRequest.Type;

export const DeleteCoreNetworkPolicyVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      PolicyVersionId: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type DeleteCoreNetworkPolicyVersionRequest =
  typeof DeleteCoreNetworkPolicyVersionRequest.Type;

export const DeleteCoreNetworkPrefixListAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      PrefixListArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
  );

export type DeleteCoreNetworkPrefixListAssociationRequest =
  typeof DeleteCoreNetworkPrefixListAssociationRequest.Type;

export const DeleteCoreNetworkPrefixListAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ),
      ),
      PrefixListArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DeleteCoreNetworkPrefixListAssociationResponseContent =
  typeof DeleteCoreNetworkPrefixListAssociationResponseContent.Type;

export const DeleteDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteDeviceRequest = typeof DeleteDeviceRequest.Type;

export const DeleteGlobalNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteGlobalNetworkRequest = typeof DeleteGlobalNetworkRequest.Type;

export const DeleteLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteLinkRequest = typeof DeleteLinkRequest.Type;

export const DeletePeeringRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PeeringId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_8,
    ),
  }),
);

export type DeletePeeringRequest = typeof DeletePeeringRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1500),
        schemaPattern_2,
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteSiteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    SiteId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteSiteRequest = typeof DeleteSiteRequest.Type;

export const DeregisterTransitGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
);

export type DeregisterTransitGatewayRequest =
  typeof DeregisterTransitGatewayRequest.Type;

export const DescribeGlobalNetworksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalNetworkIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(50),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DescribeGlobalNetworksRequest =
  typeof DescribeGlobalNetworksRequest.Type;

export const DisassociateConnectPeerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ConnectPeerId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_3,
      ),
    }),
);

export type DisassociateConnectPeerRequest =
  typeof DisassociateConnectPeerRequest.Type;

export const DisassociateCustomerGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      CustomerGatewayArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
  );

export type DisassociateCustomerGatewayRequest =
  typeof DisassociateCustomerGatewayRequest.Type;

export const DisassociateLinkRequest = AssociateLinkRequest;

export type DisassociateLinkRequest = typeof DisassociateLinkRequest.Type;

export const DisassociateTransitGatewayConnectPeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayConnectPeerArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
  );

export type DisassociateTransitGatewayConnectPeerRequest =
  typeof DisassociateTransitGatewayConnectPeerRequest.Type;

export const ExecuteCoreNetworkChangeSetRequest =
  DeleteCoreNetworkPolicyVersionRequest;

export type ExecuteCoreNetworkChangeSetRequest =
  typeof ExecuteCoreNetworkChangeSetRequest.Type;

export const GetConnectAttachmentRequest = AcceptAttachmentRequest;

export type GetConnectAttachmentRequest =
  typeof GetConnectAttachmentRequest.Type;

export const GetConnectPeerRequest = DeleteConnectPeerRequest;

export type GetConnectPeerRequest = typeof GetConnectPeerRequest.Type;

export const GetConnectPeerAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ConnectPeerIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(50),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetConnectPeerAssociationsRequest =
  typeof GetConnectPeerAssociationsRequest.Type;

export const GetConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ConnectionIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    DeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetConnectionsRequest = typeof GetConnectionsRequest.Type;

export const GetCoreNetworkRequest = DeleteCoreNetworkRequest;

export type GetCoreNetworkRequest = typeof GetCoreNetworkRequest.Type;

export const GetCoreNetworkChangeEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      PolicyVersionId: Schema_Number.check(Schema_isFinite()),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetCoreNetworkChangeEventsRequest =
  typeof GetCoreNetworkChangeEventsRequest.Type;

export const GetCoreNetworkChangeSetRequest = GetCoreNetworkChangeEventsRequest;

export type GetCoreNetworkChangeSetRequest =
  typeof GetCoreNetworkChangeSetRequest.Type;

export const GetCustomerGatewayAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      CustomerGatewayArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetCustomerGatewayAssociationsRequest =
  typeof GetCustomerGatewayAssociationsRequest.Type;

export const GetDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SiteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetDevicesRequest = typeof GetDevicesRequest.Type;

export const GetDirectConnectGatewayAttachmentRequest = AcceptAttachmentRequest;

export type GetDirectConnectGatewayAttachmentRequest =
  typeof GetDirectConnectGatewayAttachmentRequest.Type;

export const GetLinkAssociationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetLinkAssociationsRequest = typeof GetLinkAssociationsRequest.Type;

export const GetLinksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SiteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Provider: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetLinksRequest = typeof GetLinksRequest.Type;

export const GetNetworkResourceCountsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type GetNetworkResourceCountsRequest =
  typeof GetNetworkResourceCountsRequest.Type;

export const GetNetworkResourceRelationshipsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      CoreNetworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ),
      ),
      RegisteredGatewayArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1500),
            schemaPattern_2,
          ),
        ),
      ),
      AwsRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
      AccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1500),
            schemaPattern_2,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetNetworkResourceRelationshipsRequest =
  typeof GetNetworkResourceRelationshipsRequest.Type;

export const GetNetworkResourcesRequest =
  GetNetworkResourceRelationshipsRequest;

export type GetNetworkResourcesRequest = typeof GetNetworkResourcesRequest.Type;

export const GetNetworkTelemetryRequest =
  GetNetworkResourceRelationshipsRequest;

export type GetNetworkTelemetryRequest = typeof GetNetworkTelemetryRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PolicyDocument: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10000000),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const GetRouteAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    RouteAnalysisId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
  }),
);

export type GetRouteAnalysisRequest = typeof GetRouteAnalysisRequest.Type;

export const GetSiteToSiteVpnAttachmentRequest = AcceptAttachmentRequest;

export type GetSiteToSiteVpnAttachmentRequest =
  typeof GetSiteToSiteVpnAttachmentRequest.Type;

export const GetSitesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    SiteIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetSitesRequest = typeof GetSitesRequest.Type;

export const GetTransitGatewayConnectPeerAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayConnectPeerArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetTransitGatewayConnectPeerAssociationsRequest =
  typeof GetTransitGatewayConnectPeerAssociationsRequest.Type;

export const GetTransitGatewayPeeringRequest = DeletePeeringRequest;

export type GetTransitGatewayPeeringRequest =
  typeof GetTransitGatewayPeeringRequest.Type;

export const GetTransitGatewayRegistrationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(500),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetTransitGatewayRegistrationsRequest =
  typeof GetTransitGatewayRegistrationsRequest.Type;

export const GetTransitGatewayRouteTableAttachmentRequest =
  AcceptAttachmentRequest;

export type GetTransitGatewayRouteTableAttachmentRequest =
  typeof GetTransitGatewayRouteTableAttachmentRequest.Type;

export const GetVpcAttachmentRequest = AcceptAttachmentRequest;

export type GetVpcAttachmentRequest = typeof GetVpcAttachmentRequest.Type;

export const ListAttachmentRoutingPolicyAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      AttachmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAttachmentRoutingPolicyAssociationsRequest =
  typeof ListAttachmentRoutingPolicyAssociationsRequest.Type;

export const ListConnectPeersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    ConnectAttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListConnectPeersRequest = typeof ListConnectPeersRequest.Type;

export const ListCoreNetworkPolicyVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkPolicyVersionsRequest =
  typeof ListCoreNetworkPolicyVersionsRequest.Type;

export const ListCoreNetworkPrefixListAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      PrefixListArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkPrefixListAssociationsRequest =
  typeof ListCoreNetworkPrefixListAssociationsRequest.Type;

export const ListCoreNetworksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListCoreNetworksRequest = typeof ListCoreNetworksRequest.Type;

export const ListOrganizationServiceAccessStatusRequest =
  ListCoreNetworksRequest;

export type ListOrganizationServiceAccessStatusRequest =
  typeof ListOrganizationServiceAccessStatusRequest.Type;

export const ListTagsForResourceRequest = DeleteResourcePolicyRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutAttachmentRoutingPolicyLabelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      AttachmentId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      RoutingPolicyLabel: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type PutAttachmentRoutingPolicyLabelRequest =
  typeof PutAttachmentRoutingPolicyLabelRequest.Type;

export const PutAttachmentRoutingPolicyLabelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ),
      ),
      AttachmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      RoutingPolicyLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type PutAttachmentRoutingPolicyLabelResponseContent =
  typeof PutAttachmentRoutingPolicyLabelResponseContent.Type;

export const PutCoreNetworkPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      PolicyDocument: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      LatestVersionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type PutCoreNetworkPolicyRequest =
  typeof PutCoreNetworkPolicyRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyDocument: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1500),
      schemaPattern_2,
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const RegisterTransitGatewayRequest = DeregisterTransitGatewayRequest;

export type RegisterTransitGatewayRequest =
  typeof RegisterTransitGatewayRequest.Type;

export const RejectAttachmentRequest = AcceptAttachmentRequest;

export type RejectAttachmentRequest = typeof RejectAttachmentRequest.Type;

export const RemoveAttachmentRoutingPolicyLabelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      AttachmentId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
    }),
  );

export type RemoveAttachmentRoutingPolicyLabelRequest =
  typeof RemoveAttachmentRoutingPolicyLabelRequest.Type;

export const RemoveAttachmentRoutingPolicyLabelResponseContent =
  PutAttachmentRoutingPolicyLabelResponseContent;

export type RemoveAttachmentRoutingPolicyLabelResponseContent =
  typeof RemoveAttachmentRoutingPolicyLabelResponseContent.Type;

export const RestoreCoreNetworkPolicyVersionRequest =
  DeleteCoreNetworkPolicyVersionRequest;

export type RestoreCoreNetworkPolicyVersionRequest =
  typeof RestoreCoreNetworkPolicyVersionRequest.Type;

export const StartOrganizationServiceAccessUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Action: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
      ),
    }),
  );

export type StartOrganizationServiceAccessUpdateRequest =
  typeof StartOrganizationServiceAccessUpdateRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1500),
      schemaPattern_2,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ConnectionId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectedLinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const UpdateCoreNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_4,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateCoreNetworkRequest = typeof UpdateCoreNetworkRequest.Type;

export const UpdateDirectConnectGatewayAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      EdgeLocations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(63),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    }),
  );

export type UpdateDirectConnectGatewayAttachmentRequest =
  typeof UpdateDirectConnectGatewayAttachmentRequest.Type;

export const UpdateGlobalNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateGlobalNetworkRequest = typeof UpdateGlobalNetworkRequest.Type;

export const ExceptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ExceptionContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExceptionContextMap = typeof ExceptionContextMap.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const NatGatewaySupportValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NatGatewaySupportValue" }),
);

export type NatGatewaySupportValue = typeof NatGatewaySupportValue.Type;

export const NatRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleNumber: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(32766).annotate({
        expected: "a value less than or equal to 32766",
      }),
    ),
    MatchSourceCidr: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    NatCidr: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "NatRuleRequest" }),
);

export type NatRuleRequest = typeof NatRuleRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BgpOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PeerAsn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "BgpOptions" }),
);

export type BgpOptions = typeof BgpOptions.Type;

export const CoreNetworkPolicyError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CoreNetworkPolicyError" }),
);

export type CoreNetworkPolicyError = typeof CoreNetworkPolicyError.Type;

export const AWSLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Zone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SubnetArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "AWSLocation" }),
);

export type AWSLocation = typeof AWSLocation.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Latitude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Longitude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Location", format: "password" }),
);

export type Location = typeof Location.Type;

export const Bandwidth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UploadSpeed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DownloadSpeed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Bandwidth" }),
);

export type Bandwidth = typeof Bandwidth.Type;

export const VpcOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Ipv6Support: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ApplianceModeSupport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DnsSupport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    SecurityGroupReferencingSupport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "VpcOptions" }),
);

export type VpcOptions = typeof VpcOptions.Type;

export const CoreNetworkPolicyAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoreNetworkPolicyAlias" }),
);

export type CoreNetworkPolicyAlias = typeof CoreNetworkPolicyAlias.Type;

export const NetworkResourceCount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Count: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "NetworkResourceCount" }),
);

export type NetworkResourceCount = typeof NetworkResourceCount.Type;

export const Relationship = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    From: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    To: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Relationship" }),
);

export type Relationship = typeof Relationship.Type;

export const RouteState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteState" }),
);

export type RouteState = typeof RouteState.Type;

export const RouteType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteType" }),
);

export type RouteType = typeof RouteType.Type;

export const FilterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_11,
      ),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ).annotate({
      identifier: "FilterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FilterMap = typeof FilterMap.Type;

export const CoreNetworkSegmentEdgeIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ),
      ),
      SegmentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      EdgeLocation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "CoreNetworkSegmentEdgeIdentifier" }),
  );

export type CoreNetworkSegmentEdgeIdentifier =
  typeof CoreNetworkSegmentEdgeIdentifier.Type;

export const CoreNetworkNetworkFunctionGroupIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ),
      ),
      NetworkFunctionGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      EdgeLocation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "CoreNetworkNetworkFunctionGroupIdentifier" }),
  );

export type CoreNetworkNetworkFunctionGroupIdentifier =
  typeof CoreNetworkNetworkFunctionGroupIdentifier.Type;

export const RouteTableType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteTableType" }),
);

export type RouteTableType = typeof RouteTableType.Type;

export const AttachmentRoutingPolicyAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      PendingRoutingPolicies: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      AssociatedRoutingPolicies: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      RoutingPolicyLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "AttachmentRoutingPolicyAssociationSummary" }),
  );

export type AttachmentRoutingPolicyAssociationSummary =
  typeof AttachmentRoutingPolicyAssociationSummary.Type;

export const AttachmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttachmentType" }),
);

export type AttachmentType = typeof AttachmentType.Type;

export const AttachmentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttachmentState" }),
);

export type AttachmentState = typeof AttachmentState.Type;

export const PrefixListAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    PrefixListArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    PrefixListAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "PrefixListAssociation" }),
);

export type PrefixListAssociation = typeof PrefixListAssociation.Type;

export const PeeringType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PeeringType" }),
);

export type PeeringType = typeof PeeringType.Type;

export const PeeringState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PeeringState" }),
);

export type PeeringState = typeof PeeringState.Type;

export const RouteAnalysisEndpointOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayAttachmentArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      IpAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "RouteAnalysisEndpointOptionsSpecification" }),
  );

export type RouteAnalysisEndpointOptionsSpecification =
  typeof RouteAnalysisEndpointOptionsSpecification.Type;

export const NatGatewaySupportState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NatGatewaySupportState" }),
);

export type NatGatewaySupportState = typeof NatGatewaySupportState.Type;

export const NetworkResourceMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "NetworkResourceMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NetworkResourceMetadataMap = typeof NetworkResourceMetadataMap.Type;

export const ConnectPeerAssociationState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ConnectPeerAssociationState" }),
);

export type ConnectPeerAssociationState =
  typeof ConnectPeerAssociationState.Type;

export const CustomerGatewayAssociationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "CustomerGatewayAssociationState" }),
);

export type CustomerGatewayAssociationState =
  typeof CustomerGatewayAssociationState.Type;

export const LinkAssociationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LinkAssociationState" }),
);

export type LinkAssociationState = typeof LinkAssociationState.Type;

export const TransitGatewayConnectPeerAssociationState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "TransitGatewayConnectPeerAssociationState",
    }),
  );

export type TransitGatewayConnectPeerAssociationState =
  typeof TransitGatewayConnectPeerAssociationState.Type;

export const TunnelProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TunnelProtocol" }),
);

export type TunnelProtocol = typeof TunnelProtocol.Type;

export const ConnectPeerState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectPeerState" }),
);

export type ConnectPeerState = typeof ConnectPeerState.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = typeof ConnectionState.Type;

export const CoreNetworkState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoreNetworkState" }),
);

export type CoreNetworkState = typeof CoreNetworkState.Type;

export const CoreNetworkSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SharedSegments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "CoreNetworkSegment" }),
);

export type CoreNetworkSegment = typeof CoreNetworkSegment.Type;

export const CoreNetworkEdge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EdgeLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    Asn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InsideCidrBlocks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "CoreNetworkEdge" }),
);

export type CoreNetworkEdge = typeof CoreNetworkEdge.Type;

export const DeviceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceState" }),
);

export type DeviceState = typeof DeviceState.Type;

export const GlobalNetworkState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GlobalNetworkState" }),
);

export type GlobalNetworkState = typeof GlobalNetworkState.Type;

export const LinkState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LinkState" }),
);

export type LinkState = typeof LinkState.Type;

export const SiteState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SiteState" }),
);

export type SiteState = typeof SiteState.Type;

export const ChangeSetState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeSetState" }),
);

export type ChangeSetState = typeof ChangeSetState.Type;

export const ChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeType" }),
);

export type ChangeType = typeof ChangeType.Type;

export const ChangeAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeAction" }),
);

export type ChangeAction = typeof ChangeAction.Type;

export const ChangeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeStatus" }),
);

export type ChangeStatus = typeof ChangeStatus.Type;

export const NetworkRouteDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkAttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    TransitGatewayAttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    SegmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NetworkFunctionGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkRouteDestination" }),
);

export type NetworkRouteDestination = typeof NetworkRouteDestination.Type;

export const RouteAnalysisStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RouteAnalysisStatus" }),
);

export type RouteAnalysisStatus = typeof RouteAnalysisStatus.Type;

export const RouteAnalysisEndpointOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TransitGatewayAttachmentArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      TransitGatewayArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      IpAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "RouteAnalysisEndpointOptions" }),
);

export type RouteAnalysisEndpointOptions =
  typeof RouteAnalysisEndpointOptions.Type;

export const RoutingInformationNextHop = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IpAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkAttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SegmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "RoutingInformationNextHop" }),
);

export type RoutingInformationNextHop = typeof RoutingInformationNextHop.Type;

export const AccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    SLRDeploymentStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
  }).annotate({ identifier: "AccountStatus" }),
);

export type AccountStatus = typeof AccountStatus.Type;

export const NatRuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NatRuleState" }),
);

export type NatRuleState = typeof NatRuleState.Type;

export const AttachmentErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AttachmentErrorCode" }),
);

export type AttachmentErrorCode = typeof AttachmentErrorCode.Type;

export const ConnectPeerBgpConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CoreNetworkAsn: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PeerAsn: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CoreNetworkAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
      PeerAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ConnectPeerBgpConfiguration" }),
);

export type ConnectPeerBgpConfiguration =
  typeof ConnectPeerBgpConfiguration.Type;

export const ConnectPeerErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectPeerErrorCode" }),
);

export type ConnectPeerErrorCode = typeof ConnectPeerErrorCode.Type;

export const ServiceInsertionSegments = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SendVia: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SendTo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ServiceInsertionSegments" }),
);

export type ServiceInsertionSegments = typeof ServiceInsertionSegments.Type;

export const PeeringErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PeeringErrorCode" }),
);

export type PeeringErrorCode = typeof PeeringErrorCode.Type;

export const PermissionsErrorContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MissingPermission: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "PermissionsErrorContext" }),
);

export type PermissionsErrorContext = typeof PermissionsErrorContext.Type;

export const TransitGatewayRegistrationState = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "TransitGatewayRegistrationState" }),
);

export type TransitGatewayRegistrationState =
  typeof TransitGatewayRegistrationState.Type;

export const RoutingPolicyDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RoutingPolicyDirection" }),
);

export type RoutingPolicyDirection = typeof RoutingPolicyDirection.Type;

export const RoutingPolicyAssociationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RoutingPolicyNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      SharedSegments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "RoutingPolicyAssociationDetail" }),
);

export type RoutingPolicyAssociationDetail =
  typeof RoutingPolicyAssociationDetail.Type;

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof ConnectionType.Type;

export const ConnectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionStatus" }),
);

export type ConnectionStatus = typeof ConnectionStatus.Type;

export const SegmentActionServiceInsertion = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SegmentActionServiceInsertion" }),
);

export type SegmentActionServiceInsertion =
  typeof SegmentActionServiceInsertion.Type;

export const SendViaMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SendViaMode" }),
);

export type SendViaMode = typeof SendViaMode.Type;

export const WhenSentTo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WhenSentToSegmentsList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "WhenSentTo" }),
);

export type WhenSentTo = typeof WhenSentTo.Type;

export const RouteAnalysisCompletionResultCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "RouteAnalysisCompletionResultCode" }),
  );

export type RouteAnalysisCompletionResultCode =
  typeof RouteAnalysisCompletionResultCode.Type;

export const RouteAnalysisCompletionReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "RouteAnalysisCompletionReasonCode" }),
  );

export type RouteAnalysisCompletionReasonCode =
  typeof RouteAnalysisCompletionReasonCode.Type;

export const ReasonContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "ReasonContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ReasonContextMap = typeof ReasonContextMap.Type;

export const NetworkResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegisteredGatewayArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Definition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NameTag: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    IsMiddlebox: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "NetworkResourceSummary" }),
);

export type NetworkResourceSummary = typeof NetworkResourceSummary.Type;

export const NetworkFunctionGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkFunctionGroup" }),
);

export type NetworkFunctionGroup = typeof NetworkFunctionGroup.Type;

export const EdgeOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EdgeSets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    ),
    UseEdge: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "EdgeOverride" }),
);

export type EdgeOverride = typeof EdgeOverride.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceType: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Context: Schema_optionalKey(optionalRestJsonMember(ExceptionContextMap)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    Fields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const UpdateAttachmentNatConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      NatGatewaySupport: Schema_optionalKey(
        optionalRestJsonMember(NatGatewaySupportValue),
      ),
      NatSystemRouteSupport: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      NatGatewayRules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRuleRequest).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateAttachmentNatConfigurationRequest =
  typeof UpdateAttachmentNatConfigurationRequest.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ConnectedDeviceId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectedLinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const CreateCoreNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    PolicyDocument: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateCoreNetworkRequest = typeof CreateCoreNetworkRequest.Type;

export const CreateDirectConnectGatewayAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      DirectConnectGatewayArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_6,
      ),
      RoutingPolicyLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      EdgeLocations: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
      NatGatewaySupport: Schema_optionalKey(
        optionalRestJsonMember(NatGatewaySupportValue),
      ),
      NatSystemRouteSupport: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      NatGatewayRules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRuleRequest).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateDirectConnectGatewayAttachmentRequest =
  typeof CreateDirectConnectGatewayAttachmentRequest.Type;

export const CreateGlobalNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateGlobalNetworkRequest = typeof CreateGlobalNetworkRequest.Type;

export const CreateSiteToSiteVpnAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      VpnConnectionArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_7,
      ),
      RoutingPolicyLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NatGatewaySupport: Schema_optionalKey(
        optionalRestJsonMember(NatGatewaySupportValue),
      ),
      NatSystemRouteSupport: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      NatGatewayRules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRuleRequest).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateSiteToSiteVpnAttachmentRequest =
  typeof CreateSiteToSiteVpnAttachmentRequest.Type;

export const CreateTransitGatewayPeeringRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      TransitGatewayArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateTransitGatewayPeeringRequest =
  typeof CreateTransitGatewayPeeringRequest.Type;

export const CreateTransitGatewayRouteTableAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PeeringId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_8,
      ),
      TransitGatewayRouteTableArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_2,
      ),
      RoutingPolicyLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateTransitGatewayRouteTableAttachmentRequest =
  typeof CreateTransitGatewayRouteTableAttachmentRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TagList: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1500),
      schemaPattern_2,
    ),
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ProposedSegmentChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    AttachmentPolicyRuleNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ProposedSegmentChange" }),
);

export type ProposedSegmentChange = typeof ProposedSegmentChange.Type;

export const ProposedNetworkFunctionGroupChange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      AttachmentPolicyRuleNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NetworkFunctionGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ProposedNetworkFunctionGroupChange" }),
  );

export type ProposedNetworkFunctionGroupChange =
  typeof ProposedNetworkFunctionGroupChange.Type;

export const CreateConnectPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectAttachmentId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    CoreNetworkAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    PeerAddress: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    BgpOptions: Schema_optionalKey(optionalRestJsonMember(BgpOptions)),
    InsideCidrBlocks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SubnetArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type CreateConnectPeerRequest = typeof CreateConnectPeerRequest.Type;

export const CoreNetworkPolicyException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Errors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CoreNetworkPolicyError)),
    ),
  }),
);

export type CoreNetworkPolicyException = typeof CoreNetworkPolicyException.Type;

export const CreateDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    AWSLocation: Schema_optionalKey(optionalRestJsonMember(AWSLocation)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Vendor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SerialNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: Schema_optionalKey(optionalRestJsonMember(Location)),
    SiteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateDeviceRequest = typeof CreateDeviceRequest.Type;

export const CreateSiteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: Schema_optionalKey(optionalRestJsonMember(Location)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateSiteRequest = typeof CreateSiteRequest.Type;

export const UpdateDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    AWSLocation: Schema_optionalKey(optionalRestJsonMember(AWSLocation)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Vendor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SerialNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: Schema_optionalKey(optionalRestJsonMember(Location)),
    SiteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateDeviceRequest = typeof UpdateDeviceRequest.Type;

export const UpdateSiteRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    SiteId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: Schema_optionalKey(optionalRestJsonMember(Location)),
  }),
);

export type UpdateSiteRequest = typeof UpdateSiteRequest.Type;

export const CreateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Bandwidth: Bandwidth,
    Provider: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SiteId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateLinkRequest = typeof CreateLinkRequest.Type;

export const UpdateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Bandwidth: Schema_optionalKey(optionalRestJsonMember(Bandwidth)),
    Provider: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateLinkRequest = typeof UpdateLinkRequest.Type;

export const CreateVpcAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_4,
    ),
    VpcArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(500),
      schemaPattern_9,
    ),
    SubnetArns: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
        schemaPattern_5,
      ),
    ),
    Options: Schema_optionalKey(optionalRestJsonMember(VpcOptions)),
    RoutingPolicyLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NatGatewaySupport: Schema_optionalKey(
      optionalRestJsonMember(NatGatewaySupportValue),
    ),
    NatGatewayRules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NatRuleRequest).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateVpcAttachmentRequest = typeof CreateVpcAttachmentRequest.Type;

export const UpdateVpcAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttachmentId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern,
    ),
    AddSubnetArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
    ),
    RemoveSubnetArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
    ),
    Options: Schema_optionalKey(optionalRestJsonMember(VpcOptions)),
  }),
);

export type UpdateVpcAttachmentRequest = typeof UpdateVpcAttachmentRequest.Type;

export const GetCoreNetworkPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      PolicyVersionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Alias: Schema_optionalKey(optionalRestJsonMember(CoreNetworkPolicyAlias)),
    }),
);

export type GetCoreNetworkPolicyRequest =
  typeof GetCoreNetworkPolicyRequest.Type;

export const GetNetworkResourceCountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NetworkResourceCounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkResourceCount)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetNetworkResourceCountsResponseContent =
  typeof GetNetworkResourceCountsResponseContent.Type;

export const GetNetworkResourceRelationshipsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Relationships: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Relationship)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetNetworkResourceRelationshipsResponseContent =
  typeof GetNetworkResourceRelationshipsResponseContent.Type;

export const ListAttachmentNatConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_4,
          ),
        ),
      ),
      AttachmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      Filters: Schema_optionalKey(optionalRestJsonMember(FilterMap)),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAttachmentNatConfigurationsRequest =
  typeof ListAttachmentNatConfigurationsRequest.Type;

export const ListCoreNetworkRoutingInformationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      SegmentName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      EdgeLocation: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_2,
      ),
      NextHopFilters: Schema_optionalKey(optionalRestJsonMember(FilterMap)),
      ExactPrefixMatches: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      LongestPrefixMatches: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      SubnetOfMatches: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      SupernetOfMatches: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      LocalPreferenceMatches: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      ExactAsPathMatches: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MedMatches: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      CommunityMatches: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkRoutingInformationRequest =
  typeof ListCoreNetworkRoutingInformationRequest.Type;

export const RouteTableIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransitGatewayRouteTableArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkSegmentEdge: Schema_optionalKey(
      optionalRestJsonMember(CoreNetworkSegmentEdgeIdentifier),
    ),
    CoreNetworkNetworkFunctionGroup: Schema_optionalKey(
      optionalRestJsonMember(CoreNetworkNetworkFunctionGroupIdentifier),
    ),
  }).annotate({ identifier: "RouteTableIdentifier" }),
);

export type RouteTableIdentifier = typeof RouteTableIdentifier.Type;

export const ListAttachmentRoutingPolicyAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentRoutingPolicyAssociations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AttachmentRoutingPolicyAssociationSummary),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAttachmentRoutingPolicyAssociationsResponseContent =
  typeof ListAttachmentRoutingPolicyAssociationsResponseContent.Type;

export const ListAttachmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    AttachmentType: Schema_optionalKey(optionalRestJsonMember(AttachmentType)),
    EdgeLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(AttachmentState)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListAttachmentsRequest = typeof ListAttachmentsRequest.Type;

export const ListCoreNetworkPrefixListAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PrefixListAssociations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PrefixListAssociation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkPrefixListAssociationsResponseContent =
  typeof ListCoreNetworkPrefixListAssociationsResponseContent.Type;

export const ListPeeringsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    PeeringType: Schema_optionalKey(optionalRestJsonMember(PeeringType)),
    EdgeLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(PeeringState)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListPeeringsRequest = typeof ListPeeringsRequest.Type;

export const StartRouteAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Source: RouteAnalysisEndpointOptionsSpecification,
    Destination: RouteAnalysisEndpointOptionsSpecification,
    IncludeReturnPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    UseMiddleboxes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type StartRouteAnalysisRequest = typeof StartRouteAnalysisRequest.Type;

export const UpdateNetworkResourceMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ResourceArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1500),
        schemaPattern_2,
      ),
      Metadata: NetworkResourceMetadataMap,
    }),
  );

export type UpdateNetworkResourceMetadataRequest =
  typeof UpdateNetworkResourceMetadataRequest.Type;

export const UpdateNetworkResourceMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1500),
            schemaPattern_2,
          ),
        ),
      ),
      Metadata: Schema_optionalKey(
        optionalRestJsonMember(NetworkResourceMetadataMap),
      ),
    }),
  );

export type UpdateNetworkResourceMetadataResponseContent =
  typeof UpdateNetworkResourceMetadataResponseContent.Type;

export const NetworkResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegisteredGatewayArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    AwsRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    Definition: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    DefinitionTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    Metadata: Schema_optionalKey(
      optionalRestJsonMember(NetworkResourceMetadataMap),
    ),
  }).annotate({ identifier: "NetworkResource" }),
);

export type NetworkResource = typeof NetworkResource.Type;

export const ConnectPeerAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectPeerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_3,
        ),
      ),
    ),
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(ConnectPeerAssociationState),
    ),
  }).annotate({ identifier: "ConnectPeerAssociation" }),
);

export type ConnectPeerAssociation = typeof ConnectPeerAssociation.Type;

export const CustomerGatewayAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomerGatewayArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(CustomerGatewayAssociationState),
    ),
  }).annotate({ identifier: "CustomerGatewayAssociation" }),
);

export type CustomerGatewayAssociation = typeof CustomerGatewayAssociation.Type;

export const LinkAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkAssociationState: Schema_optionalKey(
      optionalRestJsonMember(LinkAssociationState),
    ),
  }).annotate({ identifier: "LinkAssociation" }),
);

export type LinkAssociation = typeof LinkAssociation.Type;

export const TransitGatewayConnectPeerAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayConnectPeerArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      GlobalNetworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
      DeviceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
      LinkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
      State: Schema_optionalKey(
        optionalRestJsonMember(TransitGatewayConnectPeerAssociationState),
      ),
    }).annotate({ identifier: "TransitGatewayConnectPeerAssociation" }),
  );

export type TransitGatewayConnectPeerAssociation =
  typeof TransitGatewayConnectPeerAssociation.Type;

export const ConnectAttachmentOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Protocol: Schema_optionalKey(optionalRestJsonMember(TunnelProtocol)),
  }).annotate({ identifier: "ConnectAttachmentOptions" }),
);

export type ConnectAttachmentOptions = typeof ConnectAttachmentOptions.Type;

export const ConnectPeerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    ConnectAttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    ConnectPeerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_3,
        ),
      ),
    ),
    EdgeLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectPeerState: Schema_optionalKey(
      optionalRestJsonMember(ConnectPeerState),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    SubnetArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectPeerSummary" }),
);

export type ConnectPeerSummary = typeof ConnectPeerSummary.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectedDeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectedLinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(ConnectionState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const CoreNetworkSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    CoreNetworkArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(CoreNetworkState)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "CoreNetworkSummary" }),
);

export type CoreNetworkSummary = typeof CoreNetworkSummary.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    AWSLocation: Schema_optionalKey(optionalRestJsonMember(AWSLocation)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Vendor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SerialNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: Schema_optionalKey(optionalRestJsonMember(Location)),
    SiteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(DeviceState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const GlobalNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(GlobalNetworkState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "GlobalNetwork" }),
);

export type GlobalNetwork = typeof GlobalNetwork.Type;

export const Link = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LinkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    SiteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Bandwidth: Schema_optionalKey(optionalRestJsonMember(Bandwidth)),
    Provider: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(LinkState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "Link" }),
);

export type Link = typeof Link.Type;

export const Site = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SiteId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    SiteArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: Schema_optionalKey(optionalRestJsonMember(Location)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(SiteState)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "Site" }),
);

export type Site = typeof Site.Type;

export const CoreNetworkPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    PolicyVersionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Alias: Schema_optionalKey(optionalRestJsonMember(CoreNetworkPolicyAlias)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ChangeSetState: Schema_optionalKey(optionalRestJsonMember(ChangeSetState)),
    PolicyErrors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CoreNetworkPolicyError)),
    ),
    PolicyDocument: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CoreNetworkPolicy" }),
);

export type CoreNetworkPolicy = typeof CoreNetworkPolicy.Type;

export const CoreNetworkPolicyVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    PolicyVersionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Alias: Schema_optionalKey(optionalRestJsonMember(CoreNetworkPolicyAlias)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ChangeSetState: Schema_optionalKey(optionalRestJsonMember(ChangeSetState)),
  }).annotate({ identifier: "CoreNetworkPolicyVersion" }),
);

export type CoreNetworkPolicyVersion = typeof CoreNetworkPolicyVersion.Type;

export const NetworkRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DestinationCidrBlock: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Destinations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkRouteDestination)),
    ),
    PrefixListId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(RouteState)),
    Type: Schema_optionalKey(optionalRestJsonMember(RouteType)),
  }).annotate({ identifier: "NetworkRoute" }),
);

export type NetworkRoute = typeof NetworkRoute.Type;

export const CoreNetworkRoutingInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Prefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NextHop: Schema_optionalKey(
        optionalRestJsonMember(RoutingInformationNextHop),
      ),
      LocalPreference: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Med: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      AsPath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      Communities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "CoreNetworkRoutingInformation" }),
);

export type CoreNetworkRoutingInformation =
  typeof CoreNetworkRoutingInformation.Type;

export const OrganizationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OrganizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_13,
        ),
      ),
    ),
    OrganizationAwsServiceAccessStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    SLRDeploymentStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
        ),
      ),
    ),
    AccountStatusList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AccountStatus)),
    ),
  }).annotate({ identifier: "OrganizationStatus" }),
);

export type OrganizationStatus = typeof OrganizationStatus.Type;

export const NatRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(32766).annotate({
            expected: "a value less than or equal to 32766",
          }),
        ),
      ),
    ),
    MatchSourceCidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    NatCidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(NatRuleState)),
  }).annotate({ identifier: "NatRule" }),
);

export type NatRule = typeof NatRule.Type;

export const AttachmentError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(AttachmentErrorCode)),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    RequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AttachmentError" }),
);

export type AttachmentError = typeof AttachmentError.Type;

export const ConnectPeerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    PeerAddress: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    InsideCidrBlocks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    Protocol: Schema_optionalKey(optionalRestJsonMember(TunnelProtocol)),
    BgpConfigurations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ConnectPeerBgpConfiguration)),
    ),
  }).annotate({ identifier: "ConnectPeerConfiguration" }),
);

export type ConnectPeerConfiguration = typeof ConnectPeerConfiguration.Type;

export const ConnectPeerError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(ConnectPeerErrorCode)),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    RequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectPeerError" }),
);

export type ConnectPeerError = typeof ConnectPeerError.Type;

export const CoreNetworkNetworkFunctionGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      EdgeLocations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(63),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      Segments: Schema_optionalKey(
        optionalRestJsonMember(ServiceInsertionSegments),
      ),
    }).annotate({ identifier: "CoreNetworkNetworkFunctionGroup" }),
);

export type CoreNetworkNetworkFunctionGroup =
  typeof CoreNetworkNetworkFunctionGroup.Type;

export const PeeringError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(PeeringErrorCode)),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    RequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    MissingPermissionsContext: Schema_optionalKey(
      optionalRestJsonMember(PermissionsErrorContext),
    ),
  }).annotate({ identifier: "PeeringError" }),
);

export type PeeringError = typeof PeeringError.Type;

export const TransitGatewayRegistrationStateReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Code: Schema_optionalKey(
        optionalRestJsonMember(TransitGatewayRegistrationState),
      ),
      Message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "TransitGatewayRegistrationStateReason" }),
  );

export type TransitGatewayRegistrationStateReason =
  typeof TransitGatewayRegistrationStateReason.Type;

export const CoreNetworkChangeEventValues = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EdgeLocation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
      PeerEdgeLocation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
      RoutingPolicyDirection: Schema_optionalKey(
        optionalRestJsonMember(RoutingPolicyDirection),
      ),
      SegmentName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NetworkFunctionGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      AttachmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      Cidr: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      RoutingPolicyAssociationDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingPolicyAssociationDetail)),
      ),
    }).annotate({ identifier: "CoreNetworkChangeEventValues" }),
);

export type CoreNetworkChangeEventValues =
  typeof CoreNetworkChangeEventValues.Type;

export const ConnectionHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(ConnectionType)),
    Status: Schema_optionalKey(optionalRestJsonMember(ConnectionStatus)),
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ConnectionHealth" }),
);

export type ConnectionHealth = typeof ConnectionHealth.Type;

export const RouteAnalysisCompletion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResultCode: Schema_optionalKey(
      optionalRestJsonMember(RouteAnalysisCompletionResultCode),
    ),
    ReasonCode: Schema_optionalKey(
      optionalRestJsonMember(RouteAnalysisCompletionReasonCode),
    ),
    ReasonContext: Schema_optionalKey(optionalRestJsonMember(ReasonContextMap)),
  }).annotate({ identifier: "RouteAnalysisCompletion" }),
);

export type RouteAnalysisCompletion = typeof RouteAnalysisCompletion.Type;

export const PathComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sequence: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Resource: Schema_optionalKey(
      optionalRestJsonMember(NetworkResourceSummary),
    ),
    DestinationCidrBlock: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "PathComponent" }),
);

export type PathComponent = typeof PathComponent.Type;

export const Via = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NetworkFunctionGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkFunctionGroup)),
    ),
    WithEdgeOverrides: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EdgeOverride)),
    ),
  }).annotate({ identifier: "Via" }),
);

export type Via = typeof Via.Type;

export const GetNetworkRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(50),
      schemaPattern_2,
    ),
    RouteTableIdentifier: RouteTableIdentifier,
    ExactCidrMatches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    LongestPrefixMatches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SubnetOfMatches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SupernetOfMatches: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    PrefixListIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    States: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RouteState)),
    ),
    Types: Schema_optionalKey(optionalRestJsonMember(Schema_Array(RouteType))),
    DestinationFilters: Schema_optionalKey(optionalRestJsonMember(FilterMap)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetNetworkRoutesRequest = typeof GetNetworkRoutesRequest.Type;

export const GetNetworkResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NetworkResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkResource)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetNetworkResourcesResponseContent =
  typeof GetNetworkResourcesResponseContent.Type;

export const AssociateConnectPeerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectPeerAssociation: Schema_optionalKey(
        optionalRestJsonMember(ConnectPeerAssociation),
      ),
    }),
  );

export type AssociateConnectPeerResponseContent =
  typeof AssociateConnectPeerResponseContent.Type;

export const DisassociateConnectPeerResponseContent =
  AssociateConnectPeerResponseContent;

export type DisassociateConnectPeerResponseContent =
  typeof DisassociateConnectPeerResponseContent.Type;

export const GetConnectPeerAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectPeerAssociations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectPeerAssociation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetConnectPeerAssociationsResponseContent =
  typeof GetConnectPeerAssociationsResponseContent.Type;

export const AssociateCustomerGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomerGatewayAssociation: Schema_optionalKey(
        optionalRestJsonMember(CustomerGatewayAssociation),
      ),
    }),
  );

export type AssociateCustomerGatewayResponseContent =
  typeof AssociateCustomerGatewayResponseContent.Type;

export const DisassociateCustomerGatewayResponseContent =
  AssociateCustomerGatewayResponseContent;

export type DisassociateCustomerGatewayResponseContent =
  typeof DisassociateCustomerGatewayResponseContent.Type;

export const GetCustomerGatewayAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomerGatewayAssociations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CustomerGatewayAssociation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetCustomerGatewayAssociationsResponseContent =
  typeof GetCustomerGatewayAssociationsResponseContent.Type;

export const AssociateLinkResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LinkAssociation: Schema_optionalKey(
        optionalRestJsonMember(LinkAssociation),
      ),
    }),
);

export type AssociateLinkResponseContent =
  typeof AssociateLinkResponseContent.Type;

export const DisassociateLinkResponseContent = AssociateLinkResponseContent;

export type DisassociateLinkResponseContent =
  typeof DisassociateLinkResponseContent.Type;

export const GetLinkAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LinkAssociations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LinkAssociation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetLinkAssociationsResponseContent =
  typeof GetLinkAssociationsResponseContent.Type;

export const AssociateTransitGatewayConnectPeerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayConnectPeerAssociation: Schema_optionalKey(
        optionalRestJsonMember(TransitGatewayConnectPeerAssociation),
      ),
    }),
  );

export type AssociateTransitGatewayConnectPeerResponseContent =
  typeof AssociateTransitGatewayConnectPeerResponseContent.Type;

export const DisassociateTransitGatewayConnectPeerResponseContent =
  AssociateTransitGatewayConnectPeerResponseContent;

export type DisassociateTransitGatewayConnectPeerResponseContent =
  typeof DisassociateTransitGatewayConnectPeerResponseContent.Type;

export const GetTransitGatewayConnectPeerAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayConnectPeerAssociations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(TransitGatewayConnectPeerAssociation),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetTransitGatewayConnectPeerAssociationsResponseContent =
  typeof GetTransitGatewayConnectPeerAssociationsResponseContent.Type;

export const CreateConnectAttachmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CoreNetworkId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern_4,
      ),
      EdgeLocation: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_2,
      ),
      TransportAttachmentId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(50),
        schemaPattern,
      ),
      RoutingPolicyLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NatGatewaySupport: Schema_optionalKey(
        optionalRestJsonMember(NatGatewaySupportValue),
      ),
      NatGatewayRules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRuleRequest).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      Options: ConnectAttachmentOptions,
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateConnectAttachmentRequest =
  typeof CreateConnectAttachmentRequest.Type;

export const ListConnectPeersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectPeers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectPeerSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListConnectPeersResponseContent =
  typeof ListConnectPeersResponseContent.Type;

export const CreateConnectionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Connection: Schema_optionalKey(optionalRestJsonMember(Connection)),
    }),
);

export type CreateConnectionResponseContent =
  typeof CreateConnectionResponseContent.Type;

export const DeleteConnectionResponseContent = CreateConnectionResponseContent;

export type DeleteConnectionResponseContent =
  typeof DeleteConnectionResponseContent.Type;

export const GetConnectionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Connections: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Connection)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type GetConnectionsResponseContent =
  typeof GetConnectionsResponseContent.Type;

export const UpdateConnectionResponseContent = CreateConnectionResponseContent;

export type UpdateConnectionResponseContent =
  typeof UpdateConnectionResponseContent.Type;

export const ListCoreNetworksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CoreNetworks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListCoreNetworksResponseContent =
  typeof ListCoreNetworksResponseContent.Type;

export const CreateDeviceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Device: Schema_optionalKey(optionalRestJsonMember(Device)),
    }),
);

export type CreateDeviceResponseContent =
  typeof CreateDeviceResponseContent.Type;

export const DeleteDeviceResponseContent = CreateDeviceResponseContent;

export type DeleteDeviceResponseContent =
  typeof DeleteDeviceResponseContent.Type;

export const GetDevicesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Devices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Device))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetDevicesResponseContent = typeof GetDevicesResponseContent.Type;

export const UpdateDeviceResponseContent = CreateDeviceResponseContent;

export type UpdateDeviceResponseContent =
  typeof UpdateDeviceResponseContent.Type;

export const CreateGlobalNetworkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetwork: Schema_optionalKey(optionalRestJsonMember(GlobalNetwork)),
    }),
  );

export type CreateGlobalNetworkResponseContent =
  typeof CreateGlobalNetworkResponseContent.Type;

export const DeleteGlobalNetworkResponseContent =
  CreateGlobalNetworkResponseContent;

export type DeleteGlobalNetworkResponseContent =
  typeof DeleteGlobalNetworkResponseContent.Type;

export const DescribeGlobalNetworksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GlobalNetworks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GlobalNetwork)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DescribeGlobalNetworksResponseContent =
  typeof DescribeGlobalNetworksResponseContent.Type;

export const UpdateGlobalNetworkResponseContent =
  CreateGlobalNetworkResponseContent;

export type UpdateGlobalNetworkResponseContent =
  typeof UpdateGlobalNetworkResponseContent.Type;

export const CreateLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Link: Schema_optionalKey(optionalRestJsonMember(Link)),
  }),
);

export type CreateLinkResponseContent = typeof CreateLinkResponseContent.Type;

export const DeleteLinkResponseContent = CreateLinkResponseContent;

export type DeleteLinkResponseContent = typeof DeleteLinkResponseContent.Type;

export const GetLinksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Links: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Link))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetLinksResponseContent = typeof GetLinksResponseContent.Type;

export const UpdateLinkResponseContent = CreateLinkResponseContent;

export type UpdateLinkResponseContent = typeof UpdateLinkResponseContent.Type;

export const CreateSiteResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Site: Schema_optionalKey(optionalRestJsonMember(Site)),
  }),
);

export type CreateSiteResponseContent = typeof CreateSiteResponseContent.Type;

export const DeleteSiteResponseContent = CreateSiteResponseContent;

export type DeleteSiteResponseContent = typeof DeleteSiteResponseContent.Type;

export const GetSitesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Sites: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Site))),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetSitesResponseContent = typeof GetSitesResponseContent.Type;

export const UpdateSiteResponseContent = CreateSiteResponseContent;

export type UpdateSiteResponseContent = typeof UpdateSiteResponseContent.Type;

export const DeleteCoreNetworkPolicyVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkPolicy: Schema_optionalKey(
        optionalRestJsonMember(CoreNetworkPolicy),
      ),
    }),
  );

export type DeleteCoreNetworkPolicyVersionResponseContent =
  typeof DeleteCoreNetworkPolicyVersionResponseContent.Type;

export const GetCoreNetworkPolicyResponseContent =
  DeleteCoreNetworkPolicyVersionResponseContent;

export type GetCoreNetworkPolicyResponseContent =
  typeof GetCoreNetworkPolicyResponseContent.Type;

export const PutCoreNetworkPolicyResponseContent =
  DeleteCoreNetworkPolicyVersionResponseContent;

export type PutCoreNetworkPolicyResponseContent =
  typeof PutCoreNetworkPolicyResponseContent.Type;

export const RestoreCoreNetworkPolicyVersionResponseContent =
  DeleteCoreNetworkPolicyVersionResponseContent;

export type RestoreCoreNetworkPolicyVersionResponseContent =
  typeof RestoreCoreNetworkPolicyVersionResponseContent.Type;

export const ListCoreNetworkPolicyVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkPolicyVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkPolicyVersion)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkPolicyVersionsResponseContent =
  typeof ListCoreNetworkPolicyVersionsResponseContent.Type;

export const GetNetworkRoutesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RouteTableArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1500),
            schemaPattern_2,
          ),
        ),
      ),
      CoreNetworkSegmentEdge: Schema_optionalKey(
        optionalRestJsonMember(CoreNetworkSegmentEdgeIdentifier),
      ),
      CoreNetworkNetworkFunctionGroup: Schema_optionalKey(
        optionalRestJsonMember(CoreNetworkNetworkFunctionGroupIdentifier),
      ),
      RouteTableType: Schema_optionalKey(
        optionalRestJsonMember(RouteTableType),
      ),
      RouteTableTimestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      NetworkRoutes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkRoute)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type GetNetworkRoutesResponseContent =
  typeof GetNetworkRoutesResponseContent.Type;

export const ListCoreNetworkRoutingInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkRoutingInformation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkRoutingInformation)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkRoutingInformationResponseContent =
  typeof ListCoreNetworkRoutingInformationResponseContent.Type;

export const ListOrganizationServiceAccessStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationStatus: Schema_optionalKey(
        optionalRestJsonMember(OrganizationStatus),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListOrganizationServiceAccessStatusResponseContent =
  typeof ListOrganizationServiceAccessStatusResponseContent.Type;

export const StartOrganizationServiceAccessUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OrganizationStatus: Schema_optionalKey(
        optionalRestJsonMember(OrganizationStatus),
      ),
    }),
  );

export type StartOrganizationServiceAccessUpdateResponseContent =
  typeof StartOrganizationServiceAccessUpdateResponseContent.Type;

export const UpdateAttachmentNatConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      NatGatewaySupport: Schema_optionalKey(
        optionalRestJsonMember(NatGatewaySupportState),
      ),
      NatSystemRouteSupport: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      NatGatewayRules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRule).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type UpdateAttachmentNatConfigurationResponseContent =
  typeof UpdateAttachmentNatConfigurationResponseContent.Type;

export const AttachmentNatConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    NatGatewaySupport: Schema_optionalKey(
      optionalRestJsonMember(NatGatewaySupportState),
    ),
    NatSystemRouteSupport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    NatGatewayRules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(NatRule).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "AttachmentNatConfiguration" }),
);

export type AttachmentNatConfiguration = typeof AttachmentNatConfiguration.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    CoreNetworkArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    AttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    AttachmentType: Schema_optionalKey(optionalRestJsonMember(AttachmentType)),
    State: Schema_optionalKey(optionalRestJsonMember(AttachmentState)),
    EdgeLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    AttachmentPolicyRuleNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NetworkFunctionGroupName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    NatGatewaySupport: Schema_optionalKey(
      optionalRestJsonMember(NatGatewaySupportState),
    ),
    NatSystemRouteSupport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    ProposedSegmentChange: Schema_optionalKey(
      optionalRestJsonMember(ProposedSegmentChange),
    ),
    ProposedNetworkFunctionGroupChange: Schema_optionalKey(
      optionalRestJsonMember(ProposedNetworkFunctionGroupChange),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModificationErrors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AttachmentError).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const ConnectPeer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    ConnectAttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    ConnectPeerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_3,
        ),
      ),
    ),
    EdgeLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(ConnectPeerState)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Configuration: Schema_optionalKey(
      optionalRestJsonMember(ConnectPeerConfiguration),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    SubnetArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_5,
        ),
      ),
    ),
    LastModificationErrors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConnectPeerError).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectPeer" }),
);

export type ConnectPeer = typeof ConnectPeer.Type;

export const CoreNetwork = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    CoreNetworkArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(CoreNetworkState)),
    Segments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CoreNetworkSegment)),
    ),
    NetworkFunctionGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CoreNetworkNetworkFunctionGroup)),
    ),
    Edges: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CoreNetworkEdge)),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "CoreNetwork" }),
);

export type CoreNetwork = typeof CoreNetwork.Type;

export const Peering = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    CoreNetworkArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    PeeringId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_8,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    PeeringType: Schema_optionalKey(optionalRestJsonMember(PeeringType)),
    State: Schema_optionalKey(optionalRestJsonMember(PeeringState)),
    EdgeLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModificationErrors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PeeringError).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "Peering" }),
);

export type Peering = typeof Peering.Type;

export const TransitGatewayRegistration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    TransitGatewayArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(TransitGatewayRegistrationStateReason),
    ),
  }).annotate({ identifier: "TransitGatewayRegistration" }),
);

export type TransitGatewayRegistration = typeof TransitGatewayRegistration.Type;

export const CoreNetworkChangeEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(ChangeType)),
    Action: Schema_optionalKey(optionalRestJsonMember(ChangeAction)),
    IdentifierPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EventTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ChangeStatus)),
    Values: Schema_optionalKey(
      optionalRestJsonMember(CoreNetworkChangeEventValues),
    ),
  }).annotate({ identifier: "CoreNetworkChangeEvent" }),
);

export type CoreNetworkChangeEvent = typeof CoreNetworkChangeEvent.Type;

export const NetworkTelemetry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RegisteredGatewayArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    AwsRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    Address: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Health: Schema_optionalKey(optionalRestJsonMember(ConnectionHealth)),
  }).annotate({ identifier: "NetworkTelemetry" }),
);

export type NetworkTelemetry = typeof NetworkTelemetry.Type;

export const RouteAnalysisPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CompletionStatus: Schema_optionalKey(
      optionalRestJsonMember(RouteAnalysisCompletion),
    ),
    Path: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PathComponent)),
    ),
  }).annotate({ identifier: "RouteAnalysisPath" }),
);

export type RouteAnalysisPath = typeof RouteAnalysisPath.Type;

export const ServiceInsertionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(
      optionalRestJsonMember(SegmentActionServiceInsertion),
    ),
    Mode: Schema_optionalKey(optionalRestJsonMember(SendViaMode)),
    WhenSentTo: Schema_optionalKey(optionalRestJsonMember(WhenSentTo)),
    Via: Schema_optionalKey(optionalRestJsonMember(Via)),
  }).annotate({ identifier: "ServiceInsertionAction" }),
);

export type ServiceInsertionAction = typeof ServiceInsertionAction.Type;

export const ListAttachmentNatConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AttachmentNatConfigurations: Schema_Array(
        AttachmentNatConfiguration,
      ).check(Schema_isMinLength(0), Schema_isMaxLength(500)),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAttachmentNatConfigurationsResponseContent =
  typeof ListAttachmentNatConfigurationsResponseContent.Type;

export const AcceptAttachmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Attachment: Schema_optionalKey(optionalRestJsonMember(Attachment)),
    }),
);

export type AcceptAttachmentResponseContent =
  typeof AcceptAttachmentResponseContent.Type;

export const DeleteAttachmentResponseContent = AcceptAttachmentResponseContent;

export type DeleteAttachmentResponseContent =
  typeof DeleteAttachmentResponseContent.Type;

export const ListAttachmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Attachments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Attachment)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListAttachmentsResponseContent =
  typeof ListAttachmentsResponseContent.Type;

export const RejectAttachmentResponseContent = AcceptAttachmentResponseContent;

export type RejectAttachmentResponseContent =
  typeof RejectAttachmentResponseContent.Type;

export const ConnectAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attachment: Schema_optionalKey(optionalRestJsonMember(Attachment)),
    TransportAttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    Options: Schema_optionalKey(
      optionalRestJsonMember(ConnectAttachmentOptions),
    ),
  }).annotate({ identifier: "ConnectAttachment" }),
);

export type ConnectAttachment = typeof ConnectAttachment.Type;

export const DirectConnectGatewayAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Attachment: Schema_optionalKey(optionalRestJsonMember(Attachment)),
      DirectConnectGatewayArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_6,
          ),
        ),
      ),
    }).annotate({ identifier: "DirectConnectGatewayAttachment" }),
);

export type DirectConnectGatewayAttachment =
  typeof DirectConnectGatewayAttachment.Type;

export const SiteToSiteVpnAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attachment: Schema_optionalKey(optionalRestJsonMember(Attachment)),
    VpnConnectionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "SiteToSiteVpnAttachment" }),
);

export type SiteToSiteVpnAttachment = typeof SiteToSiteVpnAttachment.Type;

export const TransitGatewayRouteTableAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Attachment: Schema_optionalKey(optionalRestJsonMember(Attachment)),
      PeeringId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(50),
            schemaPattern_8,
          ),
        ),
      ),
      TransitGatewayRouteTableArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "TransitGatewayRouteTableAttachment" }),
  );

export type TransitGatewayRouteTableAttachment =
  typeof TransitGatewayRouteTableAttachment.Type;

export const VpcAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attachment: Schema_optionalKey(optionalRestJsonMember(Attachment)),
    SubnetArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_5,
          ),
        ),
      ),
    ),
    Options: Schema_optionalKey(optionalRestJsonMember(VpcOptions)),
  }).annotate({ identifier: "VpcAttachment" }),
);

export type VpcAttachment = typeof VpcAttachment.Type;

export const CreateConnectPeerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectPeer: Schema_optionalKey(optionalRestJsonMember(ConnectPeer)),
    }),
  );

export type CreateConnectPeerResponseContent =
  typeof CreateConnectPeerResponseContent.Type;

export const DeleteConnectPeerResponseContent =
  CreateConnectPeerResponseContent;

export type DeleteConnectPeerResponseContent =
  typeof DeleteConnectPeerResponseContent.Type;

export const GetConnectPeerResponseContent = CreateConnectPeerResponseContent;

export type GetConnectPeerResponseContent =
  typeof GetConnectPeerResponseContent.Type;

export const CreateCoreNetworkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetwork: Schema_optionalKey(optionalRestJsonMember(CoreNetwork)),
    }),
  );

export type CreateCoreNetworkResponseContent =
  typeof CreateCoreNetworkResponseContent.Type;

export const DeleteCoreNetworkResponseContent =
  CreateCoreNetworkResponseContent;

export type DeleteCoreNetworkResponseContent =
  typeof DeleteCoreNetworkResponseContent.Type;

export const GetCoreNetworkResponseContent = CreateCoreNetworkResponseContent;

export type GetCoreNetworkResponseContent =
  typeof GetCoreNetworkResponseContent.Type;

export const UpdateCoreNetworkResponseContent =
  CreateCoreNetworkResponseContent;

export type UpdateCoreNetworkResponseContent =
  typeof UpdateCoreNetworkResponseContent.Type;

export const DeletePeeringResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Peering: Schema_optionalKey(optionalRestJsonMember(Peering)),
    }),
);

export type DeletePeeringResponseContent =
  typeof DeletePeeringResponseContent.Type;

export const ListPeeringsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Peerings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Peering)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListPeeringsResponseContent =
  typeof ListPeeringsResponseContent.Type;

export const TransitGatewayPeering = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Peering: Schema_optionalKey(optionalRestJsonMember(Peering)),
    TransitGatewayArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    TransitGatewayPeeringAttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "TransitGatewayPeering" }),
);

export type TransitGatewayPeering = typeof TransitGatewayPeering.Type;

export const DeregisterTransitGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayRegistration: Schema_optionalKey(
        optionalRestJsonMember(TransitGatewayRegistration),
      ),
    }),
  );

export type DeregisterTransitGatewayResponseContent =
  typeof DeregisterTransitGatewayResponseContent.Type;

export const GetTransitGatewayRegistrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayRegistrations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TransitGatewayRegistration)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetTransitGatewayRegistrationsResponseContent =
  typeof GetTransitGatewayRegistrationsResponseContent.Type;

export const RegisterTransitGatewayResponseContent =
  DeregisterTransitGatewayResponseContent;

export type RegisterTransitGatewayResponseContent =
  typeof RegisterTransitGatewayResponseContent.Type;

export const GetCoreNetworkChangeEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkChangeEvents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkChangeEvent)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetCoreNetworkChangeEventsResponseContent =
  typeof GetCoreNetworkChangeEventsResponseContent.Type;

export const GetNetworkTelemetryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NetworkTelemetry: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkTelemetry)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetNetworkTelemetryResponseContent =
  typeof GetNetworkTelemetryResponseContent.Type;

export const RouteAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GlobalNetworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    OwnerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    RouteAnalysisId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    StartTimestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(RouteAnalysisStatus)),
    Source: Schema_optionalKey(
      optionalRestJsonMember(RouteAnalysisEndpointOptions),
    ),
    Destination: Schema_optionalKey(
      optionalRestJsonMember(RouteAnalysisEndpointOptions),
    ),
    IncludeReturnPath: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    UseMiddleboxes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ForwardPath: Schema_optionalKey(optionalRestJsonMember(RouteAnalysisPath)),
    ReturnPath: Schema_optionalKey(optionalRestJsonMember(RouteAnalysisPath)),
  }).annotate({ identifier: "RouteAnalysis" }),
);

export type RouteAnalysis = typeof RouteAnalysis.Type;

export const CoreNetworkChangeValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SegmentName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NetworkFunctionGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    Asn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Cidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    DestinationIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    InsideCidrBlocks: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SharedSegments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    ServiceInsertionActions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceInsertionAction)),
    ),
    VpnEcmpSupport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DnsSupport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    SecurityGroupReferencingSupport: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    RoutingPolicyDirection: Schema_optionalKey(
      optionalRestJsonMember(RoutingPolicyDirection),
    ),
    RoutingPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    PeerEdgeLocations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    AttachmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    RoutingPolicyAssociationDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RoutingPolicyAssociationDetail)),
    ),
  }).annotate({ identifier: "CoreNetworkChangeValues" }),
);

export type CoreNetworkChangeValues = typeof CoreNetworkChangeValues.Type;

export const CreateConnectAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectAttachment: Schema_optionalKey(
        optionalRestJsonMember(ConnectAttachment),
      ),
    }),
  );

export type CreateConnectAttachmentResponseContent =
  typeof CreateConnectAttachmentResponseContent.Type;

export const GetConnectAttachmentResponseContent =
  CreateConnectAttachmentResponseContent;

export type GetConnectAttachmentResponseContent =
  typeof GetConnectAttachmentResponseContent.Type;

export const CreateDirectConnectGatewayAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DirectConnectGatewayAttachment: Schema_optionalKey(
        optionalRestJsonMember(DirectConnectGatewayAttachment),
      ),
    }),
  );

export type CreateDirectConnectGatewayAttachmentResponseContent =
  typeof CreateDirectConnectGatewayAttachmentResponseContent.Type;

export const GetDirectConnectGatewayAttachmentResponseContent =
  CreateDirectConnectGatewayAttachmentResponseContent;

export type GetDirectConnectGatewayAttachmentResponseContent =
  typeof GetDirectConnectGatewayAttachmentResponseContent.Type;

export const UpdateDirectConnectGatewayAttachmentResponseContent =
  CreateDirectConnectGatewayAttachmentResponseContent;

export type UpdateDirectConnectGatewayAttachmentResponseContent =
  typeof UpdateDirectConnectGatewayAttachmentResponseContent.Type;

export const CreateSiteToSiteVpnAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SiteToSiteVpnAttachment: Schema_optionalKey(
        optionalRestJsonMember(SiteToSiteVpnAttachment),
      ),
    }),
  );

export type CreateSiteToSiteVpnAttachmentResponseContent =
  typeof CreateSiteToSiteVpnAttachmentResponseContent.Type;

export const GetSiteToSiteVpnAttachmentResponseContent =
  CreateSiteToSiteVpnAttachmentResponseContent;

export type GetSiteToSiteVpnAttachmentResponseContent =
  typeof GetSiteToSiteVpnAttachmentResponseContent.Type;

export const CreateTransitGatewayRouteTableAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayRouteTableAttachment: Schema_optionalKey(
        optionalRestJsonMember(TransitGatewayRouteTableAttachment),
      ),
    }),
  );

export type CreateTransitGatewayRouteTableAttachmentResponseContent =
  typeof CreateTransitGatewayRouteTableAttachmentResponseContent.Type;

export const GetTransitGatewayRouteTableAttachmentResponseContent =
  CreateTransitGatewayRouteTableAttachmentResponseContent;

export type GetTransitGatewayRouteTableAttachmentResponseContent =
  typeof GetTransitGatewayRouteTableAttachmentResponseContent.Type;

export const CreateVpcAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VpcAttachment: Schema_optionalKey(optionalRestJsonMember(VpcAttachment)),
    }),
  );

export type CreateVpcAttachmentResponseContent =
  typeof CreateVpcAttachmentResponseContent.Type;

export const GetVpcAttachmentResponseContent =
  CreateVpcAttachmentResponseContent;

export type GetVpcAttachmentResponseContent =
  typeof GetVpcAttachmentResponseContent.Type;

export const UpdateVpcAttachmentResponseContent =
  CreateVpcAttachmentResponseContent;

export type UpdateVpcAttachmentResponseContent =
  typeof UpdateVpcAttachmentResponseContent.Type;

export const CreateTransitGatewayPeeringResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TransitGatewayPeering: Schema_optionalKey(
        optionalRestJsonMember(TransitGatewayPeering),
      ),
    }),
  );

export type CreateTransitGatewayPeeringResponseContent =
  typeof CreateTransitGatewayPeeringResponseContent.Type;

export const GetTransitGatewayPeeringResponseContent =
  CreateTransitGatewayPeeringResponseContent;

export type GetTransitGatewayPeeringResponseContent =
  typeof GetTransitGatewayPeeringResponseContent.Type;

export const GetRouteAnalysisResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RouteAnalysis: Schema_optionalKey(optionalRestJsonMember(RouteAnalysis)),
    }),
);

export type GetRouteAnalysisResponseContent =
  typeof GetRouteAnalysisResponseContent.Type;

export const StartRouteAnalysisResponseContent =
  GetRouteAnalysisResponseContent;

export type StartRouteAnalysisResponseContent =
  typeof StartRouteAnalysisResponseContent.Type;

export const CoreNetworkChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(ChangeType)),
    Action: Schema_optionalKey(optionalRestJsonMember(ChangeAction)),
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    PreviousValues: Schema_optionalKey(
      optionalRestJsonMember(CoreNetworkChangeValues),
    ),
    NewValues: Schema_optionalKey(
      optionalRestJsonMember(CoreNetworkChangeValues),
    ),
    IdentifierPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CoreNetworkChange" }),
);

export type CoreNetworkChange = typeof CoreNetworkChange.Type;

export const GetCoreNetworkChangeSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CoreNetworkChanges: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkChange)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetCoreNetworkChangeSetResponseContent =
  typeof GetCoreNetworkChangeSetResponseContent.Type;
