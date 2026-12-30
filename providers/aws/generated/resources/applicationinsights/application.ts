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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[\\d\\w\\-_.+]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[\\w]+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9.-_]*", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_/#A-Za-z0-9]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^([a-zA-Z]:\\\\[\\\\\\S|*\\S]?.*|\\/[^\"']*)$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z][A-Z_]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_ \\\\/-]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_,-]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("\\b([0-9]|[0-9][0-9])\\b", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const CustomComponent = Schema.Struct({
  ComponentName: Schema.String.annotate({
    description: "The name of the component.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  ResourceList: Schema.Array(
    Schema.String.check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(300),
      resourcePattern_2,
    ),
  )
    .annotate({
      description: "The list of resource ARNs that belong to the component.",
    })
    .check(Schema.isMinLength(1)),
}).annotate({
  description: "The custom grouped component.",
  identifier: "CustomComponent",
});

const LogPattern = Schema.Struct({
  PatternName: Schema.String.annotate({
    description: "The name of the log pattern.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
    resourcePattern_3,
  ),
  Pattern: Schema.String.annotate({ description: "The log pattern." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(50),
  ),
  Rank: Schema.Number.annotate({
    description: "Rank of the log pattern.",
  }).check(Schema.isInt()),
}).annotate({ description: "The log pattern.", identifier: "LogPattern" });

const LogPatternSet = Schema.Struct({
  PatternSetName: Schema.String.annotate({
    description: "The name of the log pattern set.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(30),
    resourcePattern_3,
  ),
  LogPatterns: Schema.Array(LogPattern)
    .annotate({ description: "The log patterns of a set." })
    .check(Schema.isMinLength(1)),
}).annotate({
  description: "The log pattern set.",
  identifier: "LogPatternSet",
});

const AlarmMetric = Schema.Struct({
  AlarmMetricName: Schema.String.annotate({
    description: "The name of the metric to be monitored for the component.",
  }),
}).annotate({
  description: "A metric to be monitored for the component.",
  identifier: "AlarmMetric",
});

const Log = Schema.Struct({
  LogGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CloudWatch log group name to be associated to the monitored log.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_4,
    ),
  ),
  LogPath: Schema.optionalKey(
    Schema.String.annotate({
      description: "The path of the logs to be monitored.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(260),
      resourcePattern_5,
    ),
  ),
  LogType: Schema.String.annotate({
    description:
      "The log type decides the log patterns against which Application Insights analyzes the log.",
  }).check(resourcePattern_6),
  Encoding: Schema.optionalKey(
    Schema.Literals(["utf-8", "utf-16", "ascii"]).annotate({
      description: "The type of encoding of the logs to be monitored.",
    }),
  ),
  PatternSet: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the log pattern set.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(30),
      resourcePattern_3,
    ),
  ),
}).annotate({
  description: "A log to be monitored for the component.",
  identifier: "Log",
});

const EventLevel = Schema.Literals([
  "INFORMATION",
  "WARNING",
  "ERROR",
  "CRITICAL",
  "VERBOSE",
]).annotate({
  description: "The level of event to log.",
  identifier: "EventLevel",
});

const WindowsEvent = Schema.Struct({
  LogGroupName: Schema.String.annotate({
    description:
      "The CloudWatch log group name to be associated to the monitored log.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  EventName: Schema.String.annotate({
    description: "The type of Windows Events to log.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(260),
    resourcePattern_7,
  ),
  EventLevels: Schema.Array(EventLevel)
    .annotate({ description: "The levels of event to log. " })
    .check(Schema.isMinLength(1)),
  PatternSet: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the log pattern set.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(30),
      resourcePattern_3,
    ),
  ),
}).annotate({
  description: "A Windows Event to be monitored for the component.",
  identifier: "WindowsEvent",
});

