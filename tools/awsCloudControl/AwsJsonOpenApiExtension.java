import java.io.IOException;
import java.io.UncheckedIOException;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.Collection;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.TreeMap;
import java.util.function.Predicate;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import software.amazon.smithy.aws.traits.HttpChecksumTrait;
import software.amazon.smithy.aws.traits.auth.SigV4Trait;
import software.amazon.smithy.aws.traits.auth.UnsignedPayloadTrait;
import software.amazon.smithy.aws.traits.protocols.AwsJson1_0Trait;
import software.amazon.smithy.aws.traits.protocols.AwsJson1_1Trait;
import software.amazon.smithy.aws.traits.protocols.AwsProtocolTrait;
import software.amazon.smithy.aws.traits.protocols.AwsQueryCompatibleTrait;
import software.amazon.smithy.aws.traits.protocols.AwsQueryErrorTrait;
import software.amazon.smithy.aws.traits.protocols.AwsQueryTrait;
import software.amazon.smithy.aws.traits.protocols.Ec2QueryTrait;
import software.amazon.smithy.aws.traits.protocols.RestJson1Trait;
import software.amazon.smithy.aws.traits.protocols.RestXmlTrait;
import software.amazon.smithy.jsonschema.JsonSchemaConfig;
import software.amazon.smithy.jsonschema.JsonSchemaConverter;
import software.amazon.smithy.jsonschema.JsonSchemaMapper;
import software.amazon.smithy.jsonschema.JsonSchemaMapperContext;
import software.amazon.smithy.jsonschema.Schema;
import software.amazon.smithy.model.Model;
import software.amazon.smithy.model.knowledge.EventStreamIndex;
import software.amazon.smithy.model.knowledge.EventStreamInfo;
import software.amazon.smithy.model.knowledge.HttpBinding;
import software.amazon.smithy.model.knowledge.HttpBindingIndex;
import software.amazon.smithy.model.knowledge.PaginatedIndex;
import software.amazon.smithy.model.knowledge.OperationIndex;
import software.amazon.smithy.model.loader.Prelude;
import software.amazon.smithy.model.node.ArrayNode;
import software.amazon.smithy.model.node.Node;
import software.amazon.smithy.model.node.ObjectNode;
import software.amazon.smithy.model.shapes.MemberShape;
import software.amazon.smithy.model.shapes.OperationShape;
import software.amazon.smithy.model.shapes.ServiceShape;
import software.amazon.smithy.model.shapes.Shape;
import software.amazon.smithy.model.shapes.ShapeId;
import software.amazon.smithy.model.shapes.StructureShape;
import software.amazon.smithy.model.traits.ErrorTrait;
import software.amazon.smithy.model.traits.HttpBearerAuthTrait;
import software.amazon.smithy.model.traits.HttpChecksumRequiredTrait;
import software.amazon.smithy.model.traits.IdempotencyTokenTrait;
import software.amazon.smithy.model.traits.InputTrait;
import software.amazon.smithy.model.traits.LengthTrait;
import software.amazon.smithy.model.traits.PaginatedTrait;
import software.amazon.smithy.model.traits.PatternTrait;
import software.amazon.smithy.model.traits.RetryableTrait;
import software.amazon.smithy.model.traits.RequiredTrait;
import software.amazon.smithy.model.traits.StreamingTrait;
import software.amazon.smithy.model.traits.TimestampFormatTrait;
import software.amazon.smithy.model.traits.Trait;
import software.amazon.smithy.protocol.traits.Rpcv2CborTrait;
import software.amazon.smithy.model.traits.UnitTypeTrait;
import software.amazon.smithy.model.traits.XmlNamespaceTrait;
import software.amazon.smithy.openapi.OpenApiConfig;
import software.amazon.smithy.openapi.fromsmithy.Context;
import software.amazon.smithy.openapi.fromsmithy.OpenApiMapper;
import software.amazon.smithy.openapi.fromsmithy.OpenApiProtocol;
import software.amazon.smithy.openapi.fromsmithy.Smithy2OpenApiExtension;
import software.amazon.smithy.openapi.model.MediaTypeObject;
import software.amazon.smithy.openapi.model.OpenApi;
import software.amazon.smithy.openapi.model.OperationObject;
import software.amazon.smithy.openapi.model.ParameterObject;
import software.amazon.smithy.openapi.model.RequestBodyObject;
import software.amazon.smithy.openapi.model.ResponseObject;
import software.amazon.smithy.rulesengine.aws.language.functions.partition.Partition;
import software.amazon.smithy.rulesengine.aws.language.functions.partition.Partitions;
import software.amazon.smithy.rulesengine.language.EndpointRuleSet;
import software.amazon.smithy.rulesengine.language.evaluation.RuleEvaluator;
import software.amazon.smithy.rulesengine.language.evaluation.value.EndpointValue;
import software.amazon.smithy.rulesengine.language.evaluation.value.Value;
import software.amazon.smithy.rulesengine.language.syntax.Identifier;
import software.amazon.smithy.rulesengine.traits.ContextIndex;
import software.amazon.smithy.rulesengine.traits.EndpointRuleSetTrait;
import software.amazon.smithy.rulesengine.traits.StaticContextParamDefinition;
import software.amazon.smithy.rulesengine.traits.StaticContextParamsTrait;

/**
 * The AwsJsonOpenApiExtension class registers protocols and metadata mappers
 * for SDK generation. The operation documents retain information that the
 * standard OpenAPI format omits, such as a route's signing region and a
 * modeled rejection's retry trait.
 *
 * @see Smithy2OpenApiExtension
 */
public final class AwsJsonOpenApiExtension implements Smithy2OpenApiExtension {
  private final AwsStringDefinitions stringDefinitions = new AwsStringDefinitions();
  /**
   * The NO_ADDITIONAL_PROPERTIES schema gives an empty operation input
   * no valid member values. Effect's JSON Schema importer treats this
   * additionalProperties schema as Never and emits an empty record.
   *
   * @see Schema.Builder#not
   */
  private static final Schema NO_ADDITIONAL_PROPERTIES =
      Schema.builder().not(Schema.builder().build()).build();

