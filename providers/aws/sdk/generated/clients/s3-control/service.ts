import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";

const s3ControlServiceMetadata: AwsServiceDefinition = {
  service: "com.amazonaws.s3control#AWSS3ControlServiceV20180820",
  version: "2018-08-20",
  protocol: "restXml",
  restXml: {},
  signingName: "s3",
  xmlNamespace: "http://awss3control.amazonaws.com/doc/2018-08-20/",
};

const s3ControlServiceWithRoutes = (
  routes: NonNullable<AwsServiceDefinition["routes"]>,
): AwsServiceDefinition => ({
  ...s3ControlServiceMetadata,
  routes,
});

const s3ControlServiceRoutes1 = {
  _tag: "Account",
  member: "AccountId",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://{member}.s3-control.{region}.amazonaws.com",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-cn"],
        url: "https://{member}.s3-control.{region}.amazonaws.com.cn",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso"],
        url: "https://{member}.s3-control.{region}.c2s.ic.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-b"],
        url: "https://{member}.s3-control.{region}.sc2s.sgov.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-f"],
        url: "https://{member}.s3-control.{region}.csp.hci.ic.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-eusc"],
        url: "https://{member}.s3-control.{region}.amazonaws.eu",
        disableDoubleEncoding: true,
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://{member}.s3-control-fips.{region}.amazonaws.com",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso"],
        url: "https://{member}.s3-control-fips.{region}.c2s.ic.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-b"],
        url: "https://{member}.s3-control-fips.{region}.sc2s.sgov.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-f"],
        url: "https://{member}.s3-control-fips.{region}.csp.hci.ic.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-eusc"],
        url: "https://{member}.s3-control-fips.{region}.amazonaws.eu",
        disableDoubleEncoding: true,
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://{member}.s3-control.dualstack.{region}.amazonaws.com",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-cn"],
        url: "https://{member}.s3-control.dualstack.{region}.amazonaws.com.cn",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso"],
        url: "https://{member}.s3-control.dualstack.{region}.c2s.ic.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-b"],
        url: "https://{member}.s3-control.dualstack.{region}.sc2s.sgov.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-f"],
        url: "https://{member}.s3-control.dualstack.{region}.csp.hci.ic.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-eusc"],
        url: "https://{member}.s3-control.dualstack.{region}.amazonaws.eu",
        disableDoubleEncoding: true,
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://{member}.s3-control-fips.dualstack.{region}.amazonaws.com",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso"],
        url: "https://{member}.s3-control-fips.dualstack.{region}.c2s.ic.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-b"],
        url: "https://{member}.s3-control-fips.dualstack.{region}.sc2s.sgov.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-f"],
        url: "https://{member}.s3-control-fips.dualstack.{region}.csp.hci.ic.gov",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-eusc"],
        url: "https://{member}.s3-control-fips.dualstack.{region}.amazonaws.eu",
        disableDoubleEncoding: true,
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
        disableDoubleEncoding: true,
        accountPrefix: true,
      },
    ],
    customFips: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
        disableDoubleEncoding: true,
        accountPrefix: true,
      },
    ],
  },
} satisfies AwsServiceDefinition["routes"];

export const s3ControlServiceRoute1: AwsServiceDefinition =
  /* @__PURE__ */ s3ControlServiceWithRoutes(s3ControlServiceRoutes1);

const s3ControlServiceRoutes2 = {
  standard: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-control.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3-control.{region}.amazonaws.com.cn",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-control.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-control.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-control.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-control.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
    },
  ],
  fips: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-control-fips.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-control-fips.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-control-fips.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-control-fips.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-control-fips.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
    },
  ],
  dualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-control.dualstack.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3-control.dualstack.{region}.amazonaws.com.cn",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-control.dualstack.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-control.dualstack.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-control.dualstack.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-control.dualstack.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
    },
  ],
  fipsDualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-control-fips.dualstack.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-control-fips.dualstack.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-control-fips.dualstack.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-control-fips.dualstack.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-control-fips.dualstack.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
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
      disableDoubleEncoding: true,
    },
  ],
  customFips: [
    {
      locations: [
        "aws",
        "aws-us-gov",
        "aws-iso",
        "aws-iso-b",
        "aws-iso-f",
        "aws-eusc",
      ],
      url: "{url}",
      disableDoubleEncoding: true,
    },
  ],
} satisfies AwsServiceDefinition["routes"];

export const s3ControlServiceRoute2: AwsServiceDefinition =
  /* @__PURE__ */ s3ControlServiceWithRoutes(s3ControlServiceRoutes2);

