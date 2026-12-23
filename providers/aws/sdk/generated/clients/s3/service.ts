import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";

const s3ServiceMetadata: AwsServiceDefinition = {
  service: "com.amazonaws.s3#AmazonS3",
  version: "2006-03-01",
  protocol: "restXml",
  restXml: {
    noErrorWrapping: true,
  },
  signingName: "s3",
  xmlNamespace: "http://s3.amazonaws.com/doc/2006-03-01/",
};

const s3ServiceWithRoutes = (
  routes: NonNullable<AwsServiceDefinition["routes"]>,
): AwsServiceDefinition => ({
  ...s3ServiceMetadata,
  routes,
});

const s3ServiceGeneral1 = {
  standard: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-global"],
      url: "https://s3.amazonaws.com",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3.{region}.amazonaws.com.cn",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
    },
  ],
  fips: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-fips.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-global"],
      url: "https://s3-fips.us-east-1.amazonaws.com",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-fips.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-fips.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-fips.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-fips.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
    },
  ],
  dualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3.dualstack.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-global"],
      url: "https://s3.dualstack.us-east-1.amazonaws.com",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3.dualstack.{region}.amazonaws.com.cn",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3.dualstack.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3.dualstack.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3.dualstack.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3.dualstack.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
    },
  ],
  fipsDualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-fips.dualstack.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-global"],
      url: "https://s3-fips.dualstack.us-east-1.amazonaws.com",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-fips.dualstack.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-fips.dualstack.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-fips.dualstack.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-fips.dualstack.{region}.amazonaws.eu",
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
    {
      locations: ["aws-global"],
      url: "{url}",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
  ],
} as const;

const s3ServiceDirectory2 = {
  standard: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://{member}.s3express-{zone}.{region}.amazonaws.com",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://{member}.s3express-{zone}.{region}.amazonaws.com.cn",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://{member}.s3express-{zone}.{region}.c2s.ic.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://{member}.s3express-{zone}.{region}.sc2s.sgov.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://{member}.s3express-{zone}.{region}.csp.hci.ic.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://{member}.s3express-{zone}.{region}.amazonaws.eu",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  fips: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://{member}.s3express-fips-{zone}.{region}.amazonaws.com",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://{member}.s3express-fips-{zone}.{region}.c2s.ic.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://{member}.s3express-fips-{zone}.{region}.sc2s.sgov.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://{member}.s3express-fips-{zone}.{region}.csp.hci.ic.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://{member}.s3express-fips-{zone}.{region}.amazonaws.eu",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  dualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.amazonaws.com",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.amazonaws.com.cn",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.c2s.ic.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.sc2s.sgov.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.csp.hci.ic.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.amazonaws.eu",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  fipsDualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.amazonaws.com",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.c2s.ic.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.sc2s.sgov.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.csp.hci.ic.gov",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.amazonaws.eu",
      authScheme: "sigv4-s3express",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  custom: [],
} as const;

