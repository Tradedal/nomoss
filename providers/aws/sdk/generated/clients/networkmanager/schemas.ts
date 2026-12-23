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
  isPattern(new globalThis.RegExp("^attachment-([0-9a-f]{8,17})$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^connect-peer-([0-9a-f]{8,17})$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^context-store-([0-9a-f]{8,17})$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^core-network-([0-9a-f]{8,17})$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:subnet\\/subnet-[0-9a-f]{8,17}$|^$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:directconnect::[^:]{0,63}:dx-gateway\\/[0-9a-f]{8}-([0-9a-f]{4}-){3}[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpn-connection\\/vpn-[0-9a-f]{8,17}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:networkmanager::[0-9]{12}:sse-connect\\/sse-connect-[0-9a-f]{8,17}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sse-connect-[0-9a-f]{8,17}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^peering-([0-9a-f]{8,17})$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[^:]{1,63}:ec2:[^:]{0,63}:[^:]{0,63}:vpc\\/vpc-[0-9a-f]{8,17}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^sse-connect-tgw-attach-[0-9a-f]{17}$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:networkmanager::[0-9]{12}:sse-connect-tgw-attachment\\/sse-connect-tgw-attach-[0-9a-f]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^tgw-attach-([0-9a-f]{8,17})$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z\\*\\.\\\\/\\?-]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z\\.-]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^o-([0-9a-f]{8,17})$", "u")),
);

export const AcceptAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttachmentId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern,
    ),
  }),
);

export type AcceptAttachmentRequest = typeof AcceptAttachmentRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceType: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    RetryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const AssociateConnectPeerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ConnectPeerId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_3,
      ),
      DeviceId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      LinkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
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
    Struct({
      Message: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
      ResourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000000),
            schemaPattern_2,
          ),
        ),
      ),
      ResourceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000000),
            schemaPattern_2,
          ),
        ),
      ),
      LimitCode: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
      ServiceCode: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AssociateContextStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContextStoreId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_4,
      ),
      TransitGatewayArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type AssociateContextStoreRequest =
  typeof AssociateContextStoreRequest.Type;

export const AssociateCustomerGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CustomerGatewayArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      DeviceId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      LinkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type AssociateCustomerGatewayRequest =
  typeof AssociateCustomerGatewayRequest.Type;

export const AssociateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type AssociateLinkRequest = typeof AssociateLinkRequest.Type;

export const AssociateNetworkScopePrincipalRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkScopeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      Principal: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(68),
        schemaPattern_2,
      ),
    }),
  );

export type AssociateNetworkScopePrincipalRequest =
  typeof AssociateNetworkScopePrincipalRequest.Type;

export const AssociateTransitGatewayConnectPeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayConnectPeerArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
      DeviceId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      LinkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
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
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      PrefixListArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
      PrefixListAlias: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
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
    Struct({
      CoreNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      PrefixListArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      PrefixListAlias: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateCoreNetworkPrefixListAssociationResponseContent =
  typeof CreateCoreNetworkPrefixListAssociationResponseContent.Type;

export const DryRunOperation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
  }),
);

export type DryRunOperation = typeof DryRunOperation.Type;

export const DeleteAttachmentRequest = AcceptAttachmentRequest;

export type DeleteAttachmentRequest = typeof DeleteAttachmentRequest.Type;

export const DeleteConnectPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectPeerId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_3,
    ),
  }),
);

export type DeleteConnectPeerRequest = typeof DeleteConnectPeerRequest.Type;

export const DeleteConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ConnectionId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const DeleteContextStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextStoreId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_4,
    ),
  }),
);

export type DeleteContextStoreRequest = typeof DeleteContextStoreRequest.Type;

export const DeleteCoreNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_5,
    ),
  }),
);

export type DeleteCoreNetworkRequest = typeof DeleteCoreNetworkRequest.Type;

export const DeleteCoreNetworkPolicyVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      PolicyVersionId: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type DeleteCoreNetworkPolicyVersionRequest =
  typeof DeleteCoreNetworkPolicyVersionRequest.Type;

export const DeleteCoreNetworkPrefixListAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      PrefixListArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
  );

export type DeleteCoreNetworkPrefixListAssociationRequest =
  typeof DeleteCoreNetworkPrefixListAssociationRequest.Type;

export const DeleteCoreNetworkPrefixListAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      PrefixListArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DeleteCoreNetworkPrefixListAssociationResponseContent =
  typeof DeleteCoreNetworkPrefixListAssociationResponseContent.Type;

export const DeleteDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteDeviceRequest = typeof DeleteDeviceRequest.Type;

export const DeleteGlobalNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteGlobalNetworkRequest = typeof DeleteGlobalNetworkRequest.Type;

export const DeleteLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteLinkRequest = typeof DeleteLinkRequest.Type;

export const DeleteNetworkScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetworkScopeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteNetworkScopeRequest = typeof DeleteNetworkScopeRequest.Type;

export const DeletePeeringRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PeeringId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_11,
    ),
  }),
);

export type DeletePeeringRequest = typeof DeletePeeringRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1500),
        schemaPattern_2,
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteSiteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    SiteId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }),
);

export type DeleteSiteRequest = typeof DeleteSiteRequest.Type;

export const DeleteSseConnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SseConnectId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_10,
    ),
    DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteSseConnectRequest = typeof DeleteSseConnectRequest.Type;

export const DeleteSseConnectTransitGatewayAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseConnectTransitGatewayAttachmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_13,
      ),
      DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type DeleteSseConnectTransitGatewayAttachmentRequest =
  typeof DeleteSseConnectTransitGatewayAttachmentRequest.Type;

export const DeregisterTransitGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
);

export type DeregisterTransitGatewayRequest =
  typeof DeregisterTransitGatewayRequest.Type;

export const DescribeGlobalNetworksRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlobalNetworkIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(50),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ConnectPeerId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_3,
      ),
    }),
);

export type DisassociateConnectPeerRequest =
  typeof DisassociateConnectPeerRequest.Type;

export const DisassociateContextStoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContextStoreId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_4,
      ),
      TransitGatewayArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
);

export type DisassociateContextStoreRequest =
  typeof DisassociateContextStoreRequest.Type;

export const DisassociateCustomerGatewayRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      CustomerGatewayArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
    }),
  );

export type DisassociateCustomerGatewayRequest =
  typeof DisassociateCustomerGatewayRequest.Type;

export const DisassociateLinkRequest = AssociateLinkRequest;

export type DisassociateLinkRequest = typeof DisassociateLinkRequest.Type;

export const DisassociateNetworkScopePrincipalRequest =
  AssociateNetworkScopePrincipalRequest;

export type DisassociateNetworkScopePrincipalRequest =
  typeof DisassociateNetworkScopePrincipalRequest.Type;

export const DisassociateTransitGatewayConnectPeerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayConnectPeerArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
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
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ConnectPeerIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(50),
              schemaPattern_3,
            ),
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetConnectPeerAssociationsRequest =
  typeof GetConnectPeerAssociationsRequest.Type;

export const GetConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ConnectionIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    DeviceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetConnectionsRequest = typeof GetConnectionsRequest.Type;

export const GetContextStoreRequest = DeleteContextStoreRequest;

export type GetContextStoreRequest = typeof GetContextStoreRequest.Type;

export const GetContextStoreAssociationRequest =
  DisassociateContextStoreRequest;

export type GetContextStoreAssociationRequest =
  typeof GetContextStoreAssociationRequest.Type;

export const GetContextVersionRequest = DeleteContextStoreRequest;

export type GetContextVersionRequest = typeof GetContextVersionRequest.Type;

export const GetContextVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      VersionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetContextVersionResponseContent =
  typeof GetContextVersionResponseContent.Type;

export const GetCoreNetworkRequest = DeleteCoreNetworkRequest;

export type GetCoreNetworkRequest = typeof GetCoreNetworkRequest.Type;

export const GetCoreNetworkChangeEventsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      PolicyVersionId: Schema_Number.check(Schema_isFinite()),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      CustomerGatewayArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetCustomerGatewayAssociationsRequest =
  typeof GetCustomerGatewayAssociationsRequest.Type;

export const GetDevicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SiteId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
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
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetLinkAssociationsRequest = typeof GetLinkAssociationsRequest.Type;

export const GetLinksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SiteId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Provider: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetLinksRequest = typeof GetLinksRequest.Type;

export const GetNetworkResourceCountsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ResourceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      CoreNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      RegisteredGatewayArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1500),
            schemaPattern_2,
          ),
        ),
      ),
      AwsRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
      AccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      ResourceType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      ResourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1500),
            schemaPattern_2,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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

export const GetNetworkScopeRequest = DeleteNetworkScopeRequest;

export type GetNetworkScopeRequest = typeof GetNetworkScopeRequest.Type;

export const GetNetworkTelemetryRequest =
  GetNetworkResourceRelationshipsRequest;

export type GetNetworkTelemetryRequest = typeof GetNetworkTelemetryRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyDocument: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000000),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const GetRouteAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    RouteAnalysisId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
  }),
);

export type GetRouteAnalysisRequest = typeof GetRouteAnalysisRequest.Type;

export const GetSiteToSiteVpnAttachmentRequest = AcceptAttachmentRequest;

export type GetSiteToSiteVpnAttachmentRequest =
  typeof GetSiteToSiteVpnAttachmentRequest.Type;

export const GetSitesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    SiteIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetSitesRequest = typeof GetSitesRequest.Type;

export const GetSseConnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SseConnectId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_10,
    ),
  }),
);

export type GetSseConnectRequest = typeof GetSseConnectRequest.Type;

export const GetSseConnectAttachmentRequest = AcceptAttachmentRequest;