const Process = Schema.Struct({
  ProcessName: Schema.String.annotate({
    description: "The name of the process to be monitored for the component.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_8,
  ),
  AlarmMetrics: Schema.Array(AlarmMetric).annotate({
    description: "A list of metrics to monitor for the component.",
  }),
}).annotate({
  description: "A process to be monitored for the component.",
  identifier: "Process",
});

const Alarm = Schema.Struct({
  AlarmName: Schema.String.annotate({
    description:
      "The name of the CloudWatch alarm to be monitored for the component.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Severity: Schema.optionalKey(
    Schema.Literals(["HIGH", "MEDIUM", "LOW"]).annotate({
      description: "Indicates the degree of outage when the alarm goes off.",
    }),
  ),
}).annotate({
  description: "A CloudWatch alarm to be monitored for the component.",
  identifier: "Alarm",
});

const JMXPrometheusExporter = Schema.Struct({
  JMXURL: Schema.optionalKey(
    Schema.String.annotate({ description: "JMX service URL." }),
  ),
  HostPort: Schema.optionalKey(
    Schema.String.annotate({ description: "Java agent host port" }),
  ),
  PrometheusPort: Schema.optionalKey(
    Schema.String.annotate({ description: "Prometheus exporter port." }),
  ),
}).annotate({
  description: "The JMX Prometheus Exporter settings.",
  identifier: "JMXPrometheusExporter",
});

const HANAPrometheusExporter = Schema.Struct({
  HANASID: Schema.String.annotate({ description: "HANA DB SID." }),
  HANAPort: Schema.String.annotate({ description: "The HANA DB port." }),
  HANASecretName: Schema.String.annotate({
    description:
      'The secret name which manages the HANA DB credentials e.g. {\n  "username": "<>",\n  "password": "<>"\n}.',
  }),
  AgreeToInstallHANADBClient: Schema.Boolean.annotate({
    description:
      "A flag which indicates agreeing to install SAP HANA DB client.",
  }),
  PrometheusPort: Schema.optionalKey(
    Schema.String.annotate({ description: "Prometheus exporter port." }),
  ),
}).annotate({
  description: "The HANA DB Prometheus Exporter settings.",
  identifier: "HANAPrometheusExporter",
});

const HAClusterPrometheusExporter = Schema.Struct({
  PrometheusPort: Schema.optionalKey(
    Schema.String.annotate({ description: "Prometheus exporter port." }),
  ),
}).annotate({
  description: "The HA cluster Prometheus Exporter settings.",
  identifier: "HAClusterPrometheusExporter",
});

const NetWeaverPrometheusExporter = Schema.Struct({
  SAPSID: Schema.String.annotate({ description: "SAP NetWeaver SID." }),
  InstanceNumbers: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2),
      resourcePattern_9,
    ),
  ).annotate({
    description: "SAP instance numbers for ASCS, ERS, and App Servers.",
  }),
  PrometheusPort: Schema.optionalKey(
    Schema.String.annotate({ description: "Prometheus exporter port." }),
  ),
}).annotate({
  description: "The NetWeaver Prometheus Exporter Settings.",
  identifier: "NetWeaverPrometheusExporter",
});

const SQLServerPrometheusExporter = Schema.Struct({
  PrometheusPort: Schema.String.annotate({
    description: "Prometheus exporter port.",
  }),
  SQLSecretName: Schema.String.annotate({
    description:
      'Secret name which managers SQL exporter connection. e.g. {"data_source_name": "sqlserver://<USERNAME>:<PASSWORD>@localhost:1433"}',
  }),
}).annotate({
  description: "The SQL prometheus exporter settings.",
  identifier: "SQLServerPrometheusExporter",
});