const s3ServiceArns3 = [
  {
    service: "s3",
    resource: ["accesspoint", "{accessPoint}"],
    regional: {
      standard: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.amazonaws.com",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-cn"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.amazonaws.com.cn",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.c2s.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.sc2s.sgov.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.csp.hci.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-eusc"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.amazonaws.eu",
          disableDoubleEncoding: true,
        },
      ],
      fips: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.{region}.amazonaws.com",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.{region}.c2s.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.{region}.sc2s.sgov.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.{region}.csp.hci.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-eusc"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.{region}.amazonaws.eu",
          disableDoubleEncoding: true,
        },
      ],
      dualStack: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.amazonaws.com",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-cn"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.amazonaws.com.cn",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.c2s.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.sc2s.sgov.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.csp.hci.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-eusc"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.amazonaws.eu",
          disableDoubleEncoding: true,
        },
      ],
      fipsDualStack: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.dualstack.{region}.amazonaws.com",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.dualstack.{region}.c2s.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.dualstack.{region}.sc2s.sgov.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.dualstack.{region}.csp.hci.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-eusc"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.dualstack.{region}.amazonaws.eu",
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
          hostPrefix: "{accessPoint}-{account}.",
        },
      ],
    },
    crossRegion: {
      standard: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.amazonaws.com",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-cn"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.amazonaws.com.cn",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.c2s.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.sc2s.sgov.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.{region}.csp.hci.ic.gov",
          disableDoubleEncoding: true,
        },
      ],
      fips: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.{region}.amazonaws.com",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.{region}.c2s.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.{region}.sc2s.sgov.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.{region}.csp.hci.ic.gov",
          disableDoubleEncoding: true,
        },
      ],
      dualStack: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.amazonaws.com",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-cn"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.amazonaws.com.cn",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.c2s.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.sc2s.sgov.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.s3-accesspoint.dualstack.{region}.csp.hci.ic.gov",
          disableDoubleEncoding: true,
        },
      ],
      fipsDualStack: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.dualstack.{region}.amazonaws.com",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.dualstack.{region}.c2s.ic.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.dualstack.{region}.sc2s.sgov.gov",
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.s3-accesspoint-fips.dualstack.{region}.csp.hci.ic.gov",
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
          ],
          url: "{url}",
          disableDoubleEncoding: true,
          hostPrefix: "{accessPoint}-{account}.",
        },
      ],
    },
    crossRegionDisabled: {
      standard: [],
      fips: [],
      dualStack: [],
      fipsDualStack: [],
      custom: [],
    },
  },
  {
    service: "s3-outposts",
    resource: ["outpost", "{outpost}", "accesspoint", "{accessPoint}"],
    regional: {
      standard: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.com",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-cn"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.com.cn",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.c2s.ic.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.sc2s.sgov.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.csp.hci.ic.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-eusc"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.eu",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
      ],
      fips: [],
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
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
          hostPrefix: "{accessPoint}-{account}.{outpost}.",
        },
      ],
    },
    crossRegion: {
      standard: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.com",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-cn"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.com.cn",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.c2s.ic.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.sc2s.sgov.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.csp.hci.ic.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
      ],
      fips: [],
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
          ],
          url: "{url}",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
          hostPrefix: "{accessPoint}-{account}.{outpost}.",
        },
      ],
    },
    crossRegionDisabled: {
      standard: [],
      fips: [],
      dualStack: [],
      fipsDualStack: [],
      custom: [],
    },
  },
] as const;

const s3ServiceDirectory4 = {
  standard: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://{member}.s3express-{zone}.{region}.amazonaws.com",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://{member}.s3express-{zone}.{region}.amazonaws.com.cn",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://{member}.s3express-{zone}.{region}.c2s.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://{member}.s3express-{zone}.{region}.sc2s.sgov.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://{member}.s3express-{zone}.{region}.csp.hci.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://{member}.s3express-{zone}.{region}.amazonaws.eu",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  fips: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://{member}.s3express-fips-{zone}.{region}.amazonaws.com",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://{member}.s3express-fips-{zone}.{region}.c2s.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://{member}.s3express-fips-{zone}.{region}.sc2s.sgov.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://{member}.s3express-fips-{zone}.{region}.csp.hci.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://{member}.s3express-fips-{zone}.{region}.amazonaws.eu",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  dualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.amazonaws.com",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.amazonaws.com.cn",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.c2s.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.sc2s.sgov.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.csp.hci.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://{member}.s3express-{zone}.dualstack.{region}.amazonaws.eu",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  fipsDualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.amazonaws.com",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.c2s.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.sc2s.sgov.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.csp.hci.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://{member}.s3express-fips-{zone}.dualstack.{region}.amazonaws.eu",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  custom: [],
} as const;

const s3ServiceDirectory5 = {
  standard: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3express-control.{region}.amazonaws.com/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3express-control.{region}.amazonaws.com.cn/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3express-control.{region}.c2s.ic.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3express-control.{region}.sc2s.sgov.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3express-control.{region}.csp.hci.ic.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3express-control.{region}.amazonaws.eu/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  fips: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3express-control-fips.{region}.amazonaws.com/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3express-control-fips.{region}.c2s.ic.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3express-control-fips.{region}.sc2s.sgov.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3express-control-fips.{region}.csp.hci.ic.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3express-control-fips.{region}.amazonaws.eu/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  dualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3express-control.dualstack.{region}.amazonaws.com/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3express-control.dualstack.{region}.amazonaws.com.cn/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3express-control.dualstack.{region}.c2s.ic.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3express-control.dualstack.{region}.sc2s.sgov.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3express-control.dualstack.{region}.csp.hci.ic.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3express-control.dualstack.{region}.amazonaws.eu/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  fipsDualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3express-control-fips.dualstack.{region}.amazonaws.com/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3express-control-fips.dualstack.{region}.c2s.ic.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3express-control-fips.dualstack.{region}.sc2s.sgov.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3express-control-fips.dualstack.{region}.csp.hci.ic.gov/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3express-control-fips.dualstack.{region}.amazonaws.eu/{member}",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  custom: [],
} as const;