export type GetSseConnectAttachmentRequest =
  typeof GetSseConnectAttachmentRequest.Type;

export const GetSseConnectTransitGatewayAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseConnectTransitGatewayAttachmentId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_13,
      ),
    }),
  );

export type GetSseConnectTransitGatewayAttachmentRequest =
  typeof GetSseConnectTransitGatewayAttachmentRequest.Type;

export const GetTransitGatewayConnectPeerAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayConnectPeerArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      TransitGatewayArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(500),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      AttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAttachmentRoutingPolicyAssociationsRequest =
  typeof ListAttachmentRoutingPolicyAssociationsRequest.Type;

export const ListConnectPeersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    ConnectAttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListConnectPeersRequest = typeof ListConnectPeersRequest.Type;

export const ListContextChangesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextStoreId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_4,
    ),
    FromVersionId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListContextChangesRequest = typeof ListContextChangesRequest.Type;

export const ListContextStoreAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContextStoreId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_4,
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListContextStoreAssociationsRequest =
  typeof ListContextStoreAssociationsRequest.Type;

export const ListContextStoresRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListContextStoresRequest = typeof ListContextStoresRequest.Type;

export const ListContextsRequest = ListContextStoreAssociationsRequest;

export type ListContextsRequest = typeof ListContextsRequest.Type;

export const ListCoreNetworkPolicyVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      PrefixListArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkPrefixListAssociationsRequest =
  typeof ListCoreNetworkPrefixListAssociationsRequest.Type;

export const ListCoreNetworksRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListCoreNetworksRequest = typeof ListCoreNetworksRequest.Type;

export const ListNetworkScopePrincipalsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkScopeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      Principals: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(68),
              schemaPattern_2,
            ),
          ).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListNetworkScopePrincipalsRequest =
  typeof ListNetworkScopePrincipalsRequest.Type;

export const ListNetworkScopesRequest = ListCoreNetworksRequest;

export type ListNetworkScopesRequest = typeof ListNetworkScopesRequest.Type;

export const ListOrganizationServiceAccessStatusRequest =
  ListCoreNetworksRequest;

export type ListOrganizationServiceAccessStatusRequest =
  typeof ListOrganizationServiceAccessStatusRequest.Type;

export const ListSSERegionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SseVendor: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListSSERegionsRequest = typeof ListSSERegionsRequest.Type;

export const ListSSERegionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Regions: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListSSERegionsResponseContent =
  typeof ListSSERegionsResponseContent.Type;

export const ListSseConnectTransitGatewayAttachmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseConnectId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_10,
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListSseConnectTransitGatewayAttachmentsRequest =
  typeof ListSseConnectTransitGatewayAttachmentsRequest.Type;

export const ListSseConnectsRequest = ListCoreNetworksRequest;

export type ListSseConnectsRequest = typeof ListSseConnectsRequest.Type;

export const ListTagsForResourceRequest = DeleteResourcePolicyRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutAttachmentRoutingPolicyLabelRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      AttachmentId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern,
      ),
      RoutingPolicyLabel: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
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
    Struct({
      CoreNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      AttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      RoutingPolicyLabel: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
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
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      PolicyDocument: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      LatestVersionId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type PutCoreNetworkPolicyRequest =
  typeof PutCoreNetworkPolicyRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyDocument: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1500),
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
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      AttachmentId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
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

export const StartCoreNetworkPolicyDryRunRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      PolicyVersionId: Schema_Number.check(Schema_isFinite()),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type StartCoreNetworkPolicyDryRunRequest =
  typeof StartCoreNetworkPolicyDryRunRequest.Type;

export const StartOrganizationServiceAccessUpdateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Action: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
    }),
  );

export type StartOrganizationServiceAccessUpdateRequest =
  typeof StartOrganizationServiceAccessUpdateRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1500),
      schemaPattern_2,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000000),
        schemaPattern_2,
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ConnectionId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectedLinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const UpdateContextStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextStoreId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_4,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateContextStoreRequest = typeof UpdateContextStoreRequest.Type;

export const UpdateCoreNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_5,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateCoreNetworkRequest = typeof UpdateCoreNetworkRequest.Type;

export const UpdateDirectConnectGatewayAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachmentId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern,
      ),
      EdgeLocations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(63),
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
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateGlobalNetworkRequest = typeof UpdateGlobalNetworkRequest.Type;

export const UpdateNetworkScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetworkScopeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    NetworkScopeRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }),
);

export type UpdateNetworkScopeRequest = typeof UpdateNetworkScopeRequest.Type;

export const UpdateSseConnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SseConnectId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_10,
    ),
    SseRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ).check(isMinLength(2), isMaxLength(30)),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateSseConnectRequest = typeof UpdateSseConnectRequest.Type;

export const ErrorReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorReasonCode" }),
);

export type ErrorReasonCode = typeof ErrorReasonCode.Type;

export const ExceptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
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
  Struct({
    Name: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Message: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const NetworkScopePrincipalState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkScopePrincipalState" }),
);

export type NetworkScopePrincipalState = typeof NetworkScopePrincipalState.Type;

export const NatGatewaySupportValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NatGatewaySupportValue" }),
);

export type NatGatewaySupportValue = typeof NatGatewaySupportValue.Type;

export const NatRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleNumber: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(32766).annotate({
        expected: "a value less than or equal to 32766",
      }),
    ),
    MatchSourceCidr: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    NatCidr: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "NatRuleRequest" }),
);

export type NatRuleRequest = typeof NatRuleRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BgpOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PeerAsn: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "BgpOptions" }),
);

export type BgpOptions = typeof BgpOptions.Type;

export const CoreNetworkPolicyError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Message: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CoreNetworkPolicyError" }),
);

export type CoreNetworkPolicyError = typeof CoreNetworkPolicyError.Type;

export const AWSLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Zone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SubnetArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "AWSLocation" }),
);

export type AWSLocation = typeof AWSLocation.Type;

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Latitude: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Longitude: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "Location", format: "password" }),
);

export type Location = typeof Location.Type;

export const Bandwidth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UploadSpeed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DownloadSpeed: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Bandwidth" }),
);

export type Bandwidth = typeof Bandwidth.Type;

export const NetworkScopeAccessMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkScopeAccessMode" }),
);

export type NetworkScopeAccessMode = typeof NetworkScopeAccessMode.Type;

export const SseLicenseModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SseLicenseModel" }),
);

export type SseLicenseModel = typeof SseLicenseModel.Type;

export const VpcOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Ipv6Support: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ApplianceModeSupport: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DnsSupport: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    SecurityGroupReferencingSupport: optionalKey(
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
  Struct({
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Count: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "NetworkResourceCount" }),
);

export type NetworkResourceCount = typeof NetworkResourceCount.Type;

export const Relationship = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    From: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    To: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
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
        isMinCodePoints(0),
        isMaxCodePoints(255),
        schemaPattern_16,
      ),
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_17,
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
    Struct({
      CoreNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      SegmentName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      EdgeLocation: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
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
    Struct({
      CoreNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      NetworkFunctionGroupName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      EdgeLocation: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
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

export const SseConnectRouteDestinationFilterMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Array(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_16,
        ),
      ).check(isMinLength(0), isMaxLength(20)),
    ).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ).annotate({
        identifier: "SseConnectRouteDestinationFilterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type SseConnectRouteDestinationFilterMap =
  typeof SseConnectRouteDestinationFilterMap.Type;

export const AttachmentRoutingPolicyAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      PendingRoutingPolicies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      AssociatedRoutingPolicies: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      RoutingPolicyLabel: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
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

export const ContextEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ContextType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SegmentType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    PublicId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Region: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    AvailabilityZone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    AttachmentType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ContextEntry" }),
);

export type ContextEntry = typeof ContextEntry.Type;

export const DryRunFilterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
        schemaPattern_16,
      ),
    ).check(isMinLength(0), isMaxLength(20)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(128),
        schemaPattern_17,
      ),
    ).annotate({
      identifier: "DryRunFilterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DryRunFilterMap = typeof DryRunFilterMap.Type;

export const DryRunChangeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DryRunChangeState" }),
);

export type DryRunChangeState = typeof DryRunChangeState.Type;

export const PrefixListAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    PrefixListArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    PrefixListAlias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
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

export const DryRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DryRunState" }),
);

export type DryRunState = typeof DryRunState.Type;

export const RouteAnalysisEndpointOptionsSpecification =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayAttachmentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      IpAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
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
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_2,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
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

export const ContextStoreAssociationState = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContextStoreAssociationState" }),
);

export type ContextStoreAssociationState =
  typeof ContextStoreAssociationState.Type;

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

export const NetworkScopePrincipalStateReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "NetworkScopePrincipalStateReasonCode",
    }),
  );

export type NetworkScopePrincipalStateReasonCode =
  typeof NetworkScopePrincipalStateReasonCode.Type;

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

export const ContextStoreState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContextStoreState" }),
);

export type ContextStoreState = typeof ContextStoreState.Type;

export const CoreNetworkState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CoreNetworkState" }),
);

export type CoreNetworkState = typeof CoreNetworkState.Type;

export const CoreNetworkSegment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SharedSegments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "CoreNetworkSegment" }),
);

export type CoreNetworkSegment = typeof CoreNetworkSegment.Type;

export const CoreNetworkEdge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EdgeLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    Asn: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    InsideCidrBlocks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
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

export const NetworkScopeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkScopeState" }),
);

export type NetworkScopeState = typeof NetworkScopeState.Type;

export const SiteState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SiteState" }),
);

export type SiteState = typeof SiteState.Type;

export const SseConnectAttachmentRegion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "SseConnectAttachmentRegion" }),
);

export type SseConnectAttachmentRegion = typeof SseConnectAttachmentRegion.Type;