  /**
   * Operation static context can select a different host for the same region
   * and mode. Compile one table per distinct context. If the service uses
   * several contexts, each table identifies the operations that supply it.
   *
   * See refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (staticContextParams).
   *
   * @see ContextIndex#getStaticContextParams
   * @see RuleEvaluator#evaluate(EndpointRuleSet, Map)
   */
  static Node compileAddresses(Model model, ServiceShape service, List<ShapeId> operations) {
    var ruleSet = service.expectTrait(EndpointRuleSetTrait.class).getEndpointRuleSet();
    var signingName = service.getTrait(SigV4Trait.class).map(SigV4Trait::getName).orElse("");
    var partitions = readPartitions().getPartitions();
    var contextIndex = ContextIndex.of(model);

    var operationsByContext =
        new LinkedHashMap<AddressBinding, ArrayNode.Builder>();
    var namespace = service.getId().getNamespace();
    for (var operationId : operations) {
      var operation = model.expectShape(operationId);
      var parameters = contextIndex.getStaticContextParams(operation)
          .map(StaticContextParamsTrait::getParameters)
          .orElse(Map.of());

      var members = contextIndex.getContextParams(operation);
      var usesInput = !members.isEmpty()
          || contextIndex.getOperationContextParams(operation).isPresent();
      var parameter = switch (namespace) {
        case "com.amazonaws.s3" -> "Bucket";
        case "com.amazonaws.s3control" -> "AccountId";
        case "com.amazonaws.sesv2" -> "EndpointId";
        case "com.amazonaws.s3tables" -> "TableResourceArn";
        case "com.amazonaws.kinesis" -> "ConsumerARN";
        default -> "";
      };
      var member = members.entrySet().stream()
          .filter(entry -> entry.getValue().getName().equals(parameter))
          .filter(entry -> !parameter.equals("ConsumerARN") || entry.getKey().isRequired())
          .map(entry -> entry.getKey().getMemberName()).findFirst().orElse("");
      var context = new AddressBinding(parameters, usesInput, parameter, member);
      operationsByContext.computeIfAbsent(context, ignored -> ArrayNode.builder())
          .withValue(operationId.getName());
    }

    var sharedContext = operationsByContext.size() == 1;
    var groupedRoutes = new LinkedHashMap<ObjectNode, ArrayNode.Builder>();
    for (var context : operationsByContext.entrySet()) {
      var arguments = new HashMap<Identifier, Value>();
      var binding = context.getKey();
      binding.parameters().forEach((name, parameter) ->
          arguments.put(Identifier.of(name), Value.fromNode(parameter.getValue())));

      var routes = switch (binding.member().isEmpty() ? "" : binding.parameter()) {
        case "Bucket" -> Node.objectNodeBuilder()
            .withMember("_tag", "Bucket")
            .withMember("member", binding.member())
            .withMember("general", compileGeneralBucket(ruleSet, signingName, partitions, arguments))
            .withMember("directory", compileModes(ruleSet, signingName, partitions,
                new RouteContext(arguments, false, "Bucket", DIRECTORY_PROBE, false)))
            .withMember("arns", compileBucketArns(ruleSet, signingName, partitions, arguments))
            .build();
        case "AccountId" -> Node.objectNodeBuilder()
            .withMember("_tag", "Account")
            .withMember("member", binding.member())
            .withMember("routes", compileModes(ruleSet, signingName, partitions,
                new RouteContext(arguments, false, "AccountId", ACCOUNT_PROBE, false)))
            .build();
        // The data-plane rule takes the account from TableResourceArn. Its
        // custom URL rule adds that account only to a hostname starting with putrows.
        // See refs/aws-api-models/models/s3tables/service/2018-05-10/s3tables-2018-05-10.json (endpointRuleSet and endpointTests).
        case "TableResourceArn" -> compileArnAccount(
            ruleSet, signingName, partitions, arguments, binding.member(),
            binding.parameter(), new ArnProbe("s3tables", List.of("bucket", "example-bucket", "table", "example-table")),
            "putrows.");
        // SubscribeToShard requires the consumer ARN. DescribeStreamConsumer
        // and DeregisterStreamConsumer also accept a stream ARN and consumer name.
        // See refs/aws-api-models/models/kinesis/service/2013-12-02/kinesis-2013-12-02.json (SubscribeToShardInput and endpointTests).
        case "ConsumerARN" -> compileArnAccount(
            ruleSet, signingName, partitions, arguments, binding.member(),
            binding.parameter(), new ArnProbe("kinesis",
                List.of("stream", "testStream", "consumer", "test-consumer:1525898737")),
            "");
        // The OptionalHost route lets SES use the regional rules for an
        // ordinary send and select SigV4a when the caller supplies a global ID.
        // See refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (contextParam).
        case "EndpointId" -> Node.objectNodeBuilder()
            .withMember("_tag", "OptionalHost")
            .withMember("member", binding.member())
            .withMember("absent", compileModes(ruleSet, signingName, partitions,
                new RouteContext(arguments, false, binding.parameter(), "", false)))
            .withMember("present", compileModes(ruleSet, signingName, partitions,
                new RouteContext(arguments, false, binding.parameter(), "nomoss-probe.global", false)))
            .build();
        default -> compileModes(ruleSet, signingName, partitions,
            new RouteContext(arguments, binding.usesInput(), "", "", false));
      };
      if (sharedContext) {
        return routes;
      }

      var names = groupedRoutes.computeIfAbsent(routes, ignored -> ArrayNode.builder());
      context.getValue().build().getElements().forEach(names::withValue);
    }

    return groupedRoutes.entrySet().stream()
        .map(group -> Node.objectNode().withMember("operations", group.getValue().build())
            .withMember("routes", group.getKey()))
        .collect(ArrayNode.collect());
  }

  /**
   * The compileGeneralBucket method shares an address when the model changes
   * only where the request puts the bucket name. Custom URLs use path style.
   *
   * See refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (built-in bindings).
   * @see RuleEvaluator#evaluate(EndpointRuleSet, Map)
   */
  private static ObjectNode compileGeneralBucket(EndpointRuleSet rules, String signingName,
      List<Partition> partitions, Map<Identifier, Value> arguments) {
    var path = compileModes(rules, signingName, partitions,
        new RouteContext(arguments, false, "Bucket", BUCKET_PROBE, true));
    var host = compileModes(rules, signingName, partitions,
        new RouteContext(arguments, false, "Bucket", BUCKET_PROBE, false));
    for (var mode : RouteMode.values()) {
      if (!mode.usesCustomUrl() && !path.expectMember(mode.key).equals(host.expectMember(mode.key))) {
        throw new IllegalStateException("S3 host and path placement require different " + mode.key + " routes");
      }
    }
    return path;
  }

  private static ObjectNode compileModes(EndpointRuleSet rules, String signingName,
      List<Partition> partitions, RouteContext context) {
    var routes = ObjectNode.builder();
    for (var mode : RouteMode.values()) {
      var locations = routesForMode(rules, signingName, mode, partitions, context);
      if (!mode.usesCustomUrl() || mode == RouteMode.CUSTOM || !locations.isEmpty()) {
        routes.withMember(mode.key, locations);
      }
    }
    return routes.build();
  }

  /**
   * The selected ARN supplies the account label while the client's region
   * controls the data-plane address. The custom hostname prefix selects a
   * separate set of rule results because an ordinary override keeps its host.
   *
   * @see RuleEvaluator#evaluate(EndpointRuleSet, Map)
   * @see refs/aws-api-models/models/s3tables/service/2018-05-10/s3tables-2018-05-10.json (endpointTests)
   */
  private static ObjectNode compileArnAccount(EndpointRuleSet rules, String signingName,
      List<Partition> partitions, Map<Identifier, Value> arguments, String member,
      String parameter, ArnProbe arn, String customPrefix) {
    var regional = new RouteContext(arguments, parameter, arn, PROBE_URL);

    var routes = Node.objectNodeBuilder()
        .withMember("_tag", "ArnAccount")
        .withMember("member", member)
        .withMember("service", arn.service())
        .withMember("routes", compileModes(rules, signingName, partitions, regional));

    if (customPrefix.isEmpty()) {
      return routes.build();
    }

    var prefixed = new RouteContext(arguments, parameter, arn, "https://" + customPrefix + PROBE_HOST);
    var custom = ObjectNode.builder();

    for (var mode : RouteMode.values()) {
      if (mode.usesCustomUrl()) {
        custom.withMember(mode.key, routesForMode(rules, signingName, mode, partitions, prefixed));
      }
    }

    return routes
        .withMember("customPrefix", customPrefix)
        .withMember("prefixedCustom", custom.build())
        .build();
  }

  /**
   * The compileBucketArns method keeps separate route tables for requests that
   * use the configured region and requests that ask to use a different region
   * from the ARN. A table can omit an address when Smithy rejects that choice.
   *
   * See refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json
   * (GetObject access point and Outposts routing cases).
   * @see RuleEvaluator#evaluate(EndpointRuleSet, Map)
   */
  private static ArrayNode compileBucketArns(EndpointRuleSet rules, String signingName,
      List<Partition> partitions, Map<Identifier, Value> arguments) {
    return Stream.of(
        new ArnProbe("s3", List.of("accesspoint", "{accessPoint}")),
        new ArnProbe("s3-outposts", List.of("outpost", "{outpost}", "accesspoint", "{accessPoint}")))
        .map(arn -> Node.objectNodeBuilder()
            .withMember("service", arn.service())
            .withMember("resource", arn.resource().stream().map(Node::from).collect(ArrayNode.collect()))
            .withMember("regional", compileModes(rules, signingName, partitions,
                new RouteContext(arguments, arn, ArnRegion.REGIONAL)))
            .withMember("crossRegion", compileModes(rules, signingName, partitions,
                new RouteContext(arguments, arn, ArnRegion.CROSS_REGION)))
            .withMember("crossRegionDisabled", compileModes(rules, signingName, partitions,
                new RouteContext(arguments, arn, ArnRegion.CROSS_REGION_DISABLED)))
            .build())
        .collect(ArrayNode.collect());
  }

