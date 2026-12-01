import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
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

/** The makeEC2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEC2Client = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ec2Service);
  const bindOperationPages = aws.bindOperationPages(ec2Service);
  const queryOperation = aws.queryCodec.operation(
    ec2Service.version,
    "ec2Query",
  );
  const associateSubnetCidrBlockOperation = queryOperation({
    name: "AssociateSubnetCidrBlock",
    input: Schemas.AssociateSubnetCidrBlockRequest,
    output: Schemas.AssociateSubnetCidrBlockResult,
    errors: [],
  } as const);
  const createSubnetOperation = queryOperation({
    name: "CreateSubnet",
    input: Schemas.CreateSubnetRequest,
    output: Schemas.CreateSubnetResult,
    errors: [],
  } as const);
  const createTagsOperation = queryOperation({
    name: "CreateTags",
    input: Schemas.CreateTagsRequest,
    output: Fx.Schema.Void,
    errors: [],
  } as const);
  const createVpcOperation = queryOperation({
    name: "CreateVpc",
    input: Schemas.CreateVpcRequest,
    output: Schemas.CreateVpcResult,
    errors: [],
  } as const);
  const deleteSubnetOperation = queryOperation({
    name: "DeleteSubnet",
    input: Schemas.DeleteSubnetRequest,
    output: Fx.Schema.Void,
    errors: [],
  } as const);
  const deleteTagsOperation = queryOperation({
    name: "DeleteTags",
    input: Schemas.DeleteTagsRequest,
    output: Fx.Schema.Void,
    errors: [],
  } as const);
  const deleteVpcOperation = queryOperation({
    name: "DeleteVpc",
    input: Schemas.DeleteVpcRequest,
    output: Fx.Schema.Void,
    errors: [],
  } as const);
  const describeNetworkAclsOperation = queryOperation({
    name: "DescribeNetworkAcls",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeNetworkAclsRequest,
    output: Schemas.DescribeNetworkAclsResult,
    errors: [],
  } as const);
  const describeSecurityGroupsOperation = queryOperation({
    name: "DescribeSecurityGroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSecurityGroupsRequest,
    output: Schemas.DescribeSecurityGroupsResult,
    errors: [],
  } as const);
  const describeSubnetsOperation = queryOperation({
    name: "DescribeSubnets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeSubnetsRequest,
    output: Schemas.DescribeSubnetsResult,
    errors: [],
  } as const);
  const describeVpcAttributeOperation = queryOperation({
    name: "DescribeVpcAttribute",
    input: Schemas.DescribeVpcAttributeRequest,
    output: Schemas.DescribeVpcAttributeResult,
    errors: [],
  } as const);
  const describeVpcsOperation = queryOperation({
    name: "DescribeVpcs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.DescribeVpcsRequest,
    output: Schemas.DescribeVpcsResult,
    errors: [],
  } as const);
  const disassociateSubnetCidrBlockOperation = queryOperation({
    name: "DisassociateSubnetCidrBlock",
    input: Schemas.DisassociateSubnetCidrBlockRequest,
    output: Schemas.DisassociateSubnetCidrBlockResult,
    errors: [],
  } as const);
  const modifySubnetAttributeOperation = queryOperation({
    name: "ModifySubnetAttribute",
    input: Schemas.ModifySubnetAttributeRequest,
    output: Fx.Schema.Void,
    errors: [],
  } as const);
  const modifyVpcAttributeOperation = queryOperation({
    name: "ModifyVpcAttribute",
    input: Schemas.ModifyVpcAttributeRequest,
    output: Fx.Schema.Void,
    errors: [],
  } as const);
  const modifyVpcTenancyOperation = queryOperation({
    name: "ModifyVpcTenancy",
    input: Schemas.ModifyVpcTenancyRequest,
    output: Schemas.ModifyVpcTenancyResult,
    errors: [],
  } as const);
  return {
    /** Associates a CIDR block with your subnet. You can only associate a single IPv6 CIDR block with your subnet. */
    associateSubnetCidrBlock: bindOperation(associateSubnetCidrBlockOperation),
    /** Creates a subnet in the specified VPC. For an IPv4 only subnet, specify an IPv4 CIDR block. If the VPC has an IPv6 CIDR block, you can create an IPv6 only subnet or a dual stack subnet instead. For an IPv6 only subnet, specify an IPv6 CIDR block. For a dual stack subnet, specify both an IPv4 CIDR block and an IPv6 CIDR block. */
    createSubnet: bindOperation(createSubnetOperation),
    /** Adds or overwrites only the specified tags for the specified Amazon EC2 resource or resources. When you specify an existing tag key, the value is overwritten with the new value. Each resource can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique per resource. Success means AWS accepted the request. */
    createTags: bindOperation(createTagsOperation),
    /** Creates a VPC with the specified CIDR blocks. */
    createVpc: bindOperation(createVpcOperation),
    /** Deletes the specified subnet. You must terminate all running instances in the subnet before you can delete the subnet. Success means AWS accepted the request. */
    deleteSubnet: bindOperation(deleteSubnetOperation),
    /** Deletes the specified set of tags from the specified set of resources. Success means AWS accepted the request. */
    deleteTags: bindOperation(deleteTagsOperation),
    /** Deletes the specified VPC. You must detach or delete all gateways and resources that are associated with the VPC before you can delete it. For example, you must terminate all instances running in the VPC, delete all security groups associated with the VPC (except the default one), delete all route tables associated with the VPC (except the default one), and so on. When you delete the VPC, it deletes the default security group, network ACL, and route table for the VPC. Success means AWS accepted the request. */
    deleteVpc: bindOperation(deleteVpcOperation),
    /** Describes your network ACLs. The default is to describe all your network ACLs. Alternatively, you can specify specific network ACL IDs or filter the results to include only the network ACLs that match specific criteria. This call returns one page. Use describeNetworkAclsPages to read subsequent pages. */
    describeNetworkAcls: bindOperation(describeNetworkAclsOperation),
    /** Describes the specified security groups or all of your security groups. This call returns one page. Use describeSecurityGroupsPages to read subsequent pages. */
    describeSecurityGroups: bindOperation(describeSecurityGroupsOperation),
    /** Describes your subnets. The default is to describe all your subnets. Alternatively, you can specify specific subnet IDs or filter the results to include only the subnets that match specific criteria. This call returns one page. Use describeSubnetsPages to read subsequent pages. */
    describeSubnets: bindOperation(describeSubnetsOperation),
    /** Describes the specified attribute of the specified VPC. You can specify only one attribute at a time. */
    describeVpcAttribute: bindOperation(describeVpcAttributeOperation),
    /** Describes your VPCs. The default is to describe all your VPCs. Alternatively, you can specify specific VPC IDs or filter the results to include only the VPCs that match specific criteria. This call returns one page. Use describeVpcsPages to read subsequent pages. */
    describeVpcs: bindOperation(describeVpcsOperation),
    /** Disassociates a CIDR block from a subnet. Currently, you can disassociate an IPv6 CIDR block only. You must detach or delete all gateways and resources that are associated with the CIDR block before you can disassociate it. */
    disassociateSubnetCidrBlock: bindOperation(
      disassociateSubnetCidrBlockOperation,
    ),
    /** Modifies a subnet attribute. You can only modify one attribute at a time. Success means AWS accepted the request. */
    modifySubnetAttribute: bindOperation(modifySubnetAttributeOperation),
    /** Modifies the specified attribute of the specified VPC. Success means AWS accepted the request. */
    modifyVpcAttribute: bindOperation(modifyVpcAttributeOperation),
    /** Modifies the instance tenancy attribute of the specified VPC. You can change the instance tenancy attribute of a VPC to default only. You cannot change the instance tenancy attribute to dedicated. */
    modifyVpcTenancy: bindOperation(modifyVpcTenancyOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeNetworkAclsPages: bindOperationPages(describeNetworkAclsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSecurityGroupsPages: bindOperationPages(
      describeSecurityGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSubnetsPages: bindOperationPages(describeSubnetsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeVpcsPages: bindOperationPages(describeVpcsOperation),
  };
});
