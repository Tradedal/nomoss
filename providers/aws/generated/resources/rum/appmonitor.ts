// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(localhost)$|^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$|(?=^[a-zA-Z0-9\\.\\*-]{4,253}$)(?!.*\\.-)(?!.*-\\.)(?!.*\\.\\.)(?!.*[^\\.]{64,})^(\\*\\.)?(?![-\\.\\*])[^\\*]{1,}\\.(\\*|(?!.*--)(?=.*[a-zA-Z])[^\\*]{1,}[^\\*-])$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("arn:[^:]*:[^:]*:[^:]*:[^:]*:.*", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9-._/#:]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(?!:).*[^\\s].*", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(".*[^\\s].*", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("[\\w-]+:[0-9a-f-]+", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^s3:\\/\\/[a-z0-9][-.a-z0-9]{1,62}(?:\\/[-!_*'().a-z0-9A-Z]+(?:\\/[-!_*'().a-z0-9A-Z]+)*)?\\/?$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_/#A-Za-z0-9]+", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
    "u",
  ),
);

const ResourceInputItems = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(253),
    resourcePattern_1,
  ),
)
  .annotate({
    description:
      "The top-level internet domain names for which your application has administrative authority. The CreateAppMonitor requires either the domain or the domain list.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(5));

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const TagDef = Schema.Array(Tag)
  .annotate({
    description:
      "Assigns one or more tags (key-value pairs) to the app monitor. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. Tags don't have any semantic meaning to AWS and are interpreted strictly as strings of characters.You can associate as many as 50 tags with an app monitor.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "TagDef",
    }),
  );

const Url = Schema.String.annotate({ description: "Page Url" }).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1260),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&//=]*)",
    identifier: "Url",
  }),
);

const Pages = Schema.Array(Url)
  .annotate({ description: "List of url pages" })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "Pages",
    }),
  );

const FavoritePages = Schema.Array(Schema.String)
  .annotate({ description: "List of favorite pages" })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50).annotate({
      expected: "a value with a length of at most 50",
      identifier: "FavoritePages",
    }),
  );

const Arn = Schema.String.annotate({ description: "Resource ARN" }).check(
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp arn:[^:]*:[^:]*:[^:]*:[^:]*:.*",
    identifier: "Arn",
  }),
);

const Telemetry = Schema.Literals(["errors", "performance", "http"]).annotate({
  identifier: "Telemetry",
});

const ResourceInputItems_1 = Schema.Array(Telemetry).annotate({
  description:
    "An array that lists the types of telemetry data that this app monitor is to collect.",
});

const ResourceInputAlternatives = Schema.Literals([
  "CloudWatch",
  "Evidently",
]).annotate({
  description:
    "Defines the destination to send the metrics to. Valid values are CloudWatch and Evidently. Note: Evidently has been discontinued and is no longer supported - requests with Evidently will be rejected.",
});