  /**
   * The readPartitions method loads the region catalog bundled with Smithy's
   * partition rules, so generation evaluates the same region names as the
   * rule engine.
   */
  private static Partitions readPartitions() {
    try (var catalog = Partitions.class.getResourceAsStream("partitions.json")) {
      return Partitions.fromNode(Node.parse(catalog));
    } catch (IOException failure) {
      throw new UncheckedIOException(failure);
    }
  }

  private static final String REGION = "AWS::Region";
  private static final String FIPS = "AWS::UseFIPS";
  private static final String DUAL_STACK = "AWS::UseDualStack";
  private static final String CUSTOM_URL = "SDK::Endpoint";
  private static final String ARN_REGION = "AWS::S3::UseArnRegion";
  private static final String PROBE_HOST = "example.invalid";
  private static final String PROBE_URL = "https://" + PROBE_HOST;
  private static final String BUCKET_PROBE = "nomoss-route-probe";
  private static final String DIRECTORY_ZONE_PROBE = "test-ab1";
  private static final String DIRECTORY_PROBE = BUCKET_PROBE + "--" + DIRECTORY_ZONE_PROBE + "--x-s3";
  private static final String ACCOUNT_PROBE = "123456789012";

  /**
   * The RouteMode enum names the combinations the client can request. A
   * mode that enables FIPS or dual stack requires its built-in parameter.
   * Smithy evaluates those flags along with the custom URL so services can
   * accept or reject the same combination independently.
   *
   * See refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (Rules engine built-ins)
   * and refs/smithy/docs/source-2.0/aws/rules-engine/built-ins.rst (AWS::UseFIPS and AWS::UseDualStack).
   */
  private enum RouteMode {
    STANDARD("standard"),
    FIPS_ONLY("fips", FIPS),
    DUAL_STACK_ONLY("dualStack", DUAL_STACK),
    FIPS_DUAL_STACK("fipsDualStack", FIPS, DUAL_STACK),
    CUSTOM("custom", CUSTOM_URL),
    CUSTOM_FIPS("customFips", CUSTOM_URL, FIPS),
    CUSTOM_DUAL_STACK("customDualStack", CUSTOM_URL, DUAL_STACK),
    CUSTOM_FIPS_DUAL_STACK("customFipsDualStack", CUSTOM_URL, FIPS, DUAL_STACK);

    private final String key;
    private final Set<String> enabled;

    RouteMode(String key, String... enabled) {
      this.key = key;
      this.enabled = Set.of(enabled);
    }

    boolean usesCustomUrl() {
      return enabled.contains(CUSTOM_URL);
    }

    /**
     * The builtIns method supplies standard defaults and a probe that
     * identifies rules that accept a custom URL unchanged.
     */
    Map<String, Value> builtIns(String region, String customUrl) {
      var defaults = Map.of(
          REGION, Value.stringValue(region),
          FIPS, Value.booleanValue(enabled.contains(FIPS)),
          DUAL_STACK, Value.booleanValue(enabled.contains(DUAL_STACK)));

      if (!usesCustomUrl()) {
        return defaults;
      }

      var custom = new HashMap<>(defaults);
      custom.put(CUSTOM_URL, Value.stringValue(customUrl));
      return custom;
    }

    /**
     * The acceptsParameters method verifies the enabled address flags. A
     * rule's acceptance of the custom URL is checked against its result.
     */
    boolean acceptsParameters(Set<String> declared) {
      return enabled.stream()
          .filter(flag -> !flag.equals(CUSTOM_URL))
          .allMatch(declared::contains);
    }
  }

  private record RegionalRoute(String region, ObjectNode address) {}

  private record RouteLocations(ObjectNode address, List<String> locations) {}

  private record RouteAddress(String url, Optional<String> hostPrefix, Optional<Boolean> accountPrefix) {
    RouteAddress(String url) {
      this(url, Optional.empty(), Optional.empty());
    }
  }

  private record RuleArgument(Identifier parameter, String builtIn, Value value) {}

  private record AddressBinding(Map<String, StaticContextParamDefinition> parameters,
      boolean usesInput, String parameter, String member) {}

  private enum ArnRegion { REGIONAL, CROSS_REGION, CROSS_REGION_DISABLED }

  private record ArnProbe(String service, List<String> resource) {
    private static final Map<String, String> VALUES = Map.of(
        "{accessPoint}", "nomoss-access-probe", "{outpost}", "op-695e24d14c4a5f1af",
        "{account}", ACCOUNT_PROBE);

    String value(Partition partition, String region) {
      var path = resource.stream().map(part -> VALUES.getOrDefault(part, part))
          .collect(Collectors.joining("/"));
      return String.join(":", "arn", partition.getId(), service, region, ACCOUNT_PROBE, path);
    }

    String template(String value) {
      for (var entry : VALUES.entrySet()) {
        value = value.replace(entry.getValue(), entry.getKey());
      }
      return value;
    }
  }

  private record RouteContext(Map<Identifier, Value> staticArguments, boolean usesInput,
      String parameter, String probe, boolean pathStyle, Optional<ArnProbe> arn, ArnRegion arnRegion,
      String customUrl) {
    RouteContext(Map<Identifier, Value> arguments, boolean usesInput,
        String parameter, String probe, boolean pathStyle) {
      this(arguments, usesInput, parameter, probe, pathStyle, Optional.empty(), ArnRegion.REGIONAL, PROBE_URL);
    }

    RouteContext(Map<Identifier, Value> arguments, ArnProbe arn, ArnRegion region) {
      this(arguments, false, "Bucket", "", false, Optional.of(arn), region, PROBE_URL);
    }

    RouteContext(Map<Identifier, Value> arguments, String parameter, ArnProbe arn, String customUrl) {
      this(arguments, false, parameter, "", false, Optional.of(arn), ArnRegion.REGIONAL, customUrl);
    }

    String template(String text) {
      if (probe.equals(DIRECTORY_PROBE)) {
        return text.replace(probe, "{member}").replace(DIRECTORY_ZONE_PROBE, "{zone}");
      }

      if (probe.isEmpty()) {
        return arn.map(value -> value.template(text)).orElse(text);
      }

      return text.replace(probe, "{member}");
    }

    String addressTemplate(String url) {
      if (probe.equals(BUCKET_PROBE)) {
        return url.replace(BUCKET_PROBE + ".", "").replace("/" + BUCKET_PROBE, "");
      }

      return template(url);
    }
  }

  /**
   * The routesForMode method combines equal addresses and signing settings
   * across partitions. A location entry can name a region or a partition.
   */
  private static ArrayNode routesForMode(
      EndpointRuleSet rules, String signingName, RouteMode mode, List<Partition> partitions,
      RouteContext context) {
    var grouped = partitions.stream()
        .flatMap(partition -> partitionRoutes(rules, signingName, mode, partition, context).stream())
        .collect(Collectors.groupingBy(
            RouteLocations::address,
            LinkedHashMap::new,
            Collectors.flatMapping(route -> route.locations().stream(), Collectors.toList())));

    return grouped.entrySet().stream()
        .map(entry -> entry.getKey().withMember(
            "locations", entry.getValue().stream().map(Node::from).collect(ArrayNode.collect())))
        .collect(ArrayNode.collect());
  }

