import type { AwsServiceDefinition } from "@nomoss/aws/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as FxSchema from "effect/Schema";
import * as Schemas from "./schemas.js";

export const ec2Service: AwsServiceDefinition = {
  service: "com.amazonaws.ec2#AmazonEC2",
  version: "2016-11-15",
  protocol: "ec2Query",
  signingName: "ec2",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://ec2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ec2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ec2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ec2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ec2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ec2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ec2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ec2-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
  xmlNamespace: "http://ec2.amazonaws.com/doc/2016-11-15",
};

const allocateAddressOperation = () =>
  queryOperation({
    name: "AllocateAddress",
    input: Schemas.AllocateAddressRequest,
    output: Schemas.AllocateAddressResult,
    errors: [],
  } as const);

const associateRouteTableOperation = () =>
  queryOperation({
    name: "AssociateRouteTable",
    input: Schemas.AssociateRouteTableRequest,
    output: Schemas.AssociateRouteTableResult,
    errors: [],
  } as const);

const associateSubnetCidrBlockOperation = () =>
  queryOperation({
    name: "AssociateSubnetCidrBlock",
    input: Schemas.AssociateSubnetCidrBlockRequest,
    output: Schemas.AssociateSubnetCidrBlockResult,
    errors: [],
  } as const);

const attachInternetGatewayOperation = () =>
  queryOperation({
    name: "AttachInternetGateway",
    input: Schemas.AttachInternetGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const attachVpnGatewayOperation = () =>
  queryOperation({
    name: "AttachVpnGateway",
    input: Schemas.AttachVpnGatewayRequest,
    output: Schemas.AttachVpnGatewayResult,
    errors: [],
  } as const);

const createInternetGatewayOperation = () =>
  queryOperation({
    name: "CreateInternetGateway",
    input: Schemas.CreateInternetGatewayRequest,
    output: Schemas.CreateInternetGatewayResult,
    errors: [],
  } as const);

const createNatGatewayOperation = () =>
  queryOperation({
    name: "CreateNatGateway",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateNatGatewayRequest,
    output: Schemas.CreateNatGatewayResult,
    errors: [],
  } as const);

const createRouteOperation = () =>
  queryOperation({
    name: "CreateRoute",
    input: Schemas.CreateRouteRequest,
    output: Schemas.CreateRouteResult,
    errors: [],
  } as const);

const createRouteTableOperation = () =>
  queryOperation({
    name: "CreateRouteTable",
    idempotencyTokens: ["ClientToken"],
    input: Schemas.CreateRouteTableRequest,
    output: Schemas.CreateRouteTableResult,
    errors: [],
  } as const);

const createSubnetOperation = () =>
  queryOperation({
    name: "CreateSubnet",
    input: Schemas.CreateSubnetRequest,
    output: Schemas.CreateSubnetResult,
    errors: [],
  } as const);

const createTagsOperation = () =>
  queryOperation({
    name: "CreateTags",
    input: Schemas.CreateTagsRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const createVpcOperation = () =>
  queryOperation({
    name: "CreateVpc",
    input: Schemas.CreateVpcRequest,
    output: Schemas.CreateVpcResult,
    errors: [],
  } as const);

const createVpcEndpointOperation = () =>
  queryOperation({
    name: "CreateVpcEndpoint",
    input: Schemas.CreateVpcEndpointRequest,
    output: Schemas.CreateVpcEndpointResult,
    errors: [],
  } as const);

const deleteInternetGatewayOperation = () =>
  queryOperation({
    name: "DeleteInternetGateway",
    input: Schemas.DeleteInternetGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteNatGatewayOperation = () =>
  queryOperation({
    name: "DeleteNatGateway",
    input: Schemas.DeleteNatGatewayRequest,
    output: Schemas.DeleteNatGatewayResult,
    errors: [],
  } as const);

const deleteRouteOperation = () =>
  queryOperation({
    name: "DeleteRoute",
    input: Schemas.DeleteRouteRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteRouteTableOperation = () =>
  queryOperation({
    name: "DeleteRouteTable",
    input: Schemas.DeleteRouteTableRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteSubnetOperation = () =>
  queryOperation({
    name: "DeleteSubnet",
    input: Schemas.DeleteSubnetRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteTagsOperation = () =>
  queryOperation({
    name: "DeleteTags",
    input: Schemas.DeleteTagsRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteVpcOperation = () =>
  queryOperation({
    name: "DeleteVpc",
    input: Schemas.DeleteVpcRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const deleteVpcEndpointsOperation = () =>
  queryOperation({
    name: "DeleteVpcEndpoints",
    input: Schemas.DeleteVpcEndpointsRequest,
    output: Schemas.DeleteVpcEndpointsResult,
    errors: [],
  } as const);

const describeAddressesOperation = () =>
  queryOperation({
    name: "DescribeAddresses",
    input: Schemas.DescribeAddressesRequest,
    output: Schemas.DescribeAddressesResult,
    errors: [],
  } as const);

const describeInternetGatewaysOperation = () =>
  queryOperation({
    name: "DescribeInternetGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeInternetGatewaysRequest,
    output: Schemas.DescribeInternetGatewaysResult,
    errors: [],
  } as const);

const describeNatGatewaysOperation = () =>
  queryOperation({
    name: "DescribeNatGateways",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNatGatewaysRequest,
    output: Schemas.DescribeNatGatewaysResult,
    errors: [],
  } as const);

const describeNetworkAclsOperation = () =>
  queryOperation({
    name: "DescribeNetworkAcls",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkAclsRequest,
    output: Schemas.DescribeNetworkAclsResult,
    errors: [],
  } as const);

const describeNetworkInterfacesOperation = () =>
  queryOperation({
    name: "DescribeNetworkInterfaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkInterfacesRequest,
    output: Schemas.DescribeNetworkInterfacesResult,
    errors: [],
  } as const);

const describeRouteTablesOperation = () =>
  queryOperation({
    name: "DescribeRouteTables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeRouteTablesRequest,
    output: Schemas.DescribeRouteTablesResult,
    errors: [],
  } as const);

const describeSecurityGroupsOperation = () =>
  queryOperation({
    name: "DescribeSecurityGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSecurityGroupsRequest,
    output: Schemas.DescribeSecurityGroupsResult,
    errors: [],
  } as const);

const describeSubnetsOperation = () =>
  queryOperation({
    name: "DescribeSubnets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSubnetsRequest,
    output: Schemas.DescribeSubnetsResult,
    errors: [],
  } as const);

const describeVpcAttributeOperation = () =>
  queryOperation({
    name: "DescribeVpcAttribute",
    input: Schemas.DescribeVpcAttributeRequest,
    output: Schemas.DescribeVpcAttributeResult,
    errors: [],
  } as const);

const describeVpcEndpointsOperation = () =>
  queryOperation({
    name: "DescribeVpcEndpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcEndpointsRequest,
    output: Schemas.DescribeVpcEndpointsResult,
    errors: [],
  } as const);

const describeVpcsOperation = () =>
  queryOperation({
    name: "DescribeVpcs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcsRequest,
    output: Schemas.DescribeVpcsResult,
    errors: [],
  } as const);

const describeVpnGatewaysOperation = () =>
  queryOperation({
    name: "DescribeVpnGateways",
    input: Schemas.DescribeVpnGatewaysRequest,
    output: Schemas.DescribeVpnGatewaysResult,
    errors: [],
  } as const);

const detachInternetGatewayOperation = () =>
  queryOperation({
    name: "DetachInternetGateway",
    input: Schemas.DetachInternetGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const detachVpnGatewayOperation = () =>
  queryOperation({
    name: "DetachVpnGateway",
    input: Schemas.DetachVpnGatewayRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const disassociateRouteTableOperation = () =>
  queryOperation({
    name: "DisassociateRouteTable",
    input: Schemas.DisassociateRouteTableRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const disassociateSubnetCidrBlockOperation = () =>
  queryOperation({
    name: "DisassociateSubnetCidrBlock",
    input: Schemas.DisassociateSubnetCidrBlockRequest,
    output: Schemas.DisassociateSubnetCidrBlockResult,
    errors: [],
  } as const);

const modifySubnetAttributeOperation = () =>
  queryOperation({
    name: "ModifySubnetAttribute",
    input: Schemas.ModifySubnetAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyVpcAttributeOperation = () =>
  queryOperation({
    name: "ModifyVpcAttribute",
    input: Schemas.ModifyVpcAttributeRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const modifyVpcEndpointOperation = () =>
  queryOperation({
    name: "ModifyVpcEndpoint",
    input: Schemas.ModifyVpcEndpointRequest,
    output: Schemas.ModifyVpcEndpointResult,
    errors: [],
  } as const);

const modifyVpcTenancyOperation = () =>
  queryOperation({
    name: "ModifyVpcTenancy",
    input: Schemas.ModifyVpcTenancyRequest,
    output: Schemas.ModifyVpcTenancyResult,
    errors: [],
  } as const);

const releaseAddressOperation = () =>
  queryOperation({
    name: "ReleaseAddress",
    input: Schemas.ReleaseAddressRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const replaceRouteOperation = () =>
  queryOperation({
    name: "ReplaceRoute",
    input: Schemas.ReplaceRouteRequest,
    output: FxSchema.Void,
    errors: [],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  ec2Service.version,
  "ec2Query",
);

/** Allocates an Elastic IP address to your Amazon Web Services account. After you allocate the Elastic IP address you can associate it with an instance or network interface. After you release an Elastic IP address, it is released to the IP address pool and can be allocated to a different Amazon Web Services account. */
export const makeAllocateAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(allocateAddressOperation()),
  );

/** Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to your VPC with a route table in your VPC. This association causes traffic from the subnet or gateway to be routed according to the routes in the route table. The action returns an association ID, which you need in order to disassociate the route table later. A route table can be associated with multiple subnets. */
export const makeAssociateRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateRouteTableOperation()),
  );

/** Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. */
export const makeAssociateSubnetCidrBlock = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(associateSubnetCidrBlockOperation()),
  );

/** Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information, see Internet gateways in the Amazon VPC User Guide. Success means AWS accepted the request. */
export const makeAttachInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachInternetGatewayOperation()),
  );

/** Attaches an available virtual private gateway to a VPC. You can attach one virtual private gateway to one VPC at a time. */
export const makeAttachVpnGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(attachVpnGatewayOperation()),
  );

/** Creates an internet gateway for use with a VPC. After creating the internet gateway, you attach it to a VPC using AttachInternetGateway. */
export const makeCreateInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createInternetGatewayOperation()),
  );

/** Creates a NAT gateway in the specified subnet. This action creates a network interface in the specified subnet with a private IP address from the IP address range of the subnet. You can create either a public NAT gateway or a private NAT gateway. */
export const makeCreateNatGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createNatGatewayOperation()),
  );

/** Creates a route in a route table within a VPC. */
export const makeCreateRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteOperation()),
  );

/** Creates a route table for the specified VPC. After you create a route table, you can add routes and associate the table with a subnet. */
export const makeCreateRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createRouteTableOperation()),
  );

/** Creates a subnet in the specified VPC. For an IPv4 only subnet, specify an IPv4 CIDR block. If the VPC has an IPv6 CIDR block, you can create an IPv6 only subnet or a dual stack subnet instead. For an IPv6 only subnet, specify an IPv6 CIDR block. For a dual stack subnet, specify both an IPv4 CIDR block and an IPv6 CIDR block. */
export const makeCreateSubnet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createSubnetOperation()),
  );

/** Adds or overwrites only the specified tags for the specified Amazon EC2 resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique per resource. Success means AWS accepted the request. */
export const makeCreateTags = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createTagsOperation()),
  );

/** Creates a VPC with the specified CIDR blocks. */
export const makeCreateVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcOperation()),
  );

/** Creates a VPC endpoint. A VPC endpoint provides a private connection between the specified VPC and the specified endpoint service. You can use an endpoint service provided by Amazon Web Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account. For more information, see the Amazon Web Services PrivateLink User Guide. */
export const makeCreateVpcEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(createVpcEndpointOperation()),
  );

/** Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it. Success means AWS accepted the request. */
export const makeDeleteInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteInternetGatewayOperation()),
  );

/** Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables. */
export const makeDeleteNatGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteNatGatewayOperation()),
  );

/** Deletes the specified route from the specified route table. Success means AWS accepted the request. */
export const makeDeleteRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteOperation()),
  );

/** Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table. Success means AWS accepted the request. */
export const makeDeleteRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteRouteTableOperation()),
  );

/** Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet. Success means AWS accepted the request. */
export const makeDeleteSubnet = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteSubnetOperation()),
  );

/** Deletes the specified set of tags from the specified set of resources. Success means AWS accepted the request. */
export const makeDeleteTags = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteTagsOperation()),
  );

/** Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on. When you delete the VPC, it deletes the default security group, network ACL, and route table for the VPC. Success means AWS accepted the request. */
export const makeDeleteVpc = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcOperation()),
  );

/** Deletes the specified VPC endpoints. */
export const makeDeleteVpcEndpoints = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(deleteVpcEndpointsOperation()),
  );

/** Describes the specified Elastic IP addresses or all of your Elastic IP addresses. */
export const makeDescribeAddresses = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeAddressesOperation()),
  );

/** Describes your internet gateways. The default is to describe all your internet gateways. Alternatively, you can specify specific internet gateway IDs or filter the results to include only the internet gateways that match specific criteria. This call returns one page. Use describeInternetGatewaysPages to read subsequent pages. */
export const makeDescribeInternetGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeInternetGatewaysOperation()),
  );

/** Describes your NAT gateways. The default is to describe all your NAT gateways. Alternatively, you can specify specific NAT gateway IDs or filter the results to include only the NAT gateways that match specific criteria. This call returns one page. Use describeNatGatewaysPages to read subsequent pages. */
export const makeDescribeNatGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNatGatewaysOperation()),
  );

