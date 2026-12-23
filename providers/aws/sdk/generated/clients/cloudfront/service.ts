import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";

export const cloudFrontService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudfront#Cloudfront2020_05_31",
  version: "2020-05-31",
  protocol: "restXml",
  restXml: {},
  signingName: "cloudfront",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://cloudfront.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://cloudfront.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cloudfront.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudfront.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://cloudfront.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://cloudfront.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudfront.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudfront.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://cloudfront.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudfront.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://cloudfront.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudfront.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://cloudfront-fips.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://cloudfront-fips.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cloudfront-fips.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudfront-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://cloudfront-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://cloudfront-fips.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudfront-fips.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudfront-fips.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://cloudfront-fips.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudfront-fips.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://cloudfront-fips.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudfront-fips.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://cloudfront.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://cloudfront.global.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://cloudfront.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cloudfront.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudfront.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://cloudfront.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://cloudfront.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudfront.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudfront.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://cloudfront.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudfront.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://cloudfront.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudfront.global.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://cloudfront-fips.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://cloudfront-fips.global.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://cloudfront-fips.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cloudfront-fips.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudfront-fips.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://cloudfront-fips.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://cloudfront-fips.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudfront-fips.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudfront-fips.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://cloudfront-fips.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudfront-fips.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://cloudfront-fips.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudfront-fips.api.amazonwebservices.eu",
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
  xmlNamespace: "http://cloudfront.amazonaws.com/doc/2020-05-31/",
};