const s3ServiceArns6 = [
  {
    service: "s3",
    resource: ["accesspoint", "{accessPoint}"],
    regional: {
      standard: [],
      fips: [],
      dualStack: [],
      fipsDualStack: [],
      custom: [],
    },
    crossRegion: {
      standard: [],
      fips: [],
      dualStack: [],
      fipsDualStack: [],
      custom: [],
    },
    crossRegionDisabled: {
      standard: [],
      fips: [],
      dualStack: [],
      fipsDualStack: [],
      custom: [],
    },
  },
  {
    service: "s3-outposts",
    resource: ["outpost", "{outpost}", "accesspoint", "{accessPoint}"],
    regional: {
      standard: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.com",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-cn"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.com.cn",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.c2s.ic.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.sc2s.sgov.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.csp.hci.ic.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-eusc"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.eu",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
      ],
      fips: [],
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
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
          hostPrefix: "{accessPoint}-{account}.{outpost}.",
        },
      ],
    },
    crossRegion: {
      standard: [
        {
          locations: ["aws", "aws-us-gov"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.com",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-cn"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.amazonaws.com.cn",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.c2s.ic.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-b"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.sc2s.sgov.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
        {
          locations: ["aws-iso-f"],
          url: "https://{accessPoint}-{account}.{outpost}.s3-outposts.{region}.csp.hci.ic.gov",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
        },
      ],
      fips: [],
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
          ],
          url: "{url}",
          authScheme: "sigv4a",
          signingName: "s3-outposts",
          signingRegionSet: ["*"],
          disableDoubleEncoding: true,
          hostPrefix: "{accessPoint}-{account}.{outpost}.",
        },
      ],
    },
    crossRegionDisabled: {
      standard: [],
      fips: [],
      dualStack: [],
      fipsDualStack: [],
      custom: [],
    },
  },
] as const;

const s3ServiceRoutes1 = {
  _tag: "Bucket",
  member: "Bucket",
  general: s3ServiceGeneral1,
  directory: s3ServiceDirectory2,
  arns: s3ServiceArns3,
} satisfies AwsServiceDefinition["routes"];

export const s3ServiceRoute1: AwsServiceDefinition =
  /* @__PURE__ */ s3ServiceWithRoutes(s3ServiceRoutes1);

const s3ServiceRoutes2 = {
  _tag: "Bucket",
  member: "Bucket",
  general: s3ServiceGeneral1,
  directory: s3ServiceDirectory4,
  arns: s3ServiceArns3,
} satisfies AwsServiceDefinition["routes"];

export const s3ServiceRoute2: AwsServiceDefinition =
  /* @__PURE__ */ s3ServiceWithRoutes(s3ServiceRoutes2);

const s3ServiceRoutes3 = {
  _tag: "Bucket",
  member: "Bucket",
  general: s3ServiceGeneral1,
  directory: s3ServiceDirectory5,
  arns: s3ServiceArns6,
} satisfies AwsServiceDefinition["routes"];

export const s3ServiceRoute3: AwsServiceDefinition =
  /* @__PURE__ */ s3ServiceWithRoutes(s3ServiceRoutes3);

const s3ServiceRoutes4 = {
  _tag: "Bucket",
  member: "Bucket",
  general: s3ServiceGeneral1,
  directory: s3ServiceDirectory5,
  arns: s3ServiceArns3,
} satisfies AwsServiceDefinition["routes"];

export const s3ServiceRoute4: AwsServiceDefinition =
  /* @__PURE__ */ s3ServiceWithRoutes(s3ServiceRoutes4);