  /**
   * The partitionRoutes method publishes a partition ID only if every
   * catalogued region resolves to the same route. A partial match retains
   * individual region names so the client can detect unsupported settings.
   */
  private static List<RouteLocations> partitionRoutes(
      EndpointRuleSet rules, String signingName, RouteMode mode, Partition partition,
      RouteContext context) {
    var regions = partition.getRegions().keySet();
    var grouped = regions.stream()
        .flatMap(region -> evaluateAddress(rules, signingName, mode, partition, region, context).stream()
            .map(address -> new RegionalRoute(region, address)))
        .collect(Collectors.groupingBy(
            RegionalRoute::address,
            LinkedHashMap::new,
            Collectors.mapping(RegionalRoute::region, Collectors.toList())));

    var defaultAddress = grouped.values().stream().mapToInt(List::size).sum() == regions.size()
        ? grouped.entrySet().stream().max(Map.Entry.comparingByValue(
            java.util.Comparator.comparingInt(List::size))).map(Map.Entry::getKey)
        : Optional.<ObjectNode>empty();
    return grouped.entrySet().stream()
        .map(entry -> new RouteLocations(
            entry.getKey(),
            defaultAddress.filter(entry.getKey()::equals).isPresent()
                ? List.of(partition.getId())
                : entry.getValue()))
        .toList();
  }

  /**
   * The ruleArguments method supplies only built-ins declared by the rule.
   * Smithy's evaluator fills in the rule's own parameter defaults.
   */
  private static List<RuleArgument> ruleArguments(
      EndpointRuleSet rules, Map<String, Value> builtIns) {
    return rules.getParameters().toList().stream()
        .flatMap(parameter -> parameter.getBuiltIn().stream()
            .filter(builtIns::containsKey)
            .map(key -> new RuleArgument(parameter.getName(), key, builtIns.get(key))))
        .toList();
  }

  /**
   * The evaluateAddress method keeps headers and signing overrides for a
   * context that resolves independently of the request. Without the Bucket
   * member, for example, CreateBucket selects an S3 Express signing name
   * even when the actual request names a general purpose bucket.
   *
   * See refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (contextParam).
   * @see EndpointValue#getHeaders
   */
  private static Optional<ObjectNode> evaluateAddress(
      EndpointRuleSet rules, String signingName, RouteMode mode, Partition partition, String region,
      RouteContext context) {
    var clientRegion = switch (context.arnRegion()) {
      case REGIONAL -> Optional.of(region);
      default -> partition.getRegions().keySet().stream().filter(value -> !value.equals(region)).findFirst();
    };
    if (clientRegion.isEmpty()) {
      return Optional.empty();
    }

    var builtIns = new HashMap<>(mode.builtIns(clientRegion.orElseThrow(), context.customUrl()));
    if (context.arnRegion() == ArnRegion.CROSS_REGION_DISABLED) {
      builtIns.put(ARN_REGION, Value.booleanValue(false));
    }

    var arguments = ruleArguments(rules, builtIns);
    var declared = arguments.stream().map(RuleArgument::builtIn).collect(Collectors.toSet());
    if (!mode.acceptsParameters(declared)) {
      return Optional.empty();
    }

    var inputs = arguments.stream().collect(Collectors.toMap(
        RuleArgument::parameter, RuleArgument::value, (previous, current) -> current, HashMap::new));
    if (!context.probe().isEmpty()) {
      inputs.put(Identifier.of(context.parameter()), Value.stringValue(context.probe()));
    }
    context.arn().ifPresent(arn -> inputs.put(Identifier.of(context.parameter()),
        Value.stringValue(arn.value(partition, region))));
    if (context.pathStyle()) {
      inputs.put(Identifier.of("ForcePathStyle"), Value.booleanValue(true));
    }
    // Smithy's staticContextParams take precedence over client and built-in values.
    inputs.putAll(context.staticArguments());

    var result = RuleEvaluator.evaluate(rules, inputs);
    if (!(result instanceof EndpointValue address)) {
      return Optional.empty();
    }

    var headers = ObjectNode.builder();
    address.getHeaders().forEach((name, values) -> headers.withMember(name, values.stream()
        .map(context::template).map(Node::from).collect(ArrayNode.collect())));
    var routeHeaders = Optional.of(headers.build()).filter(value -> !value.isEmpty());

    return routeAddress(address.getUrl(), mode, region, context)
        .flatMap(route -> signingProperties(address, signingName, region)
            .filter(signing -> !context.usesInput()
                || (routeHeaders.isEmpty() && signing.getStringMember("signingName").isEmpty()))
            .map(signing -> Node.objectNodeBuilder()
                .withMember("url", route.url())
                .withOptionalMember("headers", routeHeaders)
                .withOptionalMember("hostPrefix", route.hostPrefix().map(Node::from))
                .withOptionalMember("accountPrefix", route.accountPrefix().map(Node::from))
                .build().merge(signing)));
  }

  /**
   * The routeAddress method lets regions share a route when Smithy's URL differs
   * only by the region label. A custom route is available when the rule keeps
   * the configured URL or adds a supported prefix to its host.
   *
   * See refs/smithy/docs/source-2.0/additional-specs/rules-engine/specification.rst (URL field).
   */
  private static Optional<RouteAddress> routeAddress(
      String url, RouteMode mode, String region, RouteContext context) {
    if (!mode.usesCustomUrl()) {
      var template = context.addressTemplate(url.replace("." + region + ".", ".{region}."));
      return Optional.of(new RouteAddress(template));
    }

    if (url.equals(context.customUrl()) || url.startsWith(context.customUrl() + "/")) {
      var template = context.addressTemplate(url.replace(context.customUrl(), "{url}"));
      return Optional.of(new RouteAddress(template));
    }

    return customHostPrefix(url, context.customUrl()).flatMap(prefix -> {
      if (context.probe().equals(ACCOUNT_PROBE) && prefix.equals(ACCOUNT_PROBE + ".")) {
        return Optional.of(new RouteAddress("{url}", Optional.empty(), Optional.of(true)));
      }

      return context.arn()
          .map(arn -> new RouteAddress("{url}", Optional.of(arn.template(prefix)), Optional.empty()));
    });
  }

  /**
   * The customHostPrefix method accepts a modeled change to the hostname alone.
   * The client applies the prefix to its configured URL, so the route cannot
   * also carry a change to the scheme, port, or path.
   *
   * See refs/smithy/docs/source-2.0/additional-specs/rules-engine/standard-library.rst (URL structure).
   * @see URI#getHost()
   */
  private static Optional<String> customHostPrefix(String url, String probeUrl) {
    try {
      var probeHost = new URI(probeUrl).getHost();
      return Optional.ofNullable(new URI(url).getHost())
          .filter(host -> host.endsWith("." + probeHost) && url.equals("https://" + host))
          .map(host -> host.substring(0, host.length() - probeHost.length()));
    } catch (URISyntaxException invalidUrl) {
      return Optional.empty();
    }
  }

  /**
   * S3's zonal address can use either the configured AWS identity or an
   * identity issued for the bucket. The evaluated rule chooses between them.
   *
   * See refs/smithy/docs/source-2.0/aws/rules-engine/auth-schemes.rst (sigv4 authentication scheme validator).
   * See refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (DisableS3ExpressSessionAuth).
   * @see EndpointValue#getProperties
   */
  private static Optional<ObjectNode> signingProperties(
      EndpointValue address, String signingName, String region) {
    var auth = address.getProperties().get("authSchemes");
    if (auth == null) {
      return Optional.of(Node.objectNode());
    }

    return auth.toNode().expectArrayNode().getElements().stream()
        .map(Node::expectObjectNode)
        .filter(scheme -> List.of("sigv4", "sigv4a", "sigv4-s3express")
            .contains(scheme.expectStringMember("name").getValue()))
        .findFirst()
        .map(scheme -> signingOverrides(scheme, signingName, region));
  }

  /**
   * The signingOverrides method preserves the separate Smithy settings for
   * path normalization and percent encoding. A route can share an entry
   * across regions when each request signs in its own region.
   */
  private static ObjectNode signingOverrides(
      ObjectNode scheme, String serviceSigningName, String region) {
    return Node.objectNodeBuilder()
        .withOptionalMember("authScheme", scheme.getStringMember("name")
            .filter(name -> !name.getValue().equals("sigv4")))
        .withOptionalMember("signingRegionSet", scheme.getArrayMember("signingRegionSet"))
        .withOptionalMember("signingName", scheme.getStringMember("signingName")
            .filter(name -> !name.getValue().equals(serviceSigningName)))
        .withOptionalMember("signingRegion", scheme.getStringMember("signingRegion")
            .filter(name -> !name.getValue().equals(region)))
        .withOptionalMember(
            "disableDoubleEncoding", scheme.getBooleanMember("disableDoubleEncoding"))
        .withOptionalMember("disableNormalizePath", scheme.getBooleanMember("disableNormalizePath"))
        .build();
  }