const MetricDefinition = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name for the metric that is defined in this structure. For extended metrics, valid values are the following:\n\nPerformanceNavigationDuration\n\nPerformanceResourceDuration\n\nNavigationSatisfiedTransaction\n\nNavigationToleratedTransaction\n\nNavigationFrustratedTransaction\n\nWebVitalsCumulativeLayoutShift\n\nWebVitalsFirstInputDelay\n\nWebVitalsLargestContentfulPaint\n\nWebVitalsInteractionToNextPaint\n\nJsErrorCount\n\nHttpErrorCount\n\nSessionCount\n\nPageViewCount\n\nHttp4xxCount\n\nHttp5xxCount\n\nSessionDuration\n\nPageViewCountPerSession\n\nJsErrorCountPerSession\n\nHttp4xxCountPerSession\n\nHttp5xxCountPerSession\n\nJsErrorCountPerPageView\n\nHttp4xxCountPerPageView\n\nHttp5xxCountPerPageView\n\nTimeOnPage\n\nColdLaunchTime\n\nWarmLaunchTime\n\nCrashCount\n\nANRCount\n\nAppHangCount\n\nScreenLoadCount\n\nScreenLoadTime\n\nNetworkLatency\n\nSpanPayloadSize\n\nLogEventPayloadSize",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The namespace used by CloudWatch Metrics for the metric that is defined in this structure",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(237),
      resourcePattern_5,
    ),
  ),
  ValueKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field within the event object that the metric value is sourced from.\n\nIf you omit this field, a hardcoded value of 1 is pushed as the metric value. This is useful if you just want to count the number of events that the filter catches.\n\nIf this metric is sent to Evidently, this field will be passed to Evidently raw and Evidently will handle data extraction from the event. Note: Evidently has been discontinued.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_6,
    ),
  ),
  UnitLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CloudWatch metric unit to use for this metric. If you omit this field, the metric is recorded with no unit.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  DimensionKeys: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_7),
      Schema.Union([
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(255),
          resourcePattern_8,
        ),
        ResourceOutputSchema(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(255),
            resourcePattern_8,
          ),
        ).annotate({ expected: "ResourceOutput" }),
      ]),
    ).annotate({
      description:
        'Use this field only if you are sending the metric to CloudWatch.\n\nThis field is a map of field paths to dimension names. It defines the dimensions to associate with this metric in CloudWatch. For extended metrics, valid values for the entries in this field are the following:\n\n"metadata.pageId": "PageId"\n\n"metadata.browserName": "BrowserName"\n\n"metadata.deviceType": "DeviceType"\n\n"metadata.osName": "OSName"\n\n"metadata.countryCode": "CountryCode"\n\n"event_details.fileType": "FileType"\n\nAll dimensions listed in this field must also be included in EventPattern.',
    }),
  ),
  EventPattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pattern that defines the metric, specified as a JSON object. RUM checks events that happen in a user\'s session against the pattern, and events that match the pattern are sent to the metric destination.\n\nWhen you define extended metrics, the metric definition is not valid if EventPattern is omitted.\n\nExample event patterns:\n\n\'{ "event_type": ["com.amazon.rum.js_error_event"], "metadata": { "browserName": [ "Chrome", "Safari" ], } }\'\n\n\'{ "event_type": ["com.amazon.rum.performance_navigation_event"], "metadata": { "browserName": [ "Chrome", "Firefox" ] }, "event_details": { "duration": [{ "numeric": [ "<", 2000 ] }] } }\'\n\n\'{ "event_type": ["com.amazon.rum.performance_navigation_event"], "metadata": { "browserName": [ "Chrome", "Safari" ], "countryCode": [ "US" ] }, "event_details": { "duration": [{ "numeric": [ ">=", 2000, "<", 8000 ] }] } }\'\n\nIf the metrics destination\' is CloudWatch and the event also matches a value in DimensionKeys, then the metric is published with the specified dimensions.',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4000)),
  ),
}).annotate({
  description: "A single metric definition",
  identifier: "MetricDefinition",
});

const MetricDestination = Schema.Struct({
  Destination: ResourceInputAlternatives,
  DestinationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Evidently has been discontinued and therefore this is no longer an acceptable field. If Destination is CloudWatch, do not use this parameter.\n\nThis parameter specifies the ARN of the Evidently experiment that will receive the extended metrics.",
    }).check(resourcePattern_4),
  ),
  IamRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Evidently has been discontinued and therefore this is no longer an acceptable field. If Destination is CloudWatch, do not use this parameter.\n\nThis parameter specifies the ARN of an IAM role that RUM will assume to write to the Evidently experiment that you are sending metrics to. This role must have permission to write to that experiment.",
    }).check(resourcePattern_4),
  ),
  MetricDefinitions: Schema.optionalKey(
    Schema.Array(MetricDefinition)
      .annotate({
        description:
          "An array of structures which define the metrics that you want to send.",
      })
      .check(
        Schema.isMinLength(0),
        Schema.isMaxLength(2000),
        Schema.isUnique(),
      ),
  ),
}).annotate({
  description:
    "An structure which defines the destination and the metrics that you want to send.",
  identifier: "MetricDestination",
});