/** Describes your network ACLs. The default is to describe all your network ACLs. Alternatively, you can specify specific network ACL IDs or filter the results to include only the network ACLs that match specific criteria. This call returns one page. Use describeNetworkAclsPages to read subsequent pages. */
export const makeDescribeNetworkAcls = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkAclsOperation()),
  );

/** Describes the specified network interfaces or all your network interfaces. This call returns one page. Use describeNetworkInterfacesPages to read subsequent pages. */
export const makeDescribeNetworkInterfaces = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeNetworkInterfacesOperation()),
  );

/** Describes your route tables. The default is to describe all your route tables. Alternatively, you can specify specific route table IDs or filter the results to include only the route tables that match specific criteria. This call returns one page. Use describeRouteTablesPages to read subsequent pages. */
export const makeDescribeRouteTables = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeRouteTablesOperation()),
  );

/** Describes the specified security groups or all of your security groups. This call returns one page. Use describeSecurityGroupsPages to read subsequent pages. */
export const makeDescribeSecurityGroups = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSecurityGroupsOperation()),
  );

/** Describes your subnets. The default is to describe all your subnets. Alternatively, you can specify specific subnet IDs or filter the results to include only the subnets that match specific criteria. This call returns one page. Use describeSubnetsPages to read subsequent pages. */
export const makeDescribeSubnets = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeSubnetsOperation()),
  );