export const SseConnectState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SseConnectState" }),
);

export type SseConnectState = typeof SseConnectState.Type;

export const SseConnectPartnerLinkStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SseConnectPartnerLinkStatus" }),
);

export type SseConnectPartnerLinkStatus =
  typeof SseConnectPartnerLinkStatus.Type;

export const SseConnectTransitGatewayAttachmentState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SseConnectTransitGatewayAttachmentState",
    }),
  );

export type SseConnectTransitGatewayAttachmentState =
  typeof SseConnectTransitGatewayAttachmentState.Type;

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
  Struct({
    CoreNetworkAttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    TransitGatewayAttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    SegmentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NetworkFunctionGroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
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
    Struct({
      TransitGatewayAttachmentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      TransitGatewayArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      IpAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "RouteAnalysisEndpointOptions" }),
);

export type RouteAnalysisEndpointOptions =
  typeof RouteAnalysisEndpointOptions.Type;

export const SseConnectRouteSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SseConnectRouteSource" }),
);

export type SseConnectRouteSource = typeof SseConnectRouteSource.Type;

export const ContextChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContextChangeType" }),
);

export type ContextChangeType = typeof ContextChangeType.Type;

export const RoutingInformationNextHop = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IpAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkAttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SegmentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "RoutingInformationNextHop" }),
);

export type RoutingInformationNextHop = typeof RoutingInformationNextHop.Type;

export const AccountStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
      ),
    ),
    SLRDeploymentStatus: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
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
    Struct({
      CoreNetworkAsn: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      PeerAsn: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      CoreNetworkAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
      PeerAddress: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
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
  Struct({
    SendVia: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SendTo: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ServiceInsertionSegments" }),
);

export type ServiceInsertionSegments = typeof ServiceInsertionSegments.Type;

export const NetworkScopeStateReasonCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "NetworkScopeStateReasonCode" }),
);

export type NetworkScopeStateReasonCode =
  typeof NetworkScopeStateReasonCode.Type;

export const SseConnectPeerHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SseConnectPeerHealthStatus" }),
);

export type SseConnectPeerHealthStatus = typeof SseConnectPeerHealthStatus.Type;

export const SseConnectTransitGatewayAttachmentStateReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SseConnectTransitGatewayAttachmentStateReasonCode",
    }),
  );

export type SseConnectTransitGatewayAttachmentStateReasonCode =
  typeof SseConnectTransitGatewayAttachmentStateReasonCode.Type;

export const PeeringErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PeeringErrorCode" }),
);

export type PeeringErrorCode = typeof PeeringErrorCode.Type;

export const PermissionsErrorContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MissingPermission: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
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
    Struct({
      RoutingPolicyNames: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      SharedSegments: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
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

export const SseRouteTransitGatewayDestination =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseConnectTransitGatewayAttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_13,
          ),
        ),
      ),
    }).annotate({ identifier: "SseRouteTransitGatewayDestination" }),
  );

export type SseRouteTransitGatewayDestination =
  typeof SseRouteTransitGatewayDestination.Type;

export const SseRouteCoreNetworkDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SseConnectCoreNetworkAttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "SseRouteCoreNetworkDestination" }),
);

export type SseRouteCoreNetworkDestination =
  typeof SseRouteCoreNetworkDestination.Type;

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
  Struct({
    WhenSentToSegmentsList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "WhenSentTo" }),
);

export type WhenSentTo = typeof WhenSentTo.Type;

export const MultipathResilienceMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MultipathResilienceMode" }),
);

export type MultipathResilienceMode = typeof MultipathResilienceMode.Type;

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
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(10000000),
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
  Struct({
    RegisteredGatewayArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Definition: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NameTag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    IsMiddlebox: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "NetworkResourceSummary" }),
);

export type NetworkResourceSummary = typeof NetworkResourceSummary.Type;

export const SseRouteType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SseRouteType" }),
);

export type SseRouteType = typeof SseRouteType.Type;

export const NetworkFunctionGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkFunctionGroup" }),
);

export type NetworkFunctionGroup = typeof NetworkFunctionGroup.Type;

export const EdgeOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EdgeSets: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
    ),
    UseEdge: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "EdgeOverride" }),
);

export type EdgeOverride = typeof EdgeOverride.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ReasonCode: optionalKey(optionalRestJsonMember(ErrorReasonCode)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    ResourceType: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Context: optionalKey(optionalRestJsonMember(ExceptionContextMap)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    Fields: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
    ReasonCode: optionalKey(optionalRestJsonMember(ErrorReasonCode)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const UpdateAttachmentNatConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachmentId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern,
      ),
      NatGatewaySupport: optionalKey(
        optionalRestJsonMember(NatGatewaySupportValue),
      ),
      NatSystemRouteSupport: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      NatGatewayRules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRuleRequest).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateAttachmentNatConfigurationRequest =
  typeof UpdateAttachmentNatConfigurationRequest.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    ConnectedDeviceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectedLinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const CreateContextStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateContextStoreRequest = typeof CreateContextStoreRequest.Type;

export const CreateCoreNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    PolicyDocument: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateCoreNetworkRequest = typeof CreateCoreNetworkRequest.Type;

export const CreateDirectConnectGatewayAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      DirectConnectGatewayArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_7,
      ),
      RoutingPolicyLabel: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      EdgeLocations: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
      NatGatewaySupport: optionalKey(
        optionalRestJsonMember(NatGatewaySupportValue),
      ),
      NatSystemRouteSupport: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      NatGatewayRules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRuleRequest).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateDirectConnectGatewayAttachmentRequest =
  typeof CreateDirectConnectGatewayAttachmentRequest.Type;

export const CreateGlobalNetworkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateGlobalNetworkRequest = typeof CreateGlobalNetworkRequest.Type;

export const CreateSiteToSiteVpnAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      VpnConnectionArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_8,
      ),
      RoutingPolicyLabel: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NatGatewaySupport: optionalKey(
        optionalRestJsonMember(NatGatewaySupportValue),
      ),
      NatSystemRouteSupport: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      NatGatewayRules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRuleRequest).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateSiteToSiteVpnAttachmentRequest =
  typeof CreateSiteToSiteVpnAttachmentRequest.Type;

export const CreateSseConnectAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      SseConnectArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(500),
        schemaPattern_9,
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateSseConnectAttachmentRequest =
  typeof CreateSseConnectAttachmentRequest.Type;

export const CreateSseConnectTransitGatewayAttachmentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseConnectId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_10,
      ),
      TransitGatewayArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
      DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateSseConnectTransitGatewayAttachmentRequest =
  typeof CreateSseConnectTransitGatewayAttachmentRequest.Type;

export const CreateTransitGatewayPeeringRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      TransitGatewayArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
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
    Struct({
      PeeringId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_11,
      ),
      TransitGatewayRouteTableArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_2,
      ),
      RoutingPolicyLabel: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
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
    Struct({
      TagList: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1500),
      schemaPattern_2,
    ),
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ProposedSegmentChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    AttachmentPolicyRuleNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ProposedSegmentChange" }),
);

export type ProposedSegmentChange = typeof ProposedSegmentChange.Type;

export const ProposedNetworkFunctionGroupChange =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      AttachmentPolicyRuleNumber: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      NetworkFunctionGroupName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ProposedNetworkFunctionGroupChange" }),
  );

export type ProposedNetworkFunctionGroupChange =
  typeof ProposedNetworkFunctionGroupChange.Type;

export const CreateConnectPeerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectAttachmentId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern,
    ),
    CoreNetworkAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    PeerAddress: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    BgpOptions: optionalKey(optionalRestJsonMember(BgpOptions)),
    InsideCidrBlocks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SubnetArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type CreateConnectPeerRequest = typeof CreateConnectPeerRequest.Type;

export const CoreNetworkPolicyException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(10000000),
      schemaPattern_2,
    ),
    Errors: optionalKey(
      optionalRestJsonMember(Schema_Array(CoreNetworkPolicyError)),
    ),
  }),
);

export type CoreNetworkPolicyException = typeof CoreNetworkPolicyException.Type;

export const CreateDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    AWSLocation: optionalKey(optionalRestJsonMember(AWSLocation)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Vendor: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Model: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SerialNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: optionalKey(optionalRestJsonMember(Location)),
    SiteId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateDeviceRequest = typeof CreateDeviceRequest.Type;

export const CreateSiteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: optionalKey(optionalRestJsonMember(Location)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateSiteRequest = typeof CreateSiteRequest.Type;

export const UpdateDeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    DeviceId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    AWSLocation: optionalKey(optionalRestJsonMember(AWSLocation)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Vendor: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Model: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SerialNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: optionalKey(optionalRestJsonMember(Location)),
    SiteId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateDeviceRequest = typeof UpdateDeviceRequest.Type;

export const UpdateSiteRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    SiteId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: optionalKey(optionalRestJsonMember(Location)),
  }),
);

export type UpdateSiteRequest = typeof UpdateSiteRequest.Type;

export const CreateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Bandwidth: Bandwidth,
    Provider: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SiteId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateLinkRequest = typeof CreateLinkRequest.Type;

export const UpdateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    LinkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Bandwidth: optionalKey(optionalRestJsonMember(Bandwidth)),
    Provider: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type UpdateLinkRequest = typeof UpdateLinkRequest.Type;

export const CreateNetworkScopeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    AccessMode: NetworkScopeAccessMode,
    NetworkScopeRegions: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(63), schemaPattern_2),
    ).check(isMinLength(1), isMaxLength(50)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateNetworkScopeRequest = typeof CreateNetworkScopeRequest.Type;

export const CreateSseConnectRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SseRegions: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(63), schemaPattern_2),
    ).check(isMinLength(2), isMaxLength(30)),
    SseVendor: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    SseLicenseModel: optionalKey(optionalRestJsonMember(SseLicenseModel)),
    DryRun: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateSseConnectRequest = typeof CreateSseConnectRequest.Type;