const s3ServiceRoutes5 = {
  standard: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-global"],
      url: "https://s3.amazonaws.com",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3.{region}.amazonaws.com.cn",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
    },
  ],
  fips: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-fips.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-global"],
      url: "https://s3-fips.us-east-1.amazonaws.com",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-fips.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-fips.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-fips.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-fips.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
    },
  ],
  dualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3.dualstack.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-global"],
      url: "https://s3.dualstack.us-east-1.amazonaws.com",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3.dualstack.{region}.amazonaws.com.cn",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3.dualstack.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3.dualstack.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3.dualstack.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3.dualstack.{region}.amazonaws.eu",
      disableDoubleEncoding: true,
    },
  ],
  fipsDualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-fips.dualstack.{region}.amazonaws.com",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-global"],
      url: "https://s3-fips.dualstack.us-east-1.amazonaws.com",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-fips.dualstack.{region}.c2s.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-fips.dualstack.{region}.sc2s.sgov.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-fips.dualstack.{region}.csp.hci.ic.gov",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-fips.dualstack.{region}.amazonaws.eu",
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
    {
      locations: ["aws-global"],
      url: "{url}",
      signingRegion: "us-east-1",
      disableDoubleEncoding: true,
    },
  ],
} satisfies AwsServiceDefinition["routes"];

export const s3ServiceRoute5: AwsServiceDefinition =
  /* @__PURE__ */ s3ServiceWithRoutes(s3ServiceRoutes5);

const s3ServiceRoutes6 = {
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
  dualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3express-control.dualstack.{region}.amazonaws.com",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3express-control.dualstack.{region}.amazonaws.com.cn",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3express-control.dualstack.{region}.c2s.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3express-control.dualstack.{region}.sc2s.sgov.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3express-control.dualstack.{region}.csp.hci.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3express-control.dualstack.{region}.amazonaws.eu",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
  fipsDualStack: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3express-control-fips.dualstack.{region}.amazonaws.com",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3express-control-fips.dualstack.{region}.c2s.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3express-control-fips.dualstack.{region}.sc2s.sgov.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3express-control-fips.dualstack.{region}.csp.hci.ic.gov",
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3express-control-fips.dualstack.{region}.amazonaws.eu",
      signingName: "s3express",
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
      signingName: "s3express",
      disableDoubleEncoding: true,
    },
  ],
} satisfies AwsServiceDefinition["routes"];

export const s3ServiceRoute6: AwsServiceDefinition =
  /* @__PURE__ */ s3ServiceWithRoutes(s3ServiceRoutes6);

const s3ServiceRoutes7 = {
  standard: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-object-lambda.{region}.amazonaws.com",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-cn"],
      url: "https://s3-object-lambda.{region}.amazonaws.com.cn",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-object-lambda.{region}.c2s.ic.gov",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-object-lambda.{region}.sc2s.sgov.gov",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-object-lambda.{region}.csp.hci.ic.gov",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-object-lambda.{region}.amazonaws.eu",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
  ],
  fips: [
    {
      locations: ["aws", "aws-us-gov"],
      url: "https://s3-object-lambda-fips.{region}.amazonaws.com",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso"],
      url: "https://s3-object-lambda-fips.{region}.c2s.ic.gov",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-b"],
      url: "https://s3-object-lambda-fips.{region}.sc2s.sgov.gov",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-iso-f"],
      url: "https://s3-object-lambda-fips.{region}.csp.hci.ic.gov",
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
    {
      locations: ["aws-eusc"],
      url: "https://s3-object-lambda-fips.{region}.amazonaws.eu",
      signingName: "s3-object-lambda",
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
      signingName: "s3-object-lambda",
      disableDoubleEncoding: true,
    },
  ],
} satisfies AwsServiceDefinition["routes"];

export const s3ServiceRoute7: AwsServiceDefinition =
  /* @__PURE__ */ s3ServiceWithRoutes(s3ServiceRoutes7);