const s3ControlServiceRoutes3 = {
  _tag: "Account",
  member: "AccountId",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3express-control.{region}.amazonaws.com",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-cn"],
        url: "https://s3express-control.{region}.amazonaws.com.cn",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso"],
        url: "https://s3express-control.{region}.c2s.ic.gov",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3express-control.{region}.sc2s.sgov.gov",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3express-control.{region}.csp.hci.ic.gov",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3express-control.{region}.amazonaws.eu",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://s3express-control-fips.{region}.amazonaws.com",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso"],
        url: "https://s3express-control-fips.{region}.c2s.ic.gov",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-b"],
        url: "https://s3express-control-fips.{region}.sc2s.sgov.gov",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-iso-f"],
        url: "https://s3express-control-fips.{region}.csp.hci.ic.gov",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
      {
        locations: ["aws-eusc"],
        url: "https://s3express-control-fips.{region}.amazonaws.eu",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
    ],
    customFips: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
        signingName: "s3express",
        disableDoubleEncoding: true,
      },
    ],
  },
} satisfies AwsServiceDefinition["routes"];

export const s3ControlServiceRoute3: AwsServiceDefinition =
  /* @__PURE__ */ s3ControlServiceWithRoutes(s3ControlServiceRoutes3);

export const s3ControlService: AwsServiceDefinition =
  /* @__PURE__ */ s3ControlServiceWithRoutes([
    {
      operations: [
        "AssociateAccessGrantsIdentityCenter",
        "CreateAccessGrant",
        "CreateAccessGrantsInstance",
        "CreateAccessGrantsLocation",
        "CreateAccessPoint",
        "CreateAccessPointForObjectLambda",
        "CreateJob",
        "CreateMultiRegionAccessPoint",
        "CreateStorageLensGroup",
        "DeleteAccessGrant",
        "DeleteAccessGrantsInstance",
        "DeleteAccessGrantsInstanceResourcePolicy",
        "DeleteAccessGrantsLocation",
        "DeleteAccessPoint",
        "DeleteAccessPointForObjectLambda",
        "DeleteAccessPointPolicy",
        "DeleteAccessPointPolicyForObjectLambda",
        "DeleteBucket",
        "DeleteBucketLifecycleConfiguration",
        "DeleteBucketPolicy",
        "DeleteBucketReplication",
        "DeleteBucketTagging",
        "DeleteJobTagging",
        "DeleteMultiRegionAccessPoint",
        "DeletePublicAccessBlock",
        "DeleteStorageLensConfiguration",
        "DeleteStorageLensConfigurationTagging",
        "DeleteStorageLensGroup",
        "DescribeJob",
        "DescribeMultiRegionAccessPointOperation",
        "DissociateAccessGrantsIdentityCenter",
        "GetAccessGrant",
        "GetAccessGrantsInstance",
        "GetAccessGrantsInstanceForPrefix",
        "GetAccessGrantsInstanceResourcePolicy",
        "GetAccessGrantsLocation",
        "GetAccessPoint",
        "GetAccessPointConfigurationForObjectLambda",
        "GetAccessPointForObjectLambda",
        "GetAccessPointPolicy",
        "GetAccessPointPolicyForObjectLambda",
        "GetAccessPointPolicyStatus",
        "GetAccessPointPolicyStatusForObjectLambda",
        "GetBucket",
        "GetBucketLifecycleConfiguration",
        "GetBucketPolicy",
        "GetBucketReplication",
        "GetBucketTagging",
        "GetBucketVersioning",
        "GetDataAccess",
        "GetJobTagging",
        "GetMultiRegionAccessPoint",
        "GetMultiRegionAccessPointPolicy",
        "GetMultiRegionAccessPointPolicyStatus",
        "GetMultiRegionAccessPointRoutes",
        "GetPublicAccessBlock",
        "GetStorageLensConfiguration",
        "GetStorageLensConfigurationTagging",
        "GetStorageLensGroup",
        "ListAccessGrants",
        "ListAccessGrantsInstances",
        "ListAccessGrantsLocations",
        "ListAccessPoints",
        "ListAccessPointsForObjectLambda",
        "ListCallerAccessGrants",
        "ListJobs",
        "ListMultiRegionAccessPoints",
        "ListRegionalBuckets",
        "ListStorageLensConfigurations",
        "ListStorageLensGroups",
        "ListTagsForResource",
        "PutAccessGrantsInstanceResourcePolicy",
        "PutAccessPointConfigurationForObjectLambda",
        "PutAccessPointPolicy",
        "PutAccessPointPolicyForObjectLambda",
        "PutBucketLifecycleConfiguration",
        "PutBucketPolicy",
        "PutBucketReplication",
        "PutBucketTagging",
        "PutBucketVersioning",
        "PutJobTagging",
        "PutMultiRegionAccessPointPolicy",
        "PutPublicAccessBlock",
        "PutStorageLensConfiguration",
        "PutStorageLensConfigurationTagging",
        "SubmitMultiRegionAccessPointRoutes",
        "TagResource",
        "UntagResource",
        "UpdateAccessGrantsLocation",
        "UpdateJobPriority",
        "UpdateJobStatus",
        "UpdateStorageLensGroup",
      ],
      routes: s3ControlServiceRoutes1,
    },
    {
      operations: ["CreateBucket"],
      routes: s3ControlServiceRoutes2,
    },
    {
      operations: [
        "DeleteAccessPointScope",
        "GetAccessPointScope",
        "ListAccessPointsForDirectoryBuckets",
        "PutAccessPointScope",
      ],
      routes: s3ControlServiceRoutes3,
    },
  ]);