/** Describes the specified attribute of the specified VPC. You can specify only one attribute at a time. */
export const makeDescribeVpcAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcAttributeOperation()),
  );

/** Describes your VPC endpoints. The default is to describe all your VPC endpoints. Alternatively, you can specify specific VPC endpoint IDs or filter the results to include only the VPC endpoints that match specific criteria. This call returns one page. Use describeVpcEndpointsPages to read subsequent pages. */
export const makeDescribeVpcEndpoints = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcEndpointsOperation()),
  );

/** Describes your VPCs. The default is to describe all your VPCs. Alternatively, you can specify specific VPC IDs or filter the results to include only the VPCs that match specific criteria. This call returns one page. Use describeVpcsPages to read subsequent pages. */
export const makeDescribeVpcs = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpcsOperation()),
  );

/** Describes one or more of your virtual private gateways. */
export const makeDescribeVpnGateways = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(describeVpnGatewaysOperation()),
  );

/** Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses. Success means AWS accepted the request. */
export const makeDetachInternetGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachInternetGatewayOperation()),
  );

/** Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the VPC and not use it anymore. You can confirm a virtual private gateway has been completely detached from a VPC by describing the virtual private gateway (any attachments to the virtual private gateway are also described). Success means AWS accepted the request. */
export const makeDetachVpnGateway = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(detachVpnGatewayOperation()),
  );

/** Disassociates a subnet or gateway from a route table. Success means AWS accepted the request. */
export const makeDisassociateRouteTable = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateRouteTableOperation()),
  );

/** Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. */
export const makeDisassociateSubnetCidrBlock = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(disassociateSubnetCidrBlockOperation()),
  );