const AppMonitorConfiguration = Schema.Struct({
  IdentityPoolId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("identitypool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the identity pool that is used to authorize the sending of data to RUM.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(55),
        resourcePattern_9,
      ),
    ]),
  ),
  ExcludedPages: Schema.optionalKey(Pages),
  IncludedPages: Schema.optionalKey(Pages),
  FavoritePages: Schema.optionalKey(FavoritePages),
  SessionSampleRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the percentage of user sessions to use for RUM data collection. Choosing a higher percentage gives you more data but also incurs more costs. The number you specify is the percentage of user sessions that will be used. If you omit this parameter, the default of 10 is used.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  GuestRoleArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("role"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Arn,
    ]),
  ),
  AllowCookies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you set this to true, the RUM web client sets two cookies, a session cookie and a user cookie. The cookies allow the RUM web client to collect data relating to the number of users an application has and the behavior of the application across a sequence of events. Cookies are stored in the top-level domain of the current page.",
    }),
  ),
  Telemetries: Schema.optionalKey(ResourceInputItems_1),
  EnableXRay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you set this to true, RUM enables xray tracing for the user sessions that RUM samples. RUM adds an xray trace header to allowed HTTP requests. It also records an xray segment for allowed HTTP requests. You can see traces and segments from these user sessions in the xray console and the CW ServiceLens console.",
    }),
  ),
  MetricDestinations: Schema.optionalKey(
    Schema.Array(MetricDestination)
      .annotate({
        description:
          "An array of structures which define the destinations and the metrics that you want to send.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20), Schema.isUnique()),
  ),
}).annotate({
  description: "AppMonitor configuration",
  identifier: "AppMonitorConfiguration",
});

const CustomEventsStatus = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "CustomEventsStatus",
});

const CustomEvents = Schema.Struct({
  Status: Schema.optionalKey(CustomEventsStatus),
}).annotate({
  description: "AppMonitor custom events configuration",
  identifier: "CustomEvents",
});

const ResourcePolicy = Schema.Struct({
  PolicyDocument: Schema.String.annotate({
    description:
      "The JSON to use as the resource policy. The document can be up to 4 KB in size. ",
  }),
  PolicyRevisionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string value that you can use to conditionally update your policy. You can provide the revision ID of your existing policy to make mutating requests against that policy.\n\n When you assign a policy revision ID, then later requests about that policy will be rejected with an InvalidPolicyRevisionIdException error if they don't provide the correct current revision ID.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description:
    "A structure that defines resource policy attached to your app monitor.",
  identifier: "ResourcePolicy",
});

const DeobfuscationConfiguration = Schema.Struct({
  JavaScriptSourceMaps: Schema.optionalKey(
    Schema.Struct({
      Status: Schema.Literals(["ENABLED", "DISABLED"]).annotate({
        description:
          "Specifies whether JavaScript error stack traces should be unminified for this app monitor. The default is for JavaScript error stack trace unminification to be DISABLED",
      }),
      S3Uri: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The S3Uri of the bucket or folder that stores the source map files. It is required if status is ENABLED.",
        }).check(resourcePattern_10),
      ),
    }).annotate({
      description:
        "A structure that contains the configuration for how an app monitor can unminify JavaScript error stack traces using source maps.",
    }),
  ),
}).annotate({
  description:
    "A structure that contains the configuration for how an app monitor can deobfuscate stack traces.",
  identifier: "DeobfuscationConfiguration",
});

const ResourceInputAlternatives_1 = Schema.Literals(["Web", "Android", "iOS"]);