  /**
   * The operationInputRef method supplies a component even when Smithy
   * uses Unit. An operation with no input fields can still require an
   * empty document or carry protocol fields in its request.
   *
   * @see Context#putSynthesizedSchema
   */
  static Schema operationInputRef(Context<? extends Trait> context, OperationShape operation) {
    var input = operation.getInputShape();
    if (input.equals(UnitTypeTrait.UNIT)) {
      var name = context.getService().getContextualName(input);
      var empty = Schema.builder().type("object")
          .additionalProperties(NO_ADDITIONAL_PROPERTIES).build();
      var pointer = context.putSynthesizedSchema(name, empty);
      return Schema.builder().ref(pointer).build();
    }

    return context.createRef(input);
  }

  /**
   * The getProtocols method registers AWS Query and EC2 Query separately
   * because Smithy selects a provider by the exact trait on the service.
   * A provider registered for AWS Query alone cannot convert the EC2 model.
   *
   * @see OpenApiProtocol#getProtocolType
   * @see "refs/smithy/docs/source-2.0/guides/model-translations/converting-to-openapi.rst (protocol)"
   */
  @Override
  public List<OpenApiProtocol<? extends Trait>> getProtocols() {
    return List.of(
        new RpcProtocol<>(AwsJson1_0Trait.class, "application/x-amz-json-1.0"),
        new RpcProtocol<>(AwsJson1_1Trait.class, "application/x-amz-json-1.1"),
        new RpcProtocol<>(Rpcv2CborTrait.class, "application/cbor"),
        new AwsQueryOpenApiProtocol<>(AwsQueryTrait.class, true),
        new AwsQueryOpenApiProtocol<>(Ec2QueryTrait.class, false),
        new AwsRestXmlOpenApiProtocol());
  }

  /** {@inheritDoc} */
  @Override
  public List<OpenApiMapper> getOpenApiMappers() {
    return List.of(new AwsServiceMetadata(), stringDefinitions);
  }

  /** {@inheritDoc} */
  @Override
  public List<JsonSchemaMapper> getJsonSchemaMappers() {
    return List.of(
        new AwsEmptyStructure(), new AwsErrorMetadata(), new AwsRestXmlOpenApiProtocol.XmlMetadata(), stringDefinitions);
  }

  /**
   * Members with the same constrained string schema as their target share
   * a component under the target's service-relative name. Members with
   * different constraints or defaults keep their inline schema.
   *
   * @see JsonSchemaMapper#updateSchema
   * @see ServiceShape#getContextualName
   * @see OpenApiMapper#after
   */
  private static final class AwsStringDefinitions implements JsonSchemaMapper, OpenApiMapper {
    private static final Set<ShapeId> SHARED_STRING_PROTOCOLS =
        Set.of(AwsJson1_0Trait.ID, AwsJson1_1Trait.ID, AwsQueryTrait.ID);

    private final Map<String, Schema> definitions = new TreeMap<>();

    @Override
    public byte getOrder() {
      return Byte.MAX_VALUE;
    }

    @Override
    public void updateDefaultSettings(Model model, OpenApiConfig config) {
      definitions.clear();
    }

    @Override
    public Schema.Builder updateSchema(JsonSchemaMapperContext context, Schema.Builder builder) {
      var model = context.getModel();
      var shape = context.getShape();
      var config = context.getConfig();
      var service = model.expectShape(config.getService(), ServiceShape.class);

      var constrainedString = Optional.of(shape)
          .filter(ignored -> SHARED_STRING_PROTOCOLS.stream().anyMatch(service::hasTrait))
          .filter(candidate -> candidate.getMemberTrait(model, LengthTrait.class).isPresent()
              || candidate.getMemberTrait(model, PatternTrait.class).isPresent())
          .map(ignored -> builder.build())
          .filter(schema -> schema.getType().filter("string"::equals).isPresent());

      // Smithy maps the target before applying the member's traits, so the
      // target's definition is available when the member is mapped. See
      // refs/smithy/smithy-jsonschema/src/main/java/software/amazon/smithy/jsonschema/JsonSchemaShapeVisitor.java (memberShape).
      constrainedString
          .filter(ignored -> !shape.isMemberShape() && !Prelude.isPreludeShape(shape))
          .ifPresent(schema -> definitions.put(service.getContextualName(shape), schema));

      return constrainedString.flatMap(schema -> shape.asMemberShape()
          .map(MemberShape::getTarget)
          .map(service::getContextualName)
          .filter(name -> matchesDefinition(name, schema))
          .map(name -> Schema.builder()
              .ref(config.getDefinitionPointer() + "/" + name)
              .description(schema.getDescription().orElse(null))))
          .orElse(builder);
    }

    private boolean matchesDefinition(String name, Schema member) {
      return Optional.ofNullable(definitions.get(name))
          .filter(target -> target.toBuilder().description(null).build()
              .equals(member.toBuilder().description(null).build()))
          .isPresent();
    }

    @Override
    public OpenApi after(Context<? extends Trait> context, OpenApi openapi) {
      var components = openapi.getComponents().toBuilder();
      definitions.forEach(components::putSchema);
      return openapi.toBuilder().components(components.build()).build();
    }
  }

  /**
   * An empty REST XML structure can carry meaning through the presence of
   * its element. S3 uses one to indicate that EventBridge delivery is enabled.
   * Closing the schema lets the XML codec recognize that element as a structure.
   *
   * @see ../../refs/smithy/docs/source-2.0/aws/protocols/aws-xml-serialization.rst.template (structure serialization)
   * @see JsonSchemaMapper#updateSchema
   */
  private static final class AwsEmptyStructure implements JsonSchemaMapper {
    /** {@inheritDoc} */
    @Override
    public Schema.Builder updateSchema(JsonSchemaMapperContext context, Schema.Builder builder) {
      var shape = context.getShape();
      if (!shape.isStructureShape() || !shape.members().isEmpty()) {
        return builder;
      }

      if (shape.hasTrait(InputTrait.class)) {
        return builder.additionalProperties(NO_ADDITIONAL_PROPERTIES);
      }

      var service = context.getModel().expectShape(context.getConfig().getService());
      if (service.hasTrait(RestXmlTrait.ID) && !shape.hasTrait(ErrorTrait.ID)) {
        return builder.additionalProperties(Schema.fromNode(Node.from(false)));
      }

      return builder;
    }
  }

  /**
   * AWS JSON identifies a call by X-Amz-Target. Smithy RPC v2 places both
   * shape names in the path and identifies the encoding in Smithy-Protocol.
   * Both protocols send a single structure as the buffered request body.
   *
   * @see "AWS JSON 1.0 and 1.1, Identification for claiming"
   * @see "refs/smithy/docs/source-2.0/additional-specs/protocols/smithy-rpc-v2-cbor.rst (Request serialization)"
   */
  public static final class RpcProtocol<P extends Trait> implements OpenApiProtocol<P> {
    private final Class<P> protocolType;
    private final String contentType;

    private RpcProtocol(Class<P> protocolType, String contentType) {
      this.protocolType = protocolType;
      this.contentType = contentType;
    }

    /** {@inheritDoc} */
    @Override
    public Class<P> getProtocolType() {
      return protocolType;
    }

    /**
     * The updateDefaultSettings method uses the AWS JSON default timestamp
     * format and keeps integral shapes distinct from fractional numbers.
     *
     * @see "AWS JSON 1.0, Shape serialization"
     */
    @Override
    public void updateDefaultSettings(Model model, OpenApiConfig config) {
      config.setDefaultTimestampFormat(TimestampFormatTrait.Format.EPOCH_SECONDS);
      config.setUseIntegerType(true);
    }