/** Modifies a subnet attribute. You can only modify one attribute at a time. Success means AWS accepted the request. */
export const makeModifySubnetAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifySubnetAttributeOperation()),
  );

/** Modifies the specified attribute of the specified VPC. Success means AWS accepted the request. */
export const makeModifyVpcAttribute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcAttributeOperation()),
  );

/** Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the Amazon Web Services PrivateLink Guide. */
export const makeModifyVpcEndpoint = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcEndpointOperation()),
  );

/** Modifies the instance tenancy attribute of the specified VPC. You can change the instance tenancy attribute of a VPC to default only. You cannot change the instance tenancy attribute to dedicated. */
export const makeModifyVpcTenancy = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(modifyVpcTenancyOperation()),
  );

/** Releases the specified Elastic IP address. Success means AWS accepted the request. */
export const makeReleaseAddress = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(releaseAddressOperation()),
  );

/** Replaces an existing route within a route table in a VPC. Success means AWS accepted the request. */
export const makeReplaceRoute = () =>
  FxEffect.map(AwsOperationClient, (aws) =>
    aws.bindOperation(ec2Service)(replaceRouteOperation()),
  );

/** The makeEC2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEC2Client = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ec2Service);
  const bindOperationPages = aws.bindOperationPages(ec2Service);
  const describeInternetGatewaysOperationDefinition =
    describeInternetGatewaysOperation();
  const describeNatGatewaysOperationDefinition = describeNatGatewaysOperation();
  const describeNetworkAclsOperationDefinition = describeNetworkAclsOperation();
  const describeNetworkInterfacesOperationDefinition =
    describeNetworkInterfacesOperation();
  const describeRouteTablesOperationDefinition = describeRouteTablesOperation();
  const describeSecurityGroupsOperationDefinition =
    describeSecurityGroupsOperation();
  const describeSubnetsOperationDefinition = describeSubnetsOperation();
  const describeVpcEndpointsOperationDefinition =
    describeVpcEndpointsOperation();
  const describeVpcsOperationDefinition = describeVpcsOperation();
  return {
    /** Allocates an Elastic IP address to your Amazon Web Services account. After you allocate the Elastic IP address you can associate it with an instance or network interface. After you release an Elastic IP address, it is released to the IP address pool and can be allocated to a different Amazon Web Services account. */
    allocateAddress: bindOperation(allocateAddressOperation()),
    /** Associates a subnet in your VPC or an internet gateway or virtual private gateway attached to your VPC with a route table in your VPC. This association causes traffic from the subnet or gateway to be routed according to the routes in the route table. The action returns an association ID, which you need in order to disassociate the route table later. A route table can be associated with multiple subnets. */
    associateRouteTable: bindOperation(associateRouteTableOperation()),
    /** Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. */
    associateSubnetCidrBlock: bindOperation(
      associateSubnetCidrBlockOperation(),
    ),
    /** Attaches an internet gateway or a virtual private gateway to a VPC, enabling connectivity between the internet and the VPC. For more information, see Internet gateways in the Amazon VPC User Guide. Success means AWS accepted the request. */
    attachInternetGateway: bindOperation(attachInternetGatewayOperation()),
    /** Attaches an available virtual private gateway to a VPC. You can attach one virtual private gateway to one VPC at a time. */
    attachVpnGateway: bindOperation(attachVpnGatewayOperation()),
    /** Creates an internet gateway for use with a VPC. After creating the internet gateway, you attach it to a VPC using AttachInternetGateway. */
    createInternetGateway: bindOperation(createInternetGatewayOperation()),
    /** Creates a NAT gateway in the specified subnet. This action creates a network interface in the specified subnet with a private IP address from the IP address range of the subnet. You can create either a public NAT gateway or a private NAT gateway. */
    createNatGateway: bindOperation(createNatGatewayOperation()),
    /** Creates a route in a route table within a VPC. */
    createRoute: bindOperation(createRouteOperation()),
    /** Creates a route table for the specified VPC. After you create a route table, you can add routes and associate the table with a subnet. */
    createRouteTable: bindOperation(createRouteTableOperation()),
    /** Creates a subnet in the specified VPC. For an IPv4 only subnet, specify an IPv4 CIDR block. If the VPC has an IPv6 CIDR block, you can create an IPv6 only subnet or a dual stack subnet instead. For an IPv6 only subnet, specify an IPv6 CIDR block. For a dual stack subnet, specify both an IPv4 CIDR block and an IPv6 CIDR block. */
    createSubnet: bindOperation(createSubnetOperation()),
    /** Adds or overwrites only the specified tags for the specified Amazon EC2 resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique per resource. Success means AWS accepted the request. */
    createTags: bindOperation(createTagsOperation()),
    /** Creates a VPC with the specified CIDR blocks. */
    createVpc: bindOperation(createVpcOperation()),
    /** Creates a VPC endpoint. A VPC endpoint provides a private connection between the specified VPC and the specified endpoint service. You can use an endpoint service provided by Amazon Web Services, an Amazon Web Services Marketplace Partner, or another Amazon Web Services account. For more information, see the Amazon Web Services PrivateLink User Guide. */
    createVpcEndpoint: bindOperation(createVpcEndpointOperation()),
    /** Deletes the specified internet gateway. You must detach the internet gateway from the VPC before you can delete it. Success means AWS accepted the request. */
    deleteInternetGateway: bindOperation(deleteInternetGatewayOperation()),
    /** Deletes the specified NAT gateway. Deleting a public NAT gateway disassociates its Elastic IP address, but does not release the address from your account. Deleting a NAT gateway does not delete any NAT gateway routes in your route tables. */
    deleteNatGateway: bindOperation(deleteNatGatewayOperation()),
    /** Deletes the specified route from the specified route table. Success means AWS accepted the request. */
    deleteRoute: bindOperation(deleteRouteOperation()),
    /** Deletes the specified route table. You must disassociate the route table from any subnets before you can delete it. You can't delete the main route table. Success means AWS accepted the request. */
    deleteRouteTable: bindOperation(deleteRouteTableOperation()),
    /** Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet. Success means AWS accepted the request. */
    deleteSubnet: bindOperation(deleteSubnetOperation()),
    /** Deletes the specified set of tags from the specified set of resources. Success means AWS accepted the request. */
    deleteTags: bindOperation(deleteTagsOperation()),
    /** Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on. When you delete the VPC, it deletes the default security group, network ACL, and route table for the VPC. Success means AWS accepted the request. */
    deleteVpc: bindOperation(deleteVpcOperation()),
    /** Deletes the specified VPC endpoints. */
    deleteVpcEndpoints: bindOperation(deleteVpcEndpointsOperation()),
    /** Describes the specified Elastic IP addresses or all of your Elastic IP addresses. */
    describeAddresses: bindOperation(describeAddressesOperation()),
    /** Describes your internet gateways. The default is to describe all your internet gateways. Alternatively, you can specify specific internet gateway IDs or filter the results to include only the internet gateways that match specific criteria. This call returns one page. Use describeInternetGatewaysPages to read subsequent pages. */
    describeInternetGateways: bindOperation(
      describeInternetGatewaysOperationDefinition,
    ),
    /** Describes your NAT gateways. The default is to describe all your NAT gateways. Alternatively, you can specify specific NAT gateway IDs or filter the results to include only the NAT gateways that match specific criteria. This call returns one page. Use describeNatGatewaysPages to read subsequent pages. */
    describeNatGateways: bindOperation(describeNatGatewaysOperationDefinition),
    /** Describes your network ACLs. The default is to describe all your network ACLs. Alternatively, you can specify specific network ACL IDs or filter the results to include only the network ACLs that match specific criteria. This call returns one page. Use describeNetworkAclsPages to read subsequent pages. */
    describeNetworkAcls: bindOperation(describeNetworkAclsOperationDefinition),
    /** Describes the specified network interfaces or all your network interfaces. This call returns one page. Use describeNetworkInterfacesPages to read subsequent pages. */
    describeNetworkInterfaces: bindOperation(
      describeNetworkInterfacesOperationDefinition,
    ),
    /** Describes your route tables. The default is to describe all your route tables. Alternatively, you can specify specific route table IDs or filter the results to include only the route tables that match specific criteria. This call returns one page. Use describeRouteTablesPages to read subsequent pages. */
    describeRouteTables: bindOperation(describeRouteTablesOperationDefinition),
    /** Describes the specified security groups or all of your security groups. This call returns one page. Use describeSecurityGroupsPages to read subsequent pages. */
    describeSecurityGroups: bindOperation(
      describeSecurityGroupsOperationDefinition,
    ),
    /** Describes your subnets. The default is to describe all your subnets. Alternatively, you can specify specific subnet IDs or filter the results to include only the subnets that match specific criteria. This call returns one page. Use describeSubnetsPages to read subsequent pages. */
    describeSubnets: bindOperation(describeSubnetsOperationDefinition),
    /** Describes the specified attribute of the specified VPC. You can specify only one attribute at a time. */
    describeVpcAttribute: bindOperation(describeVpcAttributeOperation()),
    /** Describes your VPC endpoints. The default is to describe all your VPC endpoints. Alternatively, you can specify specific VPC endpoint IDs or filter the results to include only the VPC endpoints that match specific criteria. This call returns one page. Use describeVpcEndpointsPages to read subsequent pages. */
    describeVpcEndpoints: bindOperation(
      describeVpcEndpointsOperationDefinition,
    ),
    /** Describes your VPCs. The default is to describe all your VPCs. Alternatively, you can specify specific VPC IDs or filter the results to include only the VPCs that match specific criteria. This call returns one page. Use describeVpcsPages to read subsequent pages. */
    describeVpcs: bindOperation(describeVpcsOperationDefinition),
    /** Describes one or more of your virtual private gateways. */
    describeVpnGateways: bindOperation(describeVpnGatewaysOperation()),
    /** Detaches an internet gateway from a VPC, disabling connectivity between the internet and the VPC. The VPC must not contain any running instances with Elastic IP addresses or public IPv4 addresses. Success means AWS accepted the request. */
    detachInternetGateway: bindOperation(detachInternetGatewayOperation()),
    /** Detaches a virtual private gateway from a VPC. You do this if you're planning to turn off the VPC and not use it anymore. You can confirm a virtual private gateway has been completely detached from a VPC by describing the virtual private gateway (any attachments to the virtual private gateway are also described). Success means AWS accepted the request. */
    detachVpnGateway: bindOperation(detachVpnGatewayOperation()),
    /** Disassociates a subnet or gateway from a route table. Success means AWS accepted the request. */
    disassociateRouteTable: bindOperation(disassociateRouteTableOperation()),
    /** Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. */
    disassociateSubnetCidrBlock: bindOperation(
      disassociateSubnetCidrBlockOperation(),
    ),
    /** Modifies a subnet attribute. You can only modify one attribute at a time. Success means AWS accepted the request. */
    modifySubnetAttribute: bindOperation(modifySubnetAttributeOperation()),
    /** Modifies the specified attribute of the specified VPC. Success means AWS accepted the request. */
    modifyVpcAttribute: bindOperation(modifyVpcAttributeOperation()),
    /** Modifies attributes of a specified VPC endpoint. The attributes that you can modify depend on the type of VPC endpoint (interface, gateway, or Gateway Load Balancer). For more information, see the Amazon Web Services PrivateLink Guide. */
    modifyVpcEndpoint: bindOperation(modifyVpcEndpointOperation()),
    /** Modifies the instance tenancy attribute of the specified VPC. You can change the instance tenancy attribute of a VPC to default only. You cannot change the instance tenancy attribute to dedicated. */
    modifyVpcTenancy: bindOperation(modifyVpcTenancyOperation()),
    /** Releases the specified Elastic IP address. Success means AWS accepted the request. */
    releaseAddress: bindOperation(releaseAddressOperation()),
    /** Replaces an existing route within a route table in a VPC. Success means AWS accepted the request. */
    replaceRoute: bindOperation(replaceRouteOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeInternetGatewaysPages: bindOperationPages(
      describeInternetGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNatGatewaysPages: bindOperationPages(
      describeNatGatewaysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkAclsPages: bindOperationPages(
      describeNetworkAclsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkInterfacesPages: bindOperationPages(
      describeNetworkInterfacesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRouteTablesPages: bindOperationPages(
      describeRouteTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecurityGroupsPages: bindOperationPages(
      describeSecurityGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSubnetsPages: bindOperationPages(
      describeSubnetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcEndpointsPages: bindOperationPages(
      describeVpcEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcsPages: bindOperationPages(describeVpcsOperationDefinition),
  };
});