export const CreateVpcAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_5,
    ),
    VpcArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
      schemaPattern_12,
    ),
    SubnetArns: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(500),
        schemaPattern_6,
      ),
    ),
    Options: optionalKey(optionalRestJsonMember(VpcOptions)),
    RoutingPolicyLabel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NatGatewaySupport: optionalKey(
      optionalRestJsonMember(NatGatewaySupportValue),
    ),
    NatGatewayRules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NatRuleRequest).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateVpcAttachmentRequest = typeof CreateVpcAttachmentRequest.Type;

export const UpdateVpcAttachmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttachmentId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern,
    ),
    AddSubnetArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_6,
          ),
        ),
      ),
    ),
    RemoveSubnetArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_6,
          ),
        ),
      ),
    ),
    Options: optionalKey(optionalRestJsonMember(VpcOptions)),
  }),
);

export type UpdateVpcAttachmentRequest = typeof UpdateVpcAttachmentRequest.Type;

export const GetCoreNetworkPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      PolicyVersionId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Alias: optionalKey(optionalRestJsonMember(CoreNetworkPolicyAlias)),
    }),
);

export type GetCoreNetworkPolicyRequest =
  typeof GetCoreNetworkPolicyRequest.Type;

export const GetNetworkResourceCountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkResourceCounts: optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkResourceCount)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      Relationships: optionalKey(
        optionalRestJsonMember(Schema_Array(Relationship)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      CoreNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      AttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      Filters: optionalKey(optionalRestJsonMember(FilterMap)),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      SegmentName: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_2,
      ),
      EdgeLocation: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_2,
      ),
      NextHopFilters: optionalKey(optionalRestJsonMember(FilterMap)),
      ExactPrefixMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      LongestPrefixMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      SubnetOfMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      SupernetOfMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      LocalPreferenceMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      ExactAsPathMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MedMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      CommunityMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkRoutingInformationRequest =
  typeof ListCoreNetworkRoutingInformationRequest.Type;

export const RouteTableIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TransitGatewayRouteTableArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkSegmentEdge: optionalKey(
      optionalRestJsonMember(CoreNetworkSegmentEdgeIdentifier),
    ),
    CoreNetworkNetworkFunctionGroup: optionalKey(
      optionalRestJsonMember(CoreNetworkNetworkFunctionGroupIdentifier),
    ),
  }).annotate({ identifier: "RouteTableIdentifier" }),
);

export type RouteTableIdentifier = typeof RouteTableIdentifier.Type;

export const GetSseConnectRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SseConnectId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_10,
    ),
    RegionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(63),
      schemaPattern_2,
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    DestinationFilters: optionalKey(
      optionalRestJsonMember(SseConnectRouteDestinationFilterMap),
    ),
    ExactCidrMatches: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
  }),
);

export type GetSseConnectRoutesRequest = typeof GetSseConnectRoutesRequest.Type;

export const ListAttachmentRoutingPolicyAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachmentRoutingPolicyAssociations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AttachmentRoutingPolicyAssociationSummary),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListAttachmentRoutingPolicyAssociationsResponseContent =
  typeof ListAttachmentRoutingPolicyAssociationsResponseContent.Type;

export const ListAttachmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    AttachmentType: optionalKey(optionalRestJsonMember(AttachmentType)),
    EdgeLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(AttachmentState)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListAttachmentsRequest = typeof ListAttachmentsRequest.Type;

export const ListContextsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Contexts: optionalKey(optionalRestJsonMember(Schema_Array(ContextEntry))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      VersionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListContextsResponseContent =
  typeof ListContextsResponseContent.Type;

export const ListCoreNetworkDryRunRoutesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      EdgeLocation: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_2,
      ),
      SegmentName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NetworkFunctionGroupName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      PolicyVersionId: Schema_Number.check(Schema_isFinite()),
      ExactCidrMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      LongestPrefixMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      SubnetOfMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      SupernetOfMatches: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      PrefixListIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      States: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteState).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      Types: optionalKey(
        optionalRestJsonMember(
          Schema_Array(RouteType).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      DestinationFilters: optionalKey(optionalRestJsonMember(DryRunFilterMap)),
      DryRunChangeStates: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DryRunChangeState).check(isMinLength(0), isMaxLength(4)),
        ),
      ),
      IsOverlappingRoute: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      MaxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkDryRunRoutesRequest =
  typeof ListCoreNetworkDryRunRoutesRequest.Type;

export const ListCoreNetworkPrefixListAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PrefixListAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(PrefixListAssociation)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkPrefixListAssociationsResponseContent =
  typeof ListCoreNetworkPrefixListAssociationsResponseContent.Type;

export const ListPeeringsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    PeeringType: optionalKey(optionalRestJsonMember(PeeringType)),
    EdgeLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(PeeringState)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListPeeringsRequest = typeof ListPeeringsRequest.Type;

export const StartCoreNetworkPolicyDryRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_5,
          ),
        ),
      ),
      PolicyVersionId: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      DryRunState: optionalKey(optionalRestJsonMember(DryRunState)),
    }),
  );

export type StartCoreNetworkPolicyDryRunResponseContent =
  typeof StartCoreNetworkPolicyDryRunResponseContent.Type;

export const StartRouteAnalysisRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Source: RouteAnalysisEndpointOptionsSpecification,
    Destination: RouteAnalysisEndpointOptionsSpecification,
    IncludeReturnPath: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    UseMiddleboxes: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type StartRouteAnalysisRequest = typeof StartRouteAnalysisRequest.Type;

export const UpdateNetworkResourceMetadataRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      ResourceArn: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(1500),
        schemaPattern_2,
      ),
      Metadata: NetworkResourceMetadataMap,
    }),
  );

export type UpdateNetworkResourceMetadataRequest =
  typeof UpdateNetworkResourceMetadataRequest.Type;

export const UpdateNetworkResourceMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1500),
            schemaPattern_2,
          ),
        ),
      ),
      Metadata: optionalKey(optionalRestJsonMember(NetworkResourceMetadataMap)),
    }),
  );

export type UpdateNetworkResourceMetadataResponseContent =
  typeof UpdateNetworkResourceMetadataResponseContent.Type;

export const NetworkResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegisteredGatewayArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    AwsRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    AccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    Definition: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    DefinitionTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    Metadata: optionalKey(optionalRestJsonMember(NetworkResourceMetadataMap)),
  }).annotate({ identifier: "NetworkResource" }),
);

export type NetworkResource = typeof NetworkResource.Type;

export const ConnectPeerAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectPeerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_3,
        ),
      ),
    ),
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ConnectPeerAssociationState)),
  }).annotate({ identifier: "ConnectPeerAssociation" }),
);

export type ConnectPeerAssociation = typeof ConnectPeerAssociation.Type;

export const ContextStoreAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContextStoreId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    TransitGatewayArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ContextStoreAssociationState)),
  }).annotate({ identifier: "ContextStoreAssociation" }),
);

export type ContextStoreAssociation = typeof ContextStoreAssociation.Type;

export const CustomerGatewayAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CustomerGatewayArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(CustomerGatewayAssociationState)),
  }).annotate({ identifier: "CustomerGatewayAssociation" }),
);

export type CustomerGatewayAssociation = typeof CustomerGatewayAssociation.Type;

export const LinkAssociation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkAssociationState: optionalKey(
      optionalRestJsonMember(LinkAssociationState),
    ),
  }).annotate({ identifier: "LinkAssociation" }),
);

export type LinkAssociation = typeof LinkAssociation.Type;

export const NetworkScopePrincipalStateReason =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Code: optionalKey(
        optionalRestJsonMember(NetworkScopePrincipalStateReasonCode),
      ),
      Message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000000),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "NetworkScopePrincipalStateReason" }),
  );

export type NetworkScopePrincipalStateReason =
  typeof NetworkScopePrincipalStateReason.Type;

export const TransitGatewayConnectPeerAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayConnectPeerArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      GlobalNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
      DeviceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
      LinkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
      State: optionalKey(
        optionalRestJsonMember(TransitGatewayConnectPeerAssociationState),
      ),
    }).annotate({ identifier: "TransitGatewayConnectPeerAssociation" }),
  );

export type TransitGatewayConnectPeerAssociation =
  typeof TransitGatewayConnectPeerAssociation.Type;

export const ConnectAttachmentOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Protocol: optionalKey(optionalRestJsonMember(TunnelProtocol)),
  }).annotate({ identifier: "ConnectAttachmentOptions" }),
);

export type ConnectAttachmentOptions = typeof ConnectAttachmentOptions.Type;

export const ConnectPeerSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    ConnectAttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    ConnectPeerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_3,
        ),
      ),
    ),
    EdgeLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectPeerState: optionalKey(optionalRestJsonMember(ConnectPeerState)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    SubnetArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectPeerSummary" }),
);

export type ConnectPeerSummary = typeof ConnectPeerSummary.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectedDeviceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectedLinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ConnectionState)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const ContextStore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    ContextStoreId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_4,
        ),
      ),
    ),
    ContextStoreArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ContextStoreState)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "ContextStore" }),
);

export type ContextStore = typeof ContextStore.Type;

export const CoreNetworkSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    CoreNetworkArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    OwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(CoreNetworkState)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "CoreNetworkSummary" }),
);

export type CoreNetworkSummary = typeof CoreNetworkSummary.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeviceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    DeviceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    AWSLocation: optionalKey(optionalRestJsonMember(AWSLocation)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Vendor: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Model: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SerialNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: optionalKey(optionalRestJsonMember(Location)),
    SiteId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(DeviceState)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const GlobalNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(GlobalNetworkState)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "GlobalNetwork" }),
);