const MetricDefinition_1 = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "The name for the metric that is defined in this structure. For extended metrics, valid values are the following:\n\nPerformanceNavigationDuration\n\nPerformanceResourceDuration\n\nNavigationSatisfiedTransaction\n\nNavigationToleratedTransaction\n\nNavigationFrustratedTransaction\n\nWebVitalsCumulativeLayoutShift\n\nWebVitalsFirstInputDelay\n\nWebVitalsLargestContentfulPaint\n\nWebVitalsInteractionToNextPaint\n\nJsErrorCount\n\nHttpErrorCount\n\nSessionCount\n\nPageViewCount\n\nHttp4xxCount\n\nHttp5xxCount\n\nSessionDuration\n\nPageViewCountPerSession\n\nJsErrorCountPerSession\n\nHttp4xxCountPerSession\n\nHttp5xxCountPerSession\n\nJsErrorCountPerPageView\n\nHttp4xxCountPerPageView\n\nHttp5xxCountPerPageView\n\nTimeOnPage\n\nColdLaunchTime\n\nWarmLaunchTime\n\nCrashCount\n\nANRCount\n\nAppHangCount\n\nScreenLoadCount\n\nScreenLoadTime\n\nNetworkLatency\n\nSpanPayloadSize\n\nLogEventPayloadSize",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The namespace used by CloudWatch Metrics for the metric that is defined in this structure",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(237),
      resourcePattern_5,
    ),
  ),
  ValueKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The field within the event object that the metric value is sourced from.\n\nIf you omit this field, a hardcoded value of 1 is pushed as the metric value. This is useful if you just want to count the number of events that the filter catches.\n\nIf this metric is sent to Evidently, this field will be passed to Evidently raw and Evidently will handle data extraction from the event. Note: Evidently has been discontinued.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_6,
    ),
  ),
  UnitLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CloudWatch metric unit to use for this metric. If you omit this field, the metric is recorded with no unit.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  DimensionKeys: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_7),
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_8,
      ),
    ).annotate({
      description:
        'Use this field only if you are sending the metric to CloudWatch.\n\nThis field is a map of field paths to dimension names. It defines the dimensions to associate with this metric in CloudWatch. For extended metrics, valid values for the entries in this field are the following:\n\n"metadata.pageId": "PageId"\n\n"metadata.browserName": "BrowserName"\n\n"metadata.deviceType": "DeviceType"\n\n"metadata.osName": "OSName"\n\n"metadata.countryCode": "CountryCode"\n\n"event_details.fileType": "FileType"\n\nAll dimensions listed in this field must also be included in EventPattern.',
    }),
  ),
  EventPattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The pattern that defines the metric, specified as a JSON object. RUM checks events that happen in a user\'s session against the pattern, and events that match the pattern are sent to the metric destination.\n\nWhen you define extended metrics, the metric definition is not valid if EventPattern is omitted.\n\nExample event patterns:\n\n\'{ "event_type": ["com.amazon.rum.js_error_event"], "metadata": { "browserName": [ "Chrome", "Safari" ], } }\'\n\n\'{ "event_type": ["com.amazon.rum.performance_navigation_event"], "metadata": { "browserName": [ "Chrome", "Firefox" ] }, "event_details": { "duration": [{ "numeric": [ "<", 2000 ] }] } }\'\n\n\'{ "event_type": ["com.amazon.rum.performance_navigation_event"], "metadata": { "browserName": [ "Chrome", "Safari" ], "countryCode": [ "US" ] }, "event_details": { "duration": [{ "numeric": [ ">=", 2000, "<", 8000 ] }] } }\'\n\nIf the metrics destination\' is CloudWatch and the event also matches a value in DimensionKeys, then the metric is published with the specified dimensions.',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4000)),
  ),
}).annotate({
  description: "A single metric definition",
  identifier: "MetricDefinition_1",
});

const MetricDestination_1 = Schema.Struct({
  Destination: ResourceInputAlternatives,
  DestinationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Evidently has been discontinued and therefore this is no longer an acceptable field. If Destination is CloudWatch, do not use this parameter.\n\nThis parameter specifies the ARN of the Evidently experiment that will receive the extended metrics.",
    }).check(resourcePattern_4),
  ),
  IamRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Evidently has been discontinued and therefore this is no longer an acceptable field. If Destination is CloudWatch, do not use this parameter.\n\nThis parameter specifies the ARN of an IAM role that RUM will assume to write to the Evidently experiment that you are sending metrics to. This role must have permission to write to that experiment.",
    }).check(resourcePattern_4),
  ),
  MetricDefinitions: Schema.optionalKey(
    Schema.Array(MetricDefinition_1)
      .annotate({
        description:
          "An array of structures which define the metrics that you want to send.",
      })
      .check(
        Schema.isMinLength(0),
        Schema.isMaxLength(2000),
        Schema.isUnique(),
      ),
  ),
}).annotate({
  description:
    "An structure which defines the destination and the metrics that you want to send.",
  identifier: "MetricDestination_1",
});

const AppMonitorConfiguration_1 = Schema.Struct({
  IdentityPoolId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the identity pool that is used to authorize the sending of data to RUM.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(55),
      resourcePattern_9,
    ),
  ),
  ExcludedPages: Schema.optionalKey(Pages),
  IncludedPages: Schema.optionalKey(Pages),
  FavoritePages: Schema.optionalKey(FavoritePages),
  SessionSampleRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Specifies the percentage of user sessions to use for RUM data collection. Choosing a higher percentage gives you more data but also incurs more costs. The number you specify is the percentage of user sessions that will be used. If you omit this parameter, the default of 10 is used.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  GuestRoleArn: Schema.optionalKey(Arn),
  AllowCookies: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you set this to true, the RUM web client sets two cookies, a session cookie and a user cookie. The cookies allow the RUM web client to collect data relating to the number of users an application has and the behavior of the application across a sequence of events. Cookies are stored in the top-level domain of the current page.",
    }),
  ),
  Telemetries: Schema.optionalKey(ResourceInputItems_1),
  EnableXRay: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you set this to true, RUM enables xray tracing for the user sessions that RUM samples. RUM adds an xray trace header to allowed HTTP requests. It also records an xray segment for allowed HTTP requests. You can see traces and segments from these user sessions in the xray console and the CW ServiceLens console.",
    }),
  ),
  MetricDestinations: Schema.optionalKey(
    Schema.Array(MetricDestination_1)
      .annotate({
        description:
          "An array of structures which define the destinations and the metrics that you want to send.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(20), Schema.isUnique()),
  ),
}).annotate({
  description: "AppMonitor configuration",
  identifier: "AppMonitorConfiguration_1",
});