    /** {@inheritDoc} */
    @Override
    public String getOperationUri(Context<P> context, OperationShape operation) {
      return context.getProtocolTrait() instanceof Rpcv2CborTrait
          ? "/service/" + context.getService().getId().getName() + "/operation/" + operation.getId().getName()
          : "/";
    }

    /** {@inheritDoc} */
    @Override
    public String getOperationMethod(Context<P> context, OperationShape operation) {
      return "POST";
    }

    /**
     * The createOperation method describes the target header and JSON body
     * together, so two operations that share the HTTP path can still have
     * distinct input and response schemas.
     */
    @Override
    public Optional<Operation> createOperation(
        Context<P> context, OperationShape operation) {
      var events = EventStreamIndex.of(context.getModel()).getOutputInfo(operation);
      var description = OperationObject.builder()
          .operationId(operation.getId().getName())
          .requestBody(requestBody(context, operation))
          .putResponse("200", successResponse(context, operation, events));

      var parameters = context.getProtocolTrait() instanceof Rpcv2CborTrait
          ? List.of(header("Smithy-Protocol", "rpc-v2-cbor"), header("Accept", contentType))
          : List.of(header("X-Amz-Target", context.getService().getId().getName() + "." + operation.getId().getName()));
      parameters.forEach(description::addParameter);

      events.ifPresent(info -> {
        if (info.hasInitialMessage()) {
          throw new IllegalArgumentException("Initial event response is unsupported for " + operation.getId());
        }

        description.putExtension("x-aws-event-stream", eventStreamMetadata(context, info));
      });
      addModeledResponses(context, operation, description);

      var method = getOperationMethod(context, operation);
      var uri = getOperationUri(context, operation);
      return Optional.of(Operation.create(method, uri, description));
    }

    private static ParameterObject header(String name, String value) {
      var schema = Schema.builder().type("string").enumValues(List.of(value)).build();

      return ParameterObject.builder()
          .name(name)
          .in("header")
          .required(true)
          .schema(schema)
          .build();
    }

    /**
     * The requestBody method requires a JSON document even when the
     * operation has no input members.
     *
     * @see "AWS JSON 1.0, Empty body serialization"
     */
    private RequestBodyObject requestBody(Context<P> context, OperationShape operation) {
      var inputSchema = operationInputRef(context, operation);
      var content = MediaTypeObject.builder().schema(inputSchema).build();

      return RequestBodyObject.builder().required(true).putContent(contentType, content).build();
    }

    /**
     * The successResponse method leaves the body schema absent when the
     * operation has no output members. The generated client can then
     * accept a successful reply with an empty body.
     *
     * @see "AWS JSON 1.0, Empty body serialization"
     */
    private ResponseObject successResponse(
        Context<P> context, OperationShape operation, Optional<EventStreamInfo> events) {
      if (events.isPresent()) {
        return ResponseObject.builder()
            .description("Successful operation response")
            .putContent("application/vnd.amazon.eventstream", MediaTypeObject.builder()
                .schema(Schema.builder().type("string").format("binary").build())
                .build())
            .build();
      }

      var content = Optional.of(operation.getOutputShape())
          .filter(id -> !id.equals(UnitTypeTrait.UNIT))
          .map(id -> context.getModel().expectShape(id, StructureShape.class))
          .filter(output -> context.getProtocolTrait() instanceof Rpcv2CborTrait || !output.members().isEmpty())
          .map(context::createRef)
          .map(schema -> MediaTypeObject.builder().schema(schema).build())
          .map(media -> Map.of(contentType, media))
          .orElseGet(Map::of);

      return ResponseObject.builder()
          .description("Successful operation response")
          .content(content)
          .build();
    }

    /**
     * The addModeledResponses method keeps every modeled error for a status.
     * OpenAPI has a single response per status, even when AWS can return
     * several different error types for it.
     *
     * @see OperationIndex#getErrors
     */
    private void addModeledResponses(
        Context<P> context,
        OperationShape operation,
        OperationObject.Builder description) {
      var errorsByStatus = OperationIndex.of(context.getModel()).getErrors(operation).stream()
          .collect(Collectors.groupingBy(
              error -> getOperationResponseStatusCode(context, error),
              TreeMap::new,
              Collectors.mapping(context::createRef, Collectors.toList())));

      errorsByStatus.forEach(
          (status, errors) -> description.putResponse(status, errorResponse(errors)));
    }

    /**
     * The errorResponse method uses a direct schema reference for one error
     * and an OpenAPI anyOf when the status can carry multiple shapes.
     */
    private ResponseObject errorResponse(List<Schema> errors) {
      var schema = errors.size() == 1 ? errors.get(0) : Schema.builder().anyOf(errors).build();
      var content = MediaTypeObject.builder().schema(schema).build();

      return ResponseObject.builder()
          .description("Modeled AWS failure")
          .putContent(contentType, content)
          .build();
    }
  }

  /**
   * AWS event headers name the union member that supplies the payload schema.
   * A service can require HTTP/2 for the event response while ordinary requests
   * use HTTP/1.1.
   *
   * See refs/smithy/docs/source-2.0/spec/streaming.rst (Client behavior) and
   * refs/smithy/docs/source-2.0/aws/protocols/aws-json-1_1-protocol.rst (eventStreamHttp).
   * @see EventStreamInfo#getEvents
   * @see AwsProtocolTrait#getEventStreamHttp
   */
  static ObjectNode eventStreamMetadata(Context<? extends Trait> context, EventStreamInfo info) {
    if (!(context.getProtocolTrait() instanceof AwsProtocolTrait protocol)) {
      throw new IllegalArgumentException("AWS event streams require an AWS protocol");
    }
    var events = info.getEvents().entrySet().stream()
        .sorted(Map.Entry.comparingByKey())
        .collect(ObjectNode.collectStringKeys(
            Map.Entry::getKey, event -> context.createRef(event.getValue()).toNode()));

    var http2 = Stream.of(protocol.getEventStreamHttp(), protocol.getHttp())
        .filter(versions -> !versions.isEmpty())
        .findFirst()
        .map(versions -> versions.stream().filter(List.of("http/1.1", "h2")::contains).findFirst()
            .orElseThrow(() -> new IllegalArgumentException("Unsupported event stream HTTP versions " + versions)))
        .filter("h2"::equals);

    return Node.objectNodeBuilder()
        .withMember("events", events)
        .withOptionalMember("httpVersion", http2.map(Node::from))
        .build();
  }

  /**
   * The HTTP transport needs the wire header name to select the checksum
   * algorithm. A required checksum without an algorithm member uses Content-MD5.
   * An optional checksum is computed when the caller selects an algorithm.
   *
   * @see ../../refs/smithy/docs/source-2.0/aws/aws-core.rst (HTTP request checksums)
   * @see HttpChecksumTrait#getRequestAlgorithmMember
   * @see HttpBindingIndex#getRequestBindings
   */
  static Optional<ObjectNode> requestChecksum(
      OperationShape operation, Collection<HttpBinding> bindings) {
    var trait = operation.getTrait(HttpChecksumTrait.class);
    var required = trait.map(HttpChecksumTrait::isRequestChecksumRequired)
        .orElseGet(() -> operation.hasTrait(HttpChecksumRequiredTrait.class));
    var algorithm = trait.flatMap(HttpChecksumTrait::getRequestAlgorithmMember)
        .map(member -> bindings.stream()
            .filter(binding -> binding.getLocation() == HttpBinding.Location.HEADER
                && binding.getMemberName().equals(member))
            .findFirst()
            .orElseThrow()
            .getLocationName());

    if (!required && algorithm.isEmpty()) {
      return Optional.empty();
    }

    var checksum = ObjectNode.objectNodeBuilder()
        .withOptionalMember("algorithmHeader", algorithm.map(Node::from));
    if (!required) {
      checksum.withMember("whenSpecified", true);
    }

    return Optional.of(checksum.build());
  }