export type GlobalNetwork = typeof GlobalNetwork.Type;

export const Link = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LinkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    LinkArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    SiteId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Type: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Bandwidth: optionalKey(optionalRestJsonMember(Bandwidth)),
    Provider: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(LinkState)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "Link" }),
);

export type Link = typeof Link.Type;

export const Site = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SiteId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    SiteArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Location: optionalKey(optionalRestJsonMember(Location)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(SiteState)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "Site" }),
);

export type Site = typeof Site.Type;

export const CoreNetworkPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    PolicyVersionId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Alias: optionalKey(optionalRestJsonMember(CoreNetworkPolicyAlias)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ChangeSetState: optionalKey(optionalRestJsonMember(ChangeSetState)),
    PolicyErrors: optionalKey(
      optionalRestJsonMember(Schema_Array(CoreNetworkPolicyError)),
    ),
    PolicyDocument: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    DryRunState: optionalKey(optionalRestJsonMember(DryRunState)),
    DryRunUpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DryRunFailureReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CoreNetworkPolicy" }),
);

export type CoreNetworkPolicy = typeof CoreNetworkPolicy.Type;

export const CoreNetworkPolicyVersion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    PolicyVersionId: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Alias: optionalKey(optionalRestJsonMember(CoreNetworkPolicyAlias)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ChangeSetState: optionalKey(optionalRestJsonMember(ChangeSetState)),
  }).annotate({ identifier: "CoreNetworkPolicyVersion" }),
);

export type CoreNetworkPolicyVersion = typeof CoreNetworkPolicyVersion.Type;

export const NetworkRoute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationCidrBlock: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkRouteDestination)),
    ),
    PrefixListId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(RouteState)),
    Type: optionalKey(optionalRestJsonMember(RouteType)),
    IsOverlappingRoute: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DryRunChangeState: optionalKey(optionalRestJsonMember(DryRunChangeState)),
  }).annotate({ identifier: "NetworkRoute" }),
);

export type NetworkRoute = typeof NetworkRoute.Type;

export const ContextChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeType: optionalKey(optionalRestJsonMember(ContextChangeType)),
    Context: optionalKey(optionalRestJsonMember(ContextEntry)),
  }).annotate({ identifier: "ContextChange" }),
);

export type ContextChange = typeof ContextChange.Type;

export const CoreNetworkRoutingInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Prefix: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NextHop: optionalKey(optionalRestJsonMember(RoutingInformationNextHop)),
      LocalPreference: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Med: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      AsPath: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      Communities: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(256),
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
  Struct({
    OrganizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_18,
        ),
      ),
    ),
    OrganizationAwsServiceAccessStatus: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
      ),
    ),
    SLRDeploymentStatus: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(50)),
      ),
    ),
    AccountStatusList: optionalKey(
      optionalRestJsonMember(Schema_Array(AccountStatus)),
    ),
  }).annotate({ identifier: "OrganizationStatus" }),
);

export type OrganizationStatus = typeof OrganizationStatus.Type;

export const NatRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleNumber: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(32766).annotate({
            expected: "a value less than or equal to 32766",
          }),
        ),
      ),
    ),
    MatchSourceCidr: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    NatCidr: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(NatRuleState)),
  }).annotate({ identifier: "NatRule" }),
);

export type NatRule = typeof NatRule.Type;

export const AttachmentError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(optionalRestJsonMember(AttachmentErrorCode)),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    RequestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "AttachmentError" }),
);

export type AttachmentError = typeof AttachmentError.Type;

export const ConnectPeerConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    PeerAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    InsideCidrBlocks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    Protocol: optionalKey(optionalRestJsonMember(TunnelProtocol)),
    BgpConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Array(ConnectPeerBgpConfiguration)),
    ),
  }).annotate({ identifier: "ConnectPeerConfiguration" }),
);

export type ConnectPeerConfiguration = typeof ConnectPeerConfiguration.Type;

export const ConnectPeerError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(optionalRestJsonMember(ConnectPeerErrorCode)),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    RequestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectPeerError" }),
);

export type ConnectPeerError = typeof ConnectPeerError.Type;

export const CoreNetworkNetworkFunctionGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      EdgeLocations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(63),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      Segments: optionalKey(optionalRestJsonMember(ServiceInsertionSegments)),
    }).annotate({ identifier: "CoreNetworkNetworkFunctionGroup" }),
);

export type CoreNetworkNetworkFunctionGroup =
  typeof CoreNetworkNetworkFunctionGroup.Type;

export const NetworkScopeStateReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(optionalRestJsonMember(NetworkScopeStateReasonCode)),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkScopeStateReason" }),
);

export type NetworkScopeStateReason = typeof NetworkScopeStateReason.Type;

export const SseConnectSseRegion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    PeerHealthStatus: optionalKey(
      optionalRestJsonMember(SseConnectPeerHealthStatus),
    ),
  }).annotate({ identifier: "SseConnectSseRegion" }),
);

export type SseConnectSseRegion = typeof SseConnectSseRegion.Type;

export const SseConnectTransitGatewayAttachmentStateReason =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Code: optionalKey(
        optionalRestJsonMember(
          SseConnectTransitGatewayAttachmentStateReasonCode,
        ),
      ),
      Message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(10000000),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({
      identifier: "SseConnectTransitGatewayAttachmentStateReason",
    }),
  );

export type SseConnectTransitGatewayAttachmentStateReason =
  typeof SseConnectTransitGatewayAttachmentStateReason.Type;

export const PeeringError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(optionalRestJsonMember(PeeringErrorCode)),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    RequestId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    MissingPermissionsContext: optionalKey(
      optionalRestJsonMember(PermissionsErrorContext),
    ),
  }).annotate({ identifier: "PeeringError" }),
);

export type PeeringError = typeof PeeringError.Type;

export const TransitGatewayRegistrationStateReason =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Code: optionalKey(
        optionalRestJsonMember(TransitGatewayRegistrationState),
      ),
      Message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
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
    Struct({
      EdgeLocation: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
      PeerEdgeLocation: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
      RoutingPolicyDirection: optionalKey(
        optionalRestJsonMember(RoutingPolicyDirection),
      ),
      SegmentName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NetworkFunctionGroupName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      AttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      Cidr: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      RoutingPolicyAssociationDetails: optionalKey(
        optionalRestJsonMember(Schema_Array(RoutingPolicyAssociationDetail)),
      ),
    }).annotate({ identifier: "CoreNetworkChangeEventValues" }),
);

export type CoreNetworkChangeEventValues =
  typeof CoreNetworkChangeEventValues.Type;

export const ConnectionHealth = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(ConnectionType)),
    Status: optionalKey(optionalRestJsonMember(ConnectionStatus)),
    Timestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ConnectionHealth" }),
);

export type ConnectionHealth = typeof ConnectionHealth.Type;

export const MultipathResilienceChangeValues = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Mode: optionalKey(optionalRestJsonMember(MultipathResilienceMode)),
      EdgeSets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Array(
              Schema_String.check(
                isMinCodePoints(0),
                isMaxCodePoints(256),
                schemaPattern_2,
              ),
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "MultipathResilienceChangeValues" }),
);

export type MultipathResilienceChangeValues =
  typeof MultipathResilienceChangeValues.Type;

export const RouteAnalysisCompletion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResultCode: optionalKey(
      optionalRestJsonMember(RouteAnalysisCompletionResultCode),
    ),
    ReasonCode: optionalKey(
      optionalRestJsonMember(RouteAnalysisCompletionReasonCode),
    ),
    ReasonContext: optionalKey(optionalRestJsonMember(ReasonContextMap)),
  }).annotate({ identifier: "RouteAnalysisCompletion" }),
);

export type RouteAnalysisCompletion = typeof RouteAnalysisCompletion.Type;

export const PathComponent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sequence: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Resource: optionalKey(optionalRestJsonMember(NetworkResourceSummary)),
    DestinationCidrBlock: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "PathComponent" }),
);

export type PathComponent = typeof PathComponent.Type;

export const SseRouteSseDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SseRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    SseVendor: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    SseRouteType: optionalKey(optionalRestJsonMember(SseRouteType)),
  }).annotate({ identifier: "SseRouteSseDestination" }),
);

export type SseRouteSseDestination = typeof SseRouteSseDestination.Type;

export const Via = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetworkFunctionGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(NetworkFunctionGroup)),
    ),
    WithEdgeOverrides: optionalKey(
      optionalRestJsonMember(Schema_Array(EdgeOverride)),
    ),
  }).annotate({ identifier: "Via" }),
);

export type Via = typeof Via.Type;

export const GetNetworkRoutesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    RouteTableIdentifier: RouteTableIdentifier,
    ExactCidrMatches: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    LongestPrefixMatches: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SubnetOfMatches: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SupernetOfMatches: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    PrefixListIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    States: optionalKey(optionalRestJsonMember(Schema_Array(RouteState))),
    Types: optionalKey(optionalRestJsonMember(Schema_Array(RouteType))),
    DestinationFilters: optionalKey(optionalRestJsonMember(FilterMap)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type GetNetworkRoutesRequest = typeof GetNetworkRoutesRequest.Type;

export const GetNetworkResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkResources: optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkResource)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      ConnectPeerAssociation: optionalKey(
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
    Struct({
      ConnectPeerAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectPeerAssociation)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetConnectPeerAssociationsResponseContent =
  typeof GetConnectPeerAssociationsResponseContent.Type;

export const AssociateContextStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContextStoreAssociation: optionalKey(
        optionalRestJsonMember(ContextStoreAssociation),
      ),
    }),
  );

