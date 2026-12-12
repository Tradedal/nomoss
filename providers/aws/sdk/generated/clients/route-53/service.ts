import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";

export const route53Service: AwsServiceDefinition = {
  service: "com.amazonaws.route53#AWSDnsV20130401",
  version: "2013-04-01",
  protocol: "restXml",
  restXml: {},
  signingName: "route53",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://route53.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://route53.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://route53.us-gov.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://route53.us-gov.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://route53.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://route53.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://route53.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://route53.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://route53-fips.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://route53-fips.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://route53.us-gov.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://route53.us-gov.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-fips.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://route53-fips.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://route53-fips.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-fips.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-fips.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://route53-fips.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-fips.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://route53-fips.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-fips.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://route53.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://route53.global.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://route53.us-gov.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://route53.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53.global.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://route53.global.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://route53.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://route53.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://route53.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53.global.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://route53-fips.global.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1"],
        url: "https://route53-fips.global.api.aws",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://route53.us-gov.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://route53.us-gov.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://route53-fips.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://route53-fips.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://route53-fips.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://route53-fips.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://route53-fips.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://route53-fips.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://route53-fips.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://route53-fips.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://route53-fips.api.amazonwebservices.eu",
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
  xmlNamespace: "https://route53.amazonaws.com/doc/2013-04-01/",
};