const ConfigurationDetails = Schema.Struct({
  AlarmMetrics: Schema.optionalKey(
    Schema.Array(AlarmMetric).annotate({
      description: "A list of metrics to monitor for the component.",
    }),
  ),
  Logs: Schema.optionalKey(
    Schema.Array(Log).annotate({
      description: "A list of logs to monitor for the component.",
    }),
  ),
  WindowsEvents: Schema.optionalKey(
    Schema.Array(WindowsEvent).annotate({
      description: "A list of Windows Events to log.",
    }),
  ),
  Processes: Schema.optionalKey(
    Schema.Array(Process).annotate({
      description:
        "A list of processes to monitor for the component. Only Windows EC2 instances can have a processes section.",
    }),
  ),
  Alarms: Schema.optionalKey(
    Schema.Array(Alarm).annotate({
      description: "A list of alarms to monitor for the component.",
    }),
  ),
  JMXPrometheusExporter: Schema.optionalKey(JMXPrometheusExporter),
  HANAPrometheusExporter: Schema.optionalKey(HANAPrometheusExporter),
  HAClusterPrometheusExporter: Schema.optionalKey(HAClusterPrometheusExporter),
  NetWeaverPrometheusExporter: Schema.optionalKey(NetWeaverPrometheusExporter),
  SQLServerPrometheusExporter: Schema.optionalKey(SQLServerPrometheusExporter),
}).annotate({
  description: "The configuration settings.",
  identifier: "ConfigurationDetails",
});

const SubComponentConfigurationDetails = Schema.Struct({
  AlarmMetrics: Schema.optionalKey(
    Schema.Array(AlarmMetric).annotate({
      description: "A list of metrics to monitor for the component.",
    }),
  ),
  Logs: Schema.optionalKey(
    Schema.Array(Log).annotate({
      description: "A list of logs to monitor for the component.",
    }),
  ),
  WindowsEvents: Schema.optionalKey(
    Schema.Array(WindowsEvent).annotate({
      description: "A list of Windows Events to log.",
    }),
  ),
  Processes: Schema.optionalKey(
    Schema.Array(Process).annotate({
      description:
        "A list of processes to monitor for the component. Only Windows EC2 instances can have a processes section.",
    }),
  ),
}).annotate({
  description: "The configuration settings of sub components.",
  identifier: "SubComponentConfigurationDetails",
});

const SubComponentTypeConfiguration = Schema.Struct({
  SubComponentType: Schema.Literals([
    "AWS::EC2::Instance",
    "AWS::EC2::Volume",
  ]).annotate({ description: "The sub component type." }),
  SubComponentConfigurationDetails: SubComponentConfigurationDetails,
}).annotate({
  description: "One type sub component configurations for the component.",
  identifier: "SubComponentTypeConfiguration",
});

const ComponentConfiguration = Schema.Struct({
  ConfigurationDetails: Schema.optionalKey(ConfigurationDetails),
  SubComponentTypeConfigurations: Schema.optionalKey(
    Schema.Array(SubComponentTypeConfiguration)
      .annotate({
        description: "Sub component configurations of the component.",
      })
      .check(Schema.isMinLength(1)),
  ),
}).annotate({
  description: "The configuration settings of the component.",
  identifier: "ComponentConfiguration",
});