  /**
   * The AwsServiceMetadata mapper lets the TypeScript generator keep
   * transport traits beside the operation schemas. In REST JSON, it
   * retains the relationship between modeled members and their wire names.
   *
   * @see OpenApiMapper
   */
  public static final class AwsServiceMetadata implements OpenApiMapper {
    /**
     * The before mapper supplies the signing name and protocol traits
     * required across the service. An AWS Query projection requires its
     * service's XML namespace.
     */
    @Override
    public void before(Context<? extends Trait> context, OpenApi.Builder builder) {
      var service = context.getService();
      var protocol = context.getProtocolTrait();
      var signingName = service.getTrait(SigV4Trait.class).map(SigV4Trait::getName);
      var bearer = signingName.isEmpty()
          ? Optional.of(service.expectTrait(HttpBearerAuthTrait.class)).map(auth -> Node.from("httpBearerAuth"))
          : Optional.<Node>empty();
      var queryCompatible = service.getTrait(AwsQueryCompatibleTrait.class)
          .map(trait -> Node.from(true));
      var restXml = Optional.of(protocol).filter(RestXmlTrait.class::isInstance);

      var metadata = Node.objectNodeBuilder()
          .withMember("service", service.getId().toString())
          .withMember("version", service.getVersion())
          .withMember("protocol", protocol.toShapeId().getName())
          .withOptionalMember("signingName", signingName.map(Node::from))
          .withOptionalMember("authScheme", bearer)
          .withOptionalMember("awsQueryCompatible", queryCompatible)
          .withOptionalMember("xmlNamespace", xmlNamespace(service, protocol))
          .withOptionalMember("restXml", restXml)
          .build();

      builder.putExtension("x-aws-service", metadata);
    }

    /**
     * The xmlNamespace method records the modeled namespace for REST XML
     * and both Query protocols. AWS Query projection fails if its service
     * supplies no namespace. The EC2 Query trait requires a namespace on
     * the service model itself.
     *
     * @see "refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (ec2Query trait and Response serialization)"
     */
    private static Optional<Node> xmlNamespace(ServiceShape service, Trait protocol) {
      if (!(protocol instanceof RestXmlTrait || protocol instanceof AwsQueryTrait || protocol instanceof Ec2QueryTrait)) {
        return Optional.empty();
      }

      var namespace = service.getTrait(XmlNamespaceTrait.class);
      if (protocol instanceof AwsQueryTrait && namespace.isEmpty()) {
        throw new IllegalArgumentException(
            service.getId() + " requires an XML namespace for AWS Query");
      }

      return namespace.map(XmlNamespaceTrait::getUri).map(Node::from);
    }

    /**
     * Continuation tokens can inherit their member names from the service.
     * Resolve them through PaginatedIndex#getPaginationInfo so the client can
     * copy the reply token into the next request. See refs/smithy/docs/source-2.0/spec/behavior-traits.rst
     * (paginated trait) and smithy-jsonschema JsonSchemaConverter#toPropertyName.
     */
    @Override
    public OperationObject updateOperation(
        Context<? extends Trait> context,
        OperationShape shape,
        OperationObject operation,
        String method,
        String path) {
      var restJson = context.getProtocolTrait() instanceof RestJson1Trait;
      var input = context.getModel().expectShape(shape.getInputShape(), StructureShape.class);
      var converter = context.getJsonSchemaConverter();

      var result = operation.toBuilder()
          .putExtension("x-aws-idempotency-tokens", tokenNames(converter, input));

      // Lex RecognizeUtterance still requires SigV4 credentials when the caller
      // supplies buffered audio. Shape#getTrait carries the payload exemption
      // independently of OpenAPI security (refs/smithy/docs/source-2.0/aws/aws-auth.rst,
      // aws.auth#unsignedPayload).
      shape.getTrait(UnsignedPayloadTrait.class)
          .ifPresent(trait -> result.putExtension("x-aws-unsigned-payload", Node.from(true)));

      if (shape.hasTrait(PaginatedTrait.ID)) {
        var pagination = PaginatedIndex.of(context.getModel())
            .getPaginationInfo(context.getService(), shape)
            .orElseThrow(() -> new IllegalArgumentException("Invalid pagination for " + shape.getId()));

        var outputToken = pagination.getOutputTokenMemberPath().stream()
            .map(converter::toPropertyName)
            .collect(Collectors.joining("."));

        result.putExtension("x-aws-pagination", Node.objectNode()
            .withMember("inputToken", converter.toPropertyName(pagination.getInputTokenMember()))
            .withMember("outputToken", outputToken));
      }

      if (restJson) {
        addRestJsonMetadata(context, shape, result);
      }

      return result.build();
    }

    /**
     * The tokenNames method uses the name the request schema encodes.
     * A REST JSON jsonName override must match the field the client
     * inspects before supplying a missing token.
     *
     * @see JsonSchemaConverter#toPropertyName
     */
    private static ArrayNode tokenNames(JsonSchemaConverter converter, StructureShape input) {
      return input.members().stream()
          .filter(member -> member.hasTrait(IdempotencyTokenTrait.ID))
          .map(converter::toPropertyName)
          .map(Node::from)
          .collect(ArrayNode.collect());
    }

    /**
     * The addRestJsonMetadata method lets the emitter validate the caller's
     * input as one object even though OpenAPI describes the body and parameters
     * separately. Smithy permits one {@code httpPayload} member per input. A
     * structured payload takes the entire JSON body. A buffered blob
     * supplies the bytes directly and uses the binary request metadata.
     *
     * @see HttpBindingIndex#getRequestBindings
     * @see "refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload)"
     */
    private static void addRestJsonMetadata(
        Context<? extends Trait> context, OperationShape shape, OperationObject.Builder result) {
      var model = context.getModel();
      var index = HttpBindingIndex.of(model);
      var converter = context.getJsonSchemaConverter();

      Predicate<HttpBinding> isPayload = binding -> binding.getLocation() == HttpBinding.Location.PAYLOAD;
      // Medical Imaging sends the selected MetadataUpdates variant as a
      // JSON object. Only streaming unions require event framing.
      // See refs/smithy/docs/source-2.0/aws/protocols/aws-restjson1-protocol.rst (union).
      Predicate<HttpBinding> isStructured = binding -> {
        var target = model.expectShape(binding.getMember().getTarget());
        return target.isStructureShape() || target.isDocumentShape()
            || (target.isUnionShape() && !target.hasTrait(StreamingTrait.ID));
      };
      Predicate<HttpBinding> isText = binding ->
          model.expectShape(binding.getMember().getTarget()).isStringShape();
      var isBinaryPayload = isPayload.and(isStructured.or(isText).negate());

      var requestBindings = index.getRequestBindings(shape).values();
      var bindings = requestBindings.stream()
          .collect(Collectors.partitioningBy(isBinaryPayload));

      var fields = bindings.get(false).stream()
          .collect(ObjectNode.collectStringKeys(
              binding -> converter.toPropertyName(binding.getMember()),
              binding -> restJsonBinding(shape, binding, isPayload.and(isText).test(binding))));

      var payload = bindings.get(true).stream()
          .findFirst()
          .map(HttpBinding::getMember)
          .map(member -> restJsonBinaryRequest(
              model, index, shape, member, converter.toPropertyName(member)));

      var errors = OperationIndex.of(model).getErrors(shape).stream()
          .map(context::createRef)
          .collect(ArrayNode.collect());

      result.putExtension("x-aws-input", operationInputRef(context, shape).toNode())
          .putExtension("x-aws-errors", errors)
          .putExtension("x-aws-http-bindings", fields);

      // REST JSON sends the initial response fields in HTTP headers and status.
      // See refs/smithy/docs/source-2.0/aws/amazon-eventstream.rst (Initial Message Events).
      var events = EventStreamIndex.of(model).getOutputInfo(shape);
      events.ifPresent(info -> result.putExtension("x-aws-event-stream",
          eventStreamMetadata(context, info)));

      payload.ifPresent(metadata -> result.putExtension("x-aws-binary-request", metadata));
      shape.getTrait(HttpChecksumTrait.class).ifPresent(trait ->
          requestChecksum(shape, requestBindings)
              .ifPresent(checksum -> result.putExtension("x-aws-request-checksum", checksum)));
      restJsonResponse(context, index, shape, events.isPresent())
          .ifPresent(metadata -> result.putExtension("x-aws-rest-response", metadata));
    }