export type AssociateContextStoreResponseContent =
  typeof AssociateContextStoreResponseContent.Type;

export const DisassociateContextStoreResponseContent =
  AssociateContextStoreResponseContent;

export type DisassociateContextStoreResponseContent =
  typeof DisassociateContextStoreResponseContent.Type;

export const GetContextStoreAssociationResponseContent =
  AssociateContextStoreResponseContent;

export type GetContextStoreAssociationResponseContent =
  typeof GetContextStoreAssociationResponseContent.Type;

export const ListContextStoreAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContextStoreAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(ContextStoreAssociation)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListContextStoreAssociationsResponseContent =
  typeof ListContextStoreAssociationsResponseContent.Type;

export const AssociateCustomerGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CustomerGatewayAssociation: optionalKey(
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
    Struct({
      CustomerGatewayAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(CustomerGatewayAssociation)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      LinkAssociation: optionalKey(optionalRestJsonMember(LinkAssociation)),
    }),
);

export type AssociateLinkResponseContent =
  typeof AssociateLinkResponseContent.Type;

export const DisassociateLinkResponseContent = AssociateLinkResponseContent;

export type DisassociateLinkResponseContent =
  typeof DisassociateLinkResponseContent.Type;

export const GetLinkAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LinkAssociations: optionalKey(
        optionalRestJsonMember(Schema_Array(LinkAssociation)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetLinkAssociationsResponseContent =
  typeof GetLinkAssociationsResponseContent.Type;

export const AssociateNetworkScopePrincipalResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkScopeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      Principal: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(68),
        schemaPattern_2,
      ),
      PrincipalRegions: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
      State: NetworkScopePrincipalState,
      StateReason: optionalKey(
        optionalRestJsonMember(NetworkScopePrincipalStateReason),
      ),
    }),
  );

export type AssociateNetworkScopePrincipalResponseContent =
  typeof AssociateNetworkScopePrincipalResponseContent.Type;

export const DisassociateNetworkScopePrincipalResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkScopeId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_2,
      ),
      Principal: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(68),
        schemaPattern_2,
      ),
      State: NetworkScopePrincipalState,
      StateReason: optionalKey(
        optionalRestJsonMember(NetworkScopePrincipalStateReason),
      ),
    }),
  );

export type DisassociateNetworkScopePrincipalResponseContent =
  typeof DisassociateNetworkScopePrincipalResponseContent.Type;

export const NetworkScopePrincipal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetworkScopeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    Principal: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(68),
      schemaPattern_2,
    ),
    PrincipalRegions: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(63), schemaPattern_2),
    ).check(isMinLength(1), isMaxLength(50)),
    State: NetworkScopePrincipalState,
    StateReason: optionalKey(
      optionalRestJsonMember(NetworkScopePrincipalStateReason),
    ),
  }).annotate({ identifier: "NetworkScopePrincipal" }),
);

export type NetworkScopePrincipal = typeof NetworkScopePrincipal.Type;

export const AssociateTransitGatewayConnectPeerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayConnectPeerAssociation: optionalKey(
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
    Struct({
      TransitGatewayConnectPeerAssociations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TransitGatewayConnectPeerAssociation),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      CoreNetworkId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern_5,
      ),
      EdgeLocation: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_2,
      ),
      TransportAttachmentId: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(50),
        schemaPattern,
      ),
      RoutingPolicyLabel: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NatGatewaySupport: optionalKey(
        optionalRestJsonMember(NatGatewaySupportValue),
      ),
      NatGatewayRules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRuleRequest).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      Options: ConnectAttachmentOptions,
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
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
    Struct({
      ConnectPeers: optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectPeerSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      Connection: optionalKey(optionalRestJsonMember(Connection)),
    }),
);

export type CreateConnectionResponseContent =
  typeof CreateConnectionResponseContent.Type;

export const DeleteConnectionResponseContent = CreateConnectionResponseContent;

export type DeleteConnectionResponseContent =
  typeof DeleteConnectionResponseContent.Type;

export const GetConnectionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Connections: optionalKey(
        optionalRestJsonMember(Schema_Array(Connection)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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

export const CreateContextStoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContextStore: optionalKey(optionalRestJsonMember(ContextStore)),
    }),
  );

export type CreateContextStoreResponseContent =
  typeof CreateContextStoreResponseContent.Type;

export const DeleteContextStoreResponseContent =
  CreateContextStoreResponseContent;

export type DeleteContextStoreResponseContent =
  typeof DeleteContextStoreResponseContent.Type;

export const GetContextStoreResponseContent = CreateContextStoreResponseContent;

export type GetContextStoreResponseContent =
  typeof GetContextStoreResponseContent.Type;

export const ListContextStoresResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContextStores: optionalKey(
        optionalRestJsonMember(Schema_Array(ContextStore)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListContextStoresResponseContent =
  typeof ListContextStoresResponseContent.Type;

export const UpdateContextStoreResponseContent =
  CreateContextStoreResponseContent;

export type UpdateContextStoreResponseContent =
  typeof UpdateContextStoreResponseContent.Type;

export const ListCoreNetworksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CoreNetworks: optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      Device: optionalKey(optionalRestJsonMember(Device)),
    }),
);

export type CreateDeviceResponseContent =
  typeof CreateDeviceResponseContent.Type;

export const DeleteDeviceResponseContent = CreateDeviceResponseContent;

export type DeleteDeviceResponseContent =
  typeof DeleteDeviceResponseContent.Type;

export const GetDevicesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Devices: optionalKey(optionalRestJsonMember(Schema_Array(Device))),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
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
    Struct({
      GlobalNetwork: optionalKey(optionalRestJsonMember(GlobalNetwork)),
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
    Struct({
      GlobalNetworks: optionalKey(
        optionalRestJsonMember(Schema_Array(GlobalNetwork)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
  Struct({
    Link: optionalKey(optionalRestJsonMember(Link)),
  }),
);

export type CreateLinkResponseContent = typeof CreateLinkResponseContent.Type;

export const DeleteLinkResponseContent = CreateLinkResponseContent;

export type DeleteLinkResponseContent = typeof DeleteLinkResponseContent.Type;

export const GetLinksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Links: optionalKey(optionalRestJsonMember(Schema_Array(Link))),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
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
  Struct({
    Site: optionalKey(optionalRestJsonMember(Site)),
  }),
);

export type CreateSiteResponseContent = typeof CreateSiteResponseContent.Type;

export const DeleteSiteResponseContent = CreateSiteResponseContent;

export type DeleteSiteResponseContent = typeof DeleteSiteResponseContent.Type;

export const GetSitesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Sites: optionalKey(optionalRestJsonMember(Schema_Array(Site))),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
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
    Struct({
      CoreNetworkPolicy: optionalKey(optionalRestJsonMember(CoreNetworkPolicy)),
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
    Struct({
      CoreNetworkPolicyVersions: optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkPolicyVersion)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      RouteTableArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1500),
            schemaPattern_2,
          ),
        ),
      ),
      CoreNetworkSegmentEdge: optionalKey(
        optionalRestJsonMember(CoreNetworkSegmentEdgeIdentifier),
      ),
      CoreNetworkNetworkFunctionGroup: optionalKey(
        optionalRestJsonMember(CoreNetworkNetworkFunctionGroupIdentifier),
      ),
      RouteTableType: optionalKey(optionalRestJsonMember(RouteTableType)),
      RouteTableTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      NetworkRoutes: optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkRoute)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type GetNetworkRoutesResponseContent =
  typeof GetNetworkRoutesResponseContent.Type;

export const ListCoreNetworkDryRunRoutesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkRoutes: optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkRoute)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListCoreNetworkDryRunRoutesResponseContent =
  typeof ListCoreNetworkDryRunRoutesResponseContent.Type;

export const ListContextChangesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ContextChanges: optionalKey(
        optionalRestJsonMember(Schema_Array(ContextChange)),
      ),
      FromVersionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      ToVersionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListContextChangesResponseContent =
  typeof ListContextChangesResponseContent.Type;

export const ListCoreNetworkRoutingInformationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkRoutingInformation: optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkRoutingInformation)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      OrganizationStatus: optionalKey(
        optionalRestJsonMember(OrganizationStatus),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      OrganizationStatus: optionalKey(
        optionalRestJsonMember(OrganizationStatus),
      ),
    }),
  );

export type StartOrganizationServiceAccessUpdateResponseContent =
  typeof StartOrganizationServiceAccessUpdateResponseContent.Type;

export const UpdateAttachmentNatConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern,
          ),
        ),
      ),
      NatGatewaySupport: optionalKey(
        optionalRestJsonMember(NatGatewaySupportState),
      ),
      NatSystemRouteSupport: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      NatGatewayRules: optionalKey(
        optionalRestJsonMember(
          Schema_Array(NatRule).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
    }),
  );

export type UpdateAttachmentNatConfigurationResponseContent =
  typeof UpdateAttachmentNatConfigurationResponseContent.Type;

export const AttachmentNatConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    NatGatewaySupport: optionalKey(
      optionalRestJsonMember(NatGatewaySupportState),
    ),
    NatSystemRouteSupport: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    NatGatewayRules: optionalKey(
      optionalRestJsonMember(
        Schema_Array(NatRule).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "AttachmentNatConfiguration" }),
);

export type AttachmentNatConfiguration = typeof AttachmentNatConfiguration.Type;