const ComponentMonitoringSetting = Schema.Union(
  [
    Schema.Struct({
      ComponentName: Schema.String.annotate({
        description: "The name of the component.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_1,
      ),
      ComponentARN: Schema.optionalKey(
        Schema.String.annotate({
          description: "The ARN of the compnonent.",
        }).check(
          Schema.isMinCodePoints(20),
          Schema.isMaxCodePoints(300),
          resourcePattern_2,
        ),
      ),
      Tier: Schema.String.annotate({
        description: "The tier of the application component.",
      }).check(resourcePattern_6),
      ComponentConfigurationMode: Schema.Literals([
        "DEFAULT",
        "DEFAULT_WITH_OVERWRITE",
        "CUSTOM",
      ]).annotate({
        description: "The component monitoring configuration mode.",
      }),
      DefaultOverwriteComponentConfiguration: Schema.optionalKey(
        ComponentConfiguration,
      ),
      CustomComponentConfiguration: Schema.optionalKey(ComponentConfiguration),
    }).annotate({ description: "The monitoring setting of the component." }),
    Schema.Struct({
      ComponentName: Schema.optionalKey(
        Schema.String.annotate({
          description: "The name of the component.",
        }).check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(128),
          resourcePattern_1,
        ),
      ),
      ComponentARN: Schema.String.annotate({
        description: "The ARN of the compnonent.",
      }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(300),
        resourcePattern_2,
      ),
      Tier: Schema.String.annotate({
        description: "The tier of the application component.",
      }).check(resourcePattern_6),
      ComponentConfigurationMode: Schema.Literals([
        "DEFAULT",
        "DEFAULT_WITH_OVERWRITE",
        "CUSTOM",
      ]).annotate({
        description: "The component monitoring configuration mode.",
      }),
      DefaultOverwriteComponentConfiguration: Schema.optionalKey(
        ComponentConfiguration,
      ),
      CustomComponentConfiguration: Schema.optionalKey(ComponentConfiguration),
    }).annotate({ description: "The monitoring setting of the component." }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ComponentMonitoringSetting" });

const ResourceInputProperties = Schema.Struct({
  ResourceGroupName: Schema.String.annotate({
    description: "The name of the resource group.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_3,
  ),
  CWEMonitorEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether Application Insights can listen to CloudWatch events for the application resources.",
    }),
  ),
  OpsCenterEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, creates opsItems for any problems detected on an application.",
    }),
  ),
  OpsItemSNSTopicArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The SNS topic provided to Application Insights that is associated to the created opsItem.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(300),
      resourcePattern_2,
    ),
  ),
  SNSNotificationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Application Insights sends notifications to this SNS topic whenever there is a problem update in the associated application.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(300),
      resourcePattern_2,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags of Application Insights application.",
      })
      .check(Schema.isMinLength(1)),
  ),
  CustomComponents: Schema.optionalKey(
    Schema.Array(CustomComponent)
      .annotate({ description: "The custom grouped components." })
      .check(Schema.isMinLength(1)),
  ),
  LogPatternSets: Schema.optionalKey(
    Schema.Array(LogPatternSet)
      .annotate({ description: "The log pattern sets." })
      .check(Schema.isMinLength(1)),
  ),
  AutoConfigurationEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, application will be configured with recommended monitoring configuration.",
    }),
  ),
  ComponentMonitoringSettings: Schema.optionalKey(
    Schema.Array(ComponentMonitoringSetting)
      .annotate({ description: "The monitoring settings of the components." })
      .check(Schema.isMinLength(1)),
  ),
  GroupingType: Schema.optionalKey(
    Schema.Literal("ACCOUNT_BASED").annotate({
      description: "The grouping type of the application",
    }),
  ),
  AttachMissingPermission: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, the managed policies for SSM and CW will be attached to the instance roles if they are missing",
    }),
  ),
});

export type AWSApplicationProps = typeof AWSApplicationPropsSchema.Type;

export const AWSApplicationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "applicationinsights",
    resource: "application",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ResourceGroupName"], ["GroupingType"]],
    },
    primaryIdentifier: ["/properties/ApplicationARN"],
  },
);

export const AWSApplicationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationResourceSchema,
);

export type AWSApplicationOutputs = typeof AWSApplicationOutputsSchema.Type;

export const AWSApplicationOutputsSchema = Schema.Struct({
  ApplicationARN: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the ApplicationInsights application.",
    }),
  ),
});

export type AWSApplicationRequest = typeof AWSApplicationRequestSchema.Type;

export const AWSApplicationRequestSchema = ResourceInputProperties;

/**
 * The AWSApplicationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("applicationinsights"),
  resource: Schema.tag("application"),
});

/**
 * The AWSApplicationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationResource<
  Props = AWSApplicationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApplicationARN getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationARN() {
    return this.readOutput(
      "ApplicationARN",
      Schema.requiredKey(AWSApplicationOutputsSchema.fields.ApplicationARN),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApplicationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApplicationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApplicationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApplicationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationResource(fields);
}

/**
 * The AWSApplication function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplication = Effect.fn("AWSApplication")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApplicationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationResourceTypeSchema,
    {
      propsSchema: AWSApplicationPropsSchema,
      requestSchema: AWSApplicationRequestSchema,
      outputsSchema: AWSApplicationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationResource = createAWSApplicationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