export const s3Service: AwsServiceDefinition =
  /* @__PURE__ */ s3ServiceWithRoutes([
    {
      operations: [
        "AbortMultipartUpload",
        "CompleteMultipartUpload",
        "CreateMultipartUpload",
        "DeleteObject",
        "DeleteObjectAnnotation",
        "DeleteObjects",
        "DeleteObjectTagging",
        "GetBucketAbac",
        "GetObject",
        "GetObjectAcl",
        "GetObjectAnnotation",
        "GetObjectAttributes",
        "GetObjectLegalHold",
        "GetObjectLockConfiguration",
        "GetObjectRetention",
        "GetObjectTagging",
        "GetObjectTorrent",
        "GetPart",
        "HeadBucket",
        "HeadObject",
        "ListMultipartUploads",
        "ListObjectAnnotations",
        "ListObjects",
        "ListObjectsV2",
        "ListObjectVersions",
        "ListParts",
        "PutBucketAbac",
        "PutObject",
        "PutObjectAcl",
        "PutObjectAnnotation",
        "PutObjectLegalHold",
        "PutObjectLockConfiguration",
        "PutObjectRetention",
        "PutObjectTagging",
        "RenameObject",
        "RestoreObject",
        "SelectObjectContent",
        "UpdateObjectEncryption",
        "UploadPart",
      ],
      routes: s3ServiceRoutes1,
    },
    {
      operations: ["CopyObject", "CreateSession", "UploadPartCopy"],
      routes: s3ServiceRoutes2,
    },
    {
      operations: ["CreateBucket"],
      routes: s3ServiceRoutes3,
    },
    {
      operations: [
        "CreateBucketMetadataConfiguration",
        "CreateBucketMetadataTableConfiguration",
        "DeleteBucket",
        "DeleteBucketAnalyticsConfiguration",
        "DeleteBucketCors",
        "DeleteBucketEncryption",
        "DeleteBucketIntelligentTieringConfiguration",
        "DeleteBucketInventoryConfiguration",
        "DeleteBucketLifecycle",
        "DeleteBucketMetadataConfiguration",
        "DeleteBucketMetadataTableConfiguration",
        "DeleteBucketMetricsConfiguration",
        "DeleteBucketOwnershipControls",
        "DeleteBucketPolicy",
        "DeleteBucketReplication",
        "DeleteBucketTagging",
        "DeleteBucketWebsite",
        "DeletePublicAccessBlock",
        "GetBucketAccelerateConfiguration",
        "GetBucketAcl",
        "GetBucketAnalyticsConfiguration",
        "GetBucketCors",
        "GetBucketDefaultStorageClass",
        "GetBucketEncryption",
        "GetBucketIntelligentTieringConfiguration",
        "GetBucketInventoryConfiguration",
        "GetBucketLifecycleConfiguration",
        "GetBucketLocation",
        "GetBucketLogging",
        "GetBucketMetadataConfiguration",
        "GetBucketMetadataTableConfiguration",
        "GetBucketMetricsConfiguration",
        "GetBucketNotificationConfiguration",
        "GetBucketOwnershipControls",
        "GetBucketPolicy",
        "GetBucketPolicyStatus",
        "GetBucketReplication",
        "GetBucketRequestPayment",
        "GetBucketTagging",
        "GetBucketVersioning",
        "GetBucketWebsite",
        "GetPublicAccessBlock",
        "ListBucketAnalyticsConfigurations",
        "ListBucketIntelligentTieringConfigurations",
        "ListBucketInventoryConfigurations",
        "ListBucketMetricsConfigurations",
        "PutBucketAccelerateConfiguration",
        "PutBucketAcl",
        "PutBucketAnalyticsConfiguration",
        "PutBucketCors",
        "PutBucketDefaultStorageClass",
        "PutBucketEncryption",
        "PutBucketIntelligentTieringConfiguration",
        "PutBucketInventoryConfiguration",
        "PutBucketLifecycleConfiguration",
        "PutBucketLogging",
        "PutBucketMetricsConfiguration",
        "PutBucketNotificationConfiguration",
        "PutBucketOwnershipControls",
        "PutBucketPolicy",
        "PutBucketReplication",
        "PutBucketRequestPayment",
        "PutBucketTagging",
        "PutBucketVersioning",
        "PutBucketWebsite",
        "PutPublicAccessBlock",
        "UpdateBucketMetadataAnnotationTableConfiguration",
        "UpdateBucketMetadataInventoryTableConfiguration",
        "UpdateBucketMetadataJournalTableConfiguration",
      ],
      routes: s3ServiceRoutes4,
    },
    {
      operations: ["ListBuckets"],
      routes: s3ServiceRoutes5,
    },
    {
      operations: ["ListDirectoryBuckets"],
      routes: s3ServiceRoutes6,
    },
    {
      operations: ["WriteGetObjectResponse"],
      routes: s3ServiceRoutes7,
    },
  ]);