export const Attachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    CoreNetworkArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    AttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    OwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    AttachmentType: optionalKey(optionalRestJsonMember(AttachmentType)),
    State: optionalKey(optionalRestJsonMember(AttachmentState)),
    EdgeLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    AttachmentPolicyRuleNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SegmentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NetworkFunctionGroupName: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    NatGatewaySupport: optionalKey(
      optionalRestJsonMember(NatGatewaySupportState),
    ),
    NatSystemRouteSupport: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    ProposedSegmentChange: optionalKey(
      optionalRestJsonMember(ProposedSegmentChange),
    ),
    ProposedNetworkFunctionGroupChange: optionalKey(
      optionalRestJsonMember(ProposedNetworkFunctionGroupChange),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModificationErrors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AttachmentError).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "Attachment" }),
);

export type Attachment = typeof Attachment.Type;

export const ConnectPeer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    ConnectAttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    ConnectPeerId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_3,
        ),
      ),
    ),
    EdgeLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ConnectPeerState)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Configuration: optionalKey(
      optionalRestJsonMember(ConnectPeerConfiguration),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    SubnetArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_6,
        ),
      ),
    ),
    LastModificationErrors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConnectPeerError).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "ConnectPeer" }),
);

export type ConnectPeer = typeof ConnectPeer.Type;

export const CoreNetwork = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    CoreNetworkArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(CoreNetworkState)),
    Segments: optionalKey(
      optionalRestJsonMember(Schema_Array(CoreNetworkSegment)),
    ),
    NetworkFunctionGroups: optionalKey(
      optionalRestJsonMember(Schema_Array(CoreNetworkNetworkFunctionGroup)),
    ),
    Edges: optionalKey(optionalRestJsonMember(Schema_Array(CoreNetworkEdge))),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "CoreNetwork" }),
);

export type CoreNetwork = typeof CoreNetwork.Type;

export const NetworkScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetworkScopeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    NetworkScopeArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    AccessMode: NetworkScopeAccessMode,
    NetworkScopeRegions: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(63), schemaPattern_2),
    ).check(isMinLength(1), isMaxLength(50)),
    State: NetworkScopeState,
    StateReason: optionalKey(optionalRestJsonMember(NetworkScopeStateReason)),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "NetworkScope" }),
);

export type NetworkScope = typeof NetworkScope.Type;

export const NetworkScopeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NetworkScopeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(50),
      schemaPattern_2,
    ),
    NetworkScopeArn: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(500),
      schemaPattern_2,
    ),
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    AccessMode: NetworkScopeAccessMode,
    State: NetworkScopeState,
    StateReason: optionalKey(optionalRestJsonMember(NetworkScopeStateReason)),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "NetworkScopeSummary" }),
);

export type NetworkScopeSummary = typeof NetworkScopeSummary.Type;

export const SseConnect = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SseConnectId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_10,
        ),
      ),
    ),
    SseConnectArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_9,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    SseRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SseConnectSseRegion).check(
          isMinLength(2),
          isMaxLength(30),
        ),
      ),
    ),
    AttachmentRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SseConnectAttachmentRegion).check(
          isMinLength(0),
          isMaxLength(30),
        ),
      ),
    ),
    SseVendor: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(SseConnectState)),
    PartnerLinkStatus: optionalKey(
      optionalRestJsonMember(SseConnectPartnerLinkStatus),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }).annotate({ identifier: "SseConnect" }),
);

export type SseConnect = typeof SseConnect.Type;

export const SseConnectTransitGatewayAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseConnectTransitGatewayAttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_13,
          ),
        ),
      ),
      SseConnectTransitGatewayAttachmentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(500),
            schemaPattern_14,
          ),
        ),
      ),
      SseConnectId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_10,
          ),
        ),
      ),
      OwnerAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_2,
          ),
        ),
      ),
      TransitGatewayArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
      TransitGatewayAttachmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_2,
          ),
        ),
      ),
      State: optionalKey(
        optionalRestJsonMember(SseConnectTransitGatewayAttachmentState),
      ),
      StateReason: optionalKey(
        optionalRestJsonMember(SseConnectTransitGatewayAttachmentStateReason),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }).annotate({ identifier: "SseConnectTransitGatewayAttachment" }),
  );

export type SseConnectTransitGatewayAttachment =
  typeof SseConnectTransitGatewayAttachment.Type;

export const Peering = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    CoreNetworkArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    PeeringId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_11,
        ),
      ),
    ),
    OwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    PeeringType: optionalKey(optionalRestJsonMember(PeeringType)),
    State: optionalKey(optionalRestJsonMember(PeeringState)),
    EdgeLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModificationErrors: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PeeringError).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "Peering" }),
);

export type Peering = typeof Peering.Type;

export const TransitGatewayRegistration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    TransitGatewayArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    State: optionalKey(
      optionalRestJsonMember(TransitGatewayRegistrationStateReason),
    ),
  }).annotate({ identifier: "TransitGatewayRegistration" }),
);

export type TransitGatewayRegistration = typeof TransitGatewayRegistration.Type;

export const CoreNetworkChangeEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(ChangeType)),
    Action: optionalKey(optionalRestJsonMember(ChangeAction)),
    IdentifierPath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EventTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ChangeStatus)),
    Values: optionalKey(optionalRestJsonMember(CoreNetworkChangeEventValues)),
  }).annotate({ identifier: "CoreNetworkChangeEvent" }),
);

export type CoreNetworkChangeEvent = typeof CoreNetworkChangeEvent.Type;

export const NetworkTelemetry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RegisteredGatewayArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    CoreNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_5,
        ),
      ),
    ),
    AwsRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
    AccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    ResourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1500),
          schemaPattern_2,
        ),
      ),
    ),
    Address: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Health: optionalKey(optionalRestJsonMember(ConnectionHealth)),
  }).annotate({ identifier: "NetworkTelemetry" }),
);

export type NetworkTelemetry = typeof NetworkTelemetry.Type;

export const RouteAnalysisPath = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CompletionStatus: optionalKey(
      optionalRestJsonMember(RouteAnalysisCompletion),
    ),
    Path: optionalKey(optionalRestJsonMember(Schema_Array(PathComponent))),
  }).annotate({ identifier: "RouteAnalysisPath" }),
);

export type RouteAnalysisPath = typeof RouteAnalysisPath.Type;

export const SseConnectRouteDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SseDestination: optionalKey(optionalRestJsonMember(SseRouteSseDestination)),
    TransitGatewayDestination: optionalKey(
      optionalRestJsonMember(SseRouteTransitGatewayDestination),
    ),
    CoreNetworkDestination: optionalKey(
      optionalRestJsonMember(SseRouteCoreNetworkDestination),
    ),
  }).annotate({ identifier: "SseConnectRouteDestination" }),
);

export type SseConnectRouteDestination = typeof SseConnectRouteDestination.Type;

export const ServiceInsertionAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: optionalKey(optionalRestJsonMember(SegmentActionServiceInsertion)),
    Mode: optionalKey(optionalRestJsonMember(SendViaMode)),
    WhenSentTo: optionalKey(optionalRestJsonMember(WhenSentTo)),
    Via: optionalKey(optionalRestJsonMember(Via)),
  }).annotate({ identifier: "ServiceInsertionAction" }),
);

export type ServiceInsertionAction = typeof ServiceInsertionAction.Type;

export const ListNetworkScopePrincipalsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkScopePrincipals: Schema_Array(NetworkScopePrincipal),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListNetworkScopePrincipalsResponseContent =
  typeof ListNetworkScopePrincipalsResponseContent.Type;

export const ListAttachmentNatConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AttachmentNatConfigurations: Schema_Array(
        AttachmentNatConfiguration,
      ).check(isMinLength(0), isMaxLength(500)),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      Attachment: optionalKey(optionalRestJsonMember(Attachment)),
    }),
);

export type AcceptAttachmentResponseContent =
  typeof AcceptAttachmentResponseContent.Type;

export const DeleteAttachmentResponseContent = AcceptAttachmentResponseContent;

export type DeleteAttachmentResponseContent =
  typeof DeleteAttachmentResponseContent.Type;

export const ListAttachmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Attachments: optionalKey(
        optionalRestJsonMember(Schema_Array(Attachment)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
  Struct({
    Attachment: optionalKey(optionalRestJsonMember(Attachment)),
    TransportAttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern,
        ),
      ),
    ),
    Options: optionalKey(optionalRestJsonMember(ConnectAttachmentOptions)),
  }).annotate({ identifier: "ConnectAttachment" }),
);

export type ConnectAttachment = typeof ConnectAttachment.Type;

export const DirectConnectGatewayAttachment = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Attachment: optionalKey(optionalRestJsonMember(Attachment)),
      DirectConnectGatewayArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_7,
          ),
        ),
      ),
    }).annotate({ identifier: "DirectConnectGatewayAttachment" }),
);

export type DirectConnectGatewayAttachment =
  typeof DirectConnectGatewayAttachment.Type;

export const SiteToSiteVpnAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attachment: optionalKey(optionalRestJsonMember(Attachment)),
    VpnConnectionArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "SiteToSiteVpnAttachment" }),
);

export type SiteToSiteVpnAttachment = typeof SiteToSiteVpnAttachment.Type;

export const SseConnectAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attachment: optionalKey(optionalRestJsonMember(Attachment)),
    SseConnectArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(500),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "SseConnectAttachment" }),
);

export type SseConnectAttachment = typeof SseConnectAttachment.Type;

export const TransitGatewayRouteTableAttachment =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Attachment: optionalKey(optionalRestJsonMember(Attachment)),
      PeeringId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(50),
            schemaPattern_11,
          ),
        ),
      ),
      TransitGatewayRouteTableArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "TransitGatewayRouteTableAttachment" }),
  );

export type TransitGatewayRouteTableAttachment =
  typeof TransitGatewayRouteTableAttachment.Type;