export type AWSAppMonitorProps = typeof AWSAppMonitorPropsSchema.Type;

export const AWSAppMonitorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "rum",
  resource: "appmonitor",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Platform"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSAppMonitorPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "A name for the app monitor",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_11,
    ),
    Domain: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The top-level internet domain name for which your application has administrative authority. The CreateAppMonitor requires either the domain or the domain list.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(253),
        resourcePattern_1,
      ),
    ),
    DomainList: Schema.optionalKey(ResourceInputItems),
    CwLogEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Data collected by RUM is kept by RUM for 30 days and then deleted. This parameter specifies whether RUM sends a copy of this telemetry data to CWLlong in your account. This enables you to keep the telemetry data for more than 30 days, but it does incur CWLlong charges. If you omit this parameter, the default is false",
      }),
    ),
    Tags: Schema.optionalKey(TagDef),
    AppMonitorConfiguration: Schema.optionalKey(AppMonitorConfiguration),
    CustomEvents: Schema.optionalKey(CustomEvents),
    ResourcePolicy: Schema.optionalKey(ResourcePolicy),
    DeobfuscationConfiguration: Schema.optionalKey(DeobfuscationConfiguration),
    Platform: Schema.optionalKey(ResourceInputAlternatives_1),
  }),
  AWSAppMonitorResourceSchema,
);

export type AWSAppMonitorOutputs = typeof AWSAppMonitorOutputsSchema.Type;

export const AWSAppMonitorOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique ID of the new app monitor.",
    }).check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_12,
    ),
  ),
  Name: Schema.String.annotate({
    description: "A name for the app monitor",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_11,
  ),
});

export type AWSAppMonitorRequest = typeof AWSAppMonitorRequestSchema.Type;

export const AWSAppMonitorRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "A name for the app monitor",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_11,
  ),
  Domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The top-level internet domain name for which your application has administrative authority. The CreateAppMonitor requires either the domain or the domain list.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(253),
      resourcePattern_1,
    ),
  ),
  DomainList: Schema.optionalKey(ResourceInputItems),
  CwLogEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Data collected by RUM is kept by RUM for 30 days and then deleted. This parameter specifies whether RUM sends a copy of this telemetry data to CWLlong in your account. This enables you to keep the telemetry data for more than 30 days, but it does incur CWLlong charges. If you omit this parameter, the default is false",
    }),
  ),
  Tags: Schema.optionalKey(TagDef),
  AppMonitorConfiguration: Schema.optionalKey(AppMonitorConfiguration_1),
  CustomEvents: Schema.optionalKey(CustomEvents),
  ResourcePolicy: Schema.optionalKey(ResourcePolicy),
  DeobfuscationConfiguration: Schema.optionalKey(DeobfuscationConfiguration),
  Platform: Schema.optionalKey(ResourceInputAlternatives_1),
});

/**
 * The AWSAppMonitorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAppMonitorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rum"),
  resource: Schema.tag("appmonitor"),
});

/**
 * The AWSAppMonitorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAppMonitorResource<
  Props = AWSAppMonitorProps,
> extends ResourceDeclaration<
  typeof AWSAppMonitorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSAppMonitorOutputsSchema.fields.Id),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSAppMonitorOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAppMonitorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAppMonitorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAppMonitorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAppMonitorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAppMonitorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAppMonitorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAppMonitorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAppMonitorResource(fields);
}

/**
 * The AWSAppMonitor function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAppMonitor = Effect.fn("AWSAppMonitor")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAppMonitorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAppMonitorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAppMonitorResourceTypeSchema,
    {
      propsSchema: AWSAppMonitorPropsSchema,
      requestSchema: AWSAppMonitorRequestSchema,
      outputsSchema: AWSAppMonitorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAppMonitorResource = createAWSAppMonitorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