    /**
     * The restJsonBinaryRequest method retains the media type the service
     * expects for a payload. An event stream requires message framing.
     * A streaming blob can send bytes without that framing.
     *
     * @see "refs/smithy/docs/source-2.0/aws/protocols/aws-restjson1-protocol.rst (Content-Type)"
     * @see HttpBindingIndex#determineRequestContentType
     * @see EventStreamIndex#getInputInfo
     */
    private static ObjectNode restJsonBinaryRequest(
        Model model, HttpBindingIndex index, OperationShape operation, MemberShape member, String name) {
      var target = model.expectShape(member.getTarget());
      var events = EventStreamIndex.of(model).getInputInfo(operation);
      if (!target.isBlobShape() && events.isEmpty()) {
        throw new IllegalArgumentException(
            operation.getId() + " requires a REST JSON payload codec for " + target.getType());
      }

      var contentType = index.determineRequestContentType(
          operation, "application/json", events.isPresent() ? "application/vnd.amazon.eventstream" : null)
          .orElseThrow();

      return Node.objectNode()
          .withMember("member", name)
          .withMember("contentType", contentType)
          .withMember("streaming", target.hasTrait(StreamingTrait.ID))
          .withOptionalMember("eventStream", events.map(info -> Node.from(true)))
          .withMember("required", member.hasTrait(RequiredTrait.ID));
    }

    /**
     * The restJsonResponse method gives the caller access to the headers
     * before it reads a streamed payload such as a CodeArtifact package file.
     * The output binding identifies the body member for both byte and event
     * streams, while Smithy gives event frames their own media type.
     *
     * @see "refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpPayload, httpHeader, and httpResponseCode)"
     * @see "refs/smithy/docs/source-2.0/spec/streaming.rst (Data streams)"
     * @see HttpBindingIndex#determineResponseContentType
     */
    private static Optional<ObjectNode> restJsonResponse(
        Context<? extends Trait> context, HttpBindingIndex index, OperationShape operation, boolean eventStream) {
      var converter = context.getJsonSchemaConverter();
      var payload = index.getResponseBindings(operation, HttpBinding.Location.PAYLOAD).stream()
          .findFirst()
          .map(HttpBinding::getMember)
          .flatMap(member -> {
            var target = context.getModel().expectShape(member.getTarget());
            if (!eventStream && !target.isBlobShape() && !target.isStringShape() && !target.isDocumentShape()) {
              return Optional.empty();
            }
            var streamingBlob = target.isBlobShape() && target.hasTrait(StreamingTrait.ID);
            return Optional.of(Node.objectNodeBuilder()
                .withMember("member", converter.toPropertyName(member))
                .withOptionalMember("document", Optional.of(true).filter(value -> target.isDocumentShape()).map(Node::from))
                .withOptionalMember("text", Optional.of(true).filter(value -> target.isStringShape()).map(Node::from))
                .withMember("contentType", index.determineResponseContentType(operation, "application/json",
                    eventStream ? "application/vnd.amazon.eventstream" : null).orElseThrow())
                .withOptionalMember("streaming", Optional.of(true).filter(value -> streamingBlob).map(Node::from))
                .withOptionalMember("required", Optional.of(true)
                    .filter(value -> member.hasTrait(RequiredTrait.ID)).map(Node::from))
                .build());
          });

      var prefix = index.getResponseBindings(operation, HttpBinding.Location.PREFIX_HEADERS).stream()
          .findFirst().map(binding -> Node.objectNode()
              .withMember("member", converter.toPropertyName(binding.getMember()))
              .withMember("name", binding.getLocationName()));
      if (prefix.isPresent() && payload.flatMap(body -> body.getBooleanMember("text")).isEmpty()) {
        throw new IllegalArgumentException(operation.getId() + " requires a prefix header response codec");
      }
      var status = index.getResponseBindings(operation, HttpBinding.Location.RESPONSE_CODE)
          .stream()
          .findFirst()
          .map(binding -> Node.from(converter.toPropertyName(binding.getMember())));
      if (payload.isEmpty() && status.isEmpty()) {
        return Optional.empty();
      }

      // Customer Profiles sends JSON beside the HTTP status. Only a response
      // with neither a payload nor document fields can skip body decoding.
      // See HttpBindingIndex#getResponseBindings and refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpResponseCode).
      var statusOnly = status.filter(ignored -> payload.isEmpty()
          && index.getResponseBindings(operation, HttpBinding.Location.DOCUMENT).isEmpty());

      var headers = index.getResponseBindings(operation, HttpBinding.Location.HEADER).stream()
          .collect(ObjectNode.collectStringKeys(
              header -> converter.toPropertyName(header.getMember()),
              header -> Node.from(header.getLocationName().toLowerCase(Locale.ROOT))));
      if (payload.isEmpty() && statusOnly.isEmpty() && !headers.getMembers().isEmpty()) {
        throw new IllegalArgumentException(
            operation.getId() + " requires a REST JSON codec for a status response with headers");
      }
      var output = context.createRef(operation.getOutputShape()).toNode();

      return Optional.of(Node.objectNodeBuilder()
          .withMember("output", output)
          .withOptionalMember("payload", payload)
          .withOptionalMember("prefixHeaders", prefix)
          .withMember("headers", headers)
          .withOptionalMember("status", status)
          .withOptionalMember("statusOnly", statusOnly.map(ignored -> Node.from(true)))
          .build());
    }

    /**
     * The restJsonBinding method lets the emitter distinguish query map entries
     * from named parameters. In API Gateway GetExport, each key in
     * {@code parameters}, such as {@code extensions}, is an HTTP query name.
     *
     * @see "refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpQueryParams)"
     * @see HttpBindingIndex#getRequestBindings
     */
    private static ObjectNode restJsonBinding(OperationShape shape, HttpBinding binding, boolean text) {
      return switch (binding.getLocation()) {
        case LABEL, QUERY, QUERY_PARAMS, HEADER, PREFIX_HEADERS, DOCUMENT, PAYLOAD -> Node.objectNode()
            .withMember("location", binding.getLocation().toString())
            .withOptionalMember("text", Optional.of(true).filter(value -> text).map(Node::from))
            .withMember("name", binding.getLocationName());
        default -> throw new IllegalArgumentException(
            shape.getId() + " uses an unsupported REST JSON binding: " + binding.getLocation());
      };
    }
  }

  /**
   * The AwsErrorMetadata mapper lets the generated client match a wire
   * error code to its schema even when a Query trait changes the code or
   * HTTP status from its ordinary Smithy value.
   *
   * @see JsonSchemaMapper#updateSchema
   */
  public static final class AwsErrorMetadata implements JsonSchemaMapper {
    /** {@inheritDoc} */
    @Override
    public Schema.Builder updateSchema(JsonSchemaMapperContext context, Schema.Builder builder) {
      var error = context.getShape().getTrait(ErrorTrait.class);

      return error.map(trait -> builder.putExtension("x-aws-error", metadata(context)))
          .orElse(builder);
    }

    /**
     * A Query response can identify an error by a code that differs from its
     * shape name. Preserve that code and the retryable trait for the client;
     * the response supplies the HTTP status. See refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst
     * (awsQueryError trait) and refs/smithy/docs/source-2.0/spec/behavior-traits.rst (retryable trait).
     */
    private static ObjectNode metadata(JsonSchemaMapperContext context) {
      var shape = context.getShape();
      var query = shape.getTrait(AwsQueryErrorTrait.class);
      var code = query.map(AwsQueryErrorTrait::getCode).map(Node::from);
      var retryable = shape.getTrait(RetryableTrait.class)
          .map(Trait::toNode)
          .orElse(Node.nullNode());

      return Node.objectNodeBuilder()
          .withMember("name", shape.getId().getName())
          .withMember("retryable", retryable)
          .withOptionalMember("code", code)
          .build();
    }
  }
}