export const VpcAttachment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attachment: optionalKey(optionalRestJsonMember(Attachment)),
    SubnetArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(500),
            schemaPattern_6,
          ),
        ),
      ),
    ),
    Options: optionalKey(optionalRestJsonMember(VpcOptions)),
  }).annotate({ identifier: "VpcAttachment" }),
);

export type VpcAttachment = typeof VpcAttachment.Type;

export const CreateConnectPeerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectPeer: optionalKey(optionalRestJsonMember(ConnectPeer)),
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
    Struct({
      CoreNetwork: optionalKey(optionalRestJsonMember(CoreNetwork)),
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

export const CreateNetworkScopeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkScope: NetworkScope,
    }),
  );

export type CreateNetworkScopeResponseContent =
  typeof CreateNetworkScopeResponseContent.Type;

export const DeleteNetworkScopeResponseContent =
  CreateNetworkScopeResponseContent;

export type DeleteNetworkScopeResponseContent =
  typeof DeleteNetworkScopeResponseContent.Type;

export const GetNetworkScopeResponseContent = CreateNetworkScopeResponseContent;

export type GetNetworkScopeResponseContent =
  typeof GetNetworkScopeResponseContent.Type;

export const UpdateNetworkScopeResponseContent =
  CreateNetworkScopeResponseContent;

export type UpdateNetworkScopeResponseContent =
  typeof UpdateNetworkScopeResponseContent.Type;

export const ListNetworkScopesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NetworkScopes: Schema_Array(NetworkScopeSummary),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListNetworkScopesResponseContent =
  typeof ListNetworkScopesResponseContent.Type;

export const CreateSseConnectResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SseConnect: optionalKey(optionalRestJsonMember(SseConnect)),
    }),
);

export type CreateSseConnectResponseContent =
  typeof CreateSseConnectResponseContent.Type;

export const DeleteSseConnectResponseContent = CreateSseConnectResponseContent;

export type DeleteSseConnectResponseContent =
  typeof DeleteSseConnectResponseContent.Type;

export const GetSseConnectResponseContent = CreateSseConnectResponseContent;

export type GetSseConnectResponseContent =
  typeof GetSseConnectResponseContent.Type;

export const ListSseConnectsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SseConnects: Schema_Array(SseConnect),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListSseConnectsResponseContent =
  typeof ListSseConnectsResponseContent.Type;

export const UpdateSseConnectResponseContent = CreateSseConnectResponseContent;

export type UpdateSseConnectResponseContent =
  typeof UpdateSseConnectResponseContent.Type;

export const CreateSseConnectTransitGatewayAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseConnectTransitGatewayAttachment: optionalKey(
        optionalRestJsonMember(SseConnectTransitGatewayAttachment),
      ),
    }),
  );

export type CreateSseConnectTransitGatewayAttachmentResponseContent =
  typeof CreateSseConnectTransitGatewayAttachmentResponseContent.Type;

export const DeleteSseConnectTransitGatewayAttachmentResponseContent =
  CreateSseConnectTransitGatewayAttachmentResponseContent;

export type DeleteSseConnectTransitGatewayAttachmentResponseContent =
  typeof DeleteSseConnectTransitGatewayAttachmentResponseContent.Type;

export const GetSseConnectTransitGatewayAttachmentResponseContent =
  CreateSseConnectTransitGatewayAttachmentResponseContent;

export type GetSseConnectTransitGatewayAttachmentResponseContent =
  typeof GetSseConnectTransitGatewayAttachmentResponseContent.Type;

export const ListSseConnectTransitGatewayAttachmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseConnectTransitGatewayAttachments: Schema_Array(
        SseConnectTransitGatewayAttachment,
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListSseConnectTransitGatewayAttachmentsResponseContent =
  typeof ListSseConnectTransitGatewayAttachmentsResponseContent.Type;

export const DeletePeeringResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Peering: optionalKey(optionalRestJsonMember(Peering)),
    }),
);

export type DeletePeeringResponseContent =
  typeof DeletePeeringResponseContent.Type;

export const ListPeeringsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Peerings: optionalKey(optionalRestJsonMember(Schema_Array(Peering))),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListPeeringsResponseContent =
  typeof ListPeeringsResponseContent.Type;

export const TransitGatewayPeering = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Peering: optionalKey(optionalRestJsonMember(Peering)),
    TransitGatewayArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(500),
          schemaPattern_2,
        ),
      ),
    ),
    TransitGatewayPeeringAttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "TransitGatewayPeering" }),
);

export type TransitGatewayPeering = typeof TransitGatewayPeering.Type;

export const DeregisterTransitGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRegistration: optionalKey(
        optionalRestJsonMember(TransitGatewayRegistration),
      ),
    }),
  );

export type DeregisterTransitGatewayResponseContent =
  typeof DeregisterTransitGatewayResponseContent.Type;

export const GetTransitGatewayRegistrationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRegistrations: optionalKey(
        optionalRestJsonMember(Schema_Array(TransitGatewayRegistration)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      CoreNetworkChangeEvents: optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkChangeEvent)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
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
    Struct({
      NetworkTelemetry: optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkTelemetry)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetNetworkTelemetryResponseContent =
  typeof GetNetworkTelemetryResponseContent.Type;

export const RouteAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GlobalNetworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(50),
          schemaPattern_2,
        ),
      ),
    ),
    OwnerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_2,
        ),
      ),
    ),
    RouteAnalysisId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    StartTimestamp: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(RouteAnalysisStatus)),
    Source: optionalKey(optionalRestJsonMember(RouteAnalysisEndpointOptions)),
    Destination: optionalKey(
      optionalRestJsonMember(RouteAnalysisEndpointOptions),
    ),
    IncludeReturnPath: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    UseMiddleboxes: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ForwardPath: optionalKey(optionalRestJsonMember(RouteAnalysisPath)),
    ReturnPath: optionalKey(optionalRestJsonMember(RouteAnalysisPath)),
  }).annotate({ identifier: "RouteAnalysis" }),
);

export type RouteAnalysis = typeof RouteAnalysis.Type;

export const SseConnectRoute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DestinationCidrBlock: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Destinations: optionalKey(
      optionalRestJsonMember(Schema_Array(SseConnectRouteDestination)),
    ),
    Source: optionalKey(optionalRestJsonMember(SseConnectRouteSource)),
  }).annotate({ identifier: "SseConnectRoute" }),
);

export type SseConnectRoute = typeof SseConnectRoute.Type;

export const CoreNetworkChangeValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SegmentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    NetworkFunctionGroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    EdgeLocations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    Asn: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Cidr: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    DestinationIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    InsideCidrBlocks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    SharedSegments: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    ServiceInsertionActions: optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceInsertionAction)),
    ),
    VpnEcmpSupport: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    DnsSupport: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    SecurityGroupReferencingSupport: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    RoutingPolicyDirection: optionalKey(
      optionalRestJsonMember(RoutingPolicyDirection),
    ),
    RoutingPolicy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(10000000),
          schemaPattern_2,
        ),
      ),
    ),
    PeerEdgeLocations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    AttachmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    RoutingPolicyAssociationDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(RoutingPolicyAssociationDetail)),
    ),
    MultipathResilience: optionalKey(
      optionalRestJsonMember(MultipathResilienceChangeValues),
    ),
  }).annotate({ identifier: "CoreNetworkChangeValues" }),
);

export type CoreNetworkChangeValues = typeof CoreNetworkChangeValues.Type;

export const CreateConnectAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectAttachment: optionalKey(optionalRestJsonMember(ConnectAttachment)),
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
    Struct({
      DirectConnectGatewayAttachment: optionalKey(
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
    Struct({
      SiteToSiteVpnAttachment: optionalKey(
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

export const CreateSseConnectAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SseConnectAttachment: optionalKey(
        optionalRestJsonMember(SseConnectAttachment),
      ),
    }),
  );

export type CreateSseConnectAttachmentResponseContent =
  typeof CreateSseConnectAttachmentResponseContent.Type;

export const GetSseConnectAttachmentResponseContent =
  CreateSseConnectAttachmentResponseContent;

export type GetSseConnectAttachmentResponseContent =
  typeof GetSseConnectAttachmentResponseContent.Type;

export const CreateTransitGatewayRouteTableAttachmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TransitGatewayRouteTableAttachment: optionalKey(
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
    Struct({
      VpcAttachment: optionalKey(optionalRestJsonMember(VpcAttachment)),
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
    Struct({
      TransitGatewayPeering: optionalKey(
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
    Struct({
      RouteAnalysis: optionalKey(optionalRestJsonMember(RouteAnalysis)),
    }),
);

export type GetRouteAnalysisResponseContent =
  typeof GetRouteAnalysisResponseContent.Type;

export const StartRouteAnalysisResponseContent =
  GetRouteAnalysisResponseContent;

export type StartRouteAnalysisResponseContent =
  typeof StartRouteAnalysisResponseContent.Type;

export const GetSseConnectRoutesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Routes: Schema_Array(SseConnectRoute),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetSseConnectRoutesResponseContent =
  typeof GetSseConnectRoutesResponseContent.Type;

export const CoreNetworkChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(optionalRestJsonMember(ChangeType)),
    Action: optionalKey(optionalRestJsonMember(ChangeAction)),
    Identifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    PreviousValues: optionalKey(
      optionalRestJsonMember(CoreNetworkChangeValues),
    ),
    NewValues: optionalKey(optionalRestJsonMember(CoreNetworkChangeValues)),
    IdentifierPath: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "CoreNetworkChange" }),
);

export type CoreNetworkChange = typeof CoreNetworkChange.Type;

export const GetCoreNetworkChangeSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      CoreNetworkChanges: optionalKey(
        optionalRestJsonMember(Schema_Array(CoreNetworkChange)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type GetCoreNetworkChangeSetResponseContent =
  typeof GetCoreNetworkChangeSetResponseContent.Type;
