import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.util.Collection;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.TreeMap;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import software.amazon.smithy.aws.traits.auth.SigV4Trait;
import software.amazon.smithy.aws.traits.protocols.AwsJson1_0Trait;
import software.amazon.smithy.aws.traits.protocols.AwsJson1_1Trait;
import software.amazon.smithy.aws.traits.protocols.AwsQueryCompatibleTrait;
import software.amazon.smithy.aws.traits.protocols.AwsQueryErrorTrait;
import software.amazon.smithy.aws.traits.protocols.AwsQueryTrait;
import software.amazon.smithy.aws.traits.protocols.RestJson1Trait;
import software.amazon.smithy.aws.traits.protocols.RestXmlTrait;
import software.amazon.smithy.jsonschema.JsonSchemaConfig;
import software.amazon.smithy.jsonschema.JsonSchemaConverter;
import software.amazon.smithy.jsonschema.JsonSchemaMapper;
import software.amazon.smithy.jsonschema.JsonSchemaMapperContext;
import software.amazon.smithy.jsonschema.Schema;
import software.amazon.smithy.model.Model;
import software.amazon.smithy.model.knowledge.HttpBinding;
import software.amazon.smithy.model.knowledge.HttpBindingIndex;
import software.amazon.smithy.model.knowledge.PaginatedIndex;
import software.amazon.smithy.model.knowledge.OperationIndex;
import software.amazon.smithy.model.neighbor.Walker;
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
import software.amazon.smithy.model.traits.IdempotencyTokenTrait;
import software.amazon.smithy.model.traits.InputTrait;
import software.amazon.smithy.model.traits.LengthTrait;
import software.amazon.smithy.model.traits.PaginatedTrait;
import software.amazon.smithy.model.traits.PatternTrait;
import software.amazon.smithy.model.traits.RetryableTrait;
import software.amazon.smithy.model.traits.TimestampFormatTrait;
import software.amazon.smithy.model.traits.Trait;
import software.amazon.smithy.model.traits.UnitTypeTrait;
import software.amazon.smithy.model.traits.XmlAttributeTrait;
import software.amazon.smithy.model.traits.XmlFlattenedTrait;
import software.amazon.smithy.model.traits.XmlNameTrait;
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
  private final AwsJsonValidators validators = new AwsJsonValidators();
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
    var signingName = service.expectTrait(SigV4Trait.class).getName();
    var partitions = readPartitions().getPartitions();
    var contextIndex = ContextIndex.of(model);

    var operationsByContext =
        new LinkedHashMap<Map<String, StaticContextParamDefinition>, ArrayNode.Builder>();
    for (var operationId : operations) {
      var operation = model.expectShape(operationId);
      var parameters = contextIndex.getStaticContextParams(operation)
          .map(StaticContextParamsTrait::getParameters)
          .orElse(Map.of());

      var operationNames = operationsByContext.computeIfAbsent(
          parameters, ignored -> ArrayNode.builder());
      operationNames.withValue(operationId.getName());
    }

    var sharedContext = operationsByContext.size() == 1;
    var groupedRoutes = ArrayNode.builder();
    for (var context : operationsByContext.entrySet()) {
      var arguments = new HashMap<Identifier, Value>();
      context.getKey().forEach((name, parameter) ->
          arguments.put(Identifier.of(name), Value.fromNode(parameter.getValue())));

      var routesByMode = ObjectNode.builder();
      for (var mode : RouteMode.values()) {
        var modeRoutes = routesForMode(ruleSet, signingName, mode, partitions, arguments);
        routesByMode.withMember(mode.key, modeRoutes);
      }

      var routes = routesByMode.build();
      if (sharedContext) {
        return routes;
      }

      var routeGroup = Node.objectNode()
          .withMember("operations", context.getValue().build())
          .withMember("routes", routes);
      groupedRoutes.withValue(routeGroup);
    }

    return groupedRoutes.build();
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
  private static final String PROBE_URL = "https://example.invalid";

  /**
   * The RouteMode enum names the combinations the client can request. A
   * mode that enables FIPS or dual stack requires its built-in parameter;
   * otherwise evaluation would describe a different mode.
   */
  private enum RouteMode {
    STANDARD("standard"),
    FIPS_ONLY("fips", FIPS),
    DUAL_STACK_ONLY("dualStack", DUAL_STACK),
    FIPS_DUAL_STACK("fipsDualStack", FIPS, DUAL_STACK),
    CUSTOM("custom", CUSTOM_URL);

    private final String key;
    private final Set<String> enabled;

    RouteMode(String key, String... enabled) {
      this.key = key;
      this.enabled = Set.of(enabled);
    }

    /**
     * The builtIns method supplies standard defaults and a probe that
     * identifies rules that accept a custom URL unchanged.
     */
    Map<String, Value> builtIns(String region) {
      var defaults = Map.of(
          REGION, Value.stringValue(region),
          FIPS, Value.booleanValue(enabled.contains(FIPS)),
          DUAL_STACK, Value.booleanValue(enabled.contains(DUAL_STACK)));

      if (this != CUSTOM) {
        return defaults;
      }

      var custom = new HashMap<>(defaults);
      custom.put(CUSTOM_URL, Value.stringValue(PROBE_URL));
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

  private record RuleArgument(Identifier parameter, String builtIn, Value value) {}

  /**
   * The routesForMode method combines equal addresses and signing settings
   * across partitions. A location entry can name a region or a partition.
   */
  private static ArrayNode routesForMode(
      EndpointRuleSet rules, String signingName, RouteMode mode, List<Partition> partitions,
      Map<Identifier, Value> arguments) {
    var grouped = partitions.stream()
        .flatMap(partition -> partitionRoutes(rules, signingName, mode, partition, arguments).stream())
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
      Map<Identifier, Value> arguments) {
    var regions = partition.getRegions().keySet();
    var grouped = regions.stream()
        .flatMap(region -> evaluateAddress(rules, signingName, mode, region, arguments).stream()
            .map(address -> new RegionalRoute(region, address)))
        .collect(Collectors.groupingBy(
            RegionalRoute::address,
            LinkedHashMap::new,
            Collectors.mapping(RegionalRoute::region, Collectors.toList())));

    return grouped.entrySet().stream()
        .map(entry -> new RouteLocations(
            entry.getKey(),
            entry.getValue().size() == regions.size()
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
   * The evaluateAddress method records results the current transport and
   * signer can reproduce. A result with rule-specific headers or an
   * unsupported signing scheme cannot become a regional route.
   */
  private static Optional<ObjectNode> evaluateAddress(
      EndpointRuleSet rules, String signingName, RouteMode mode, String region,
      Map<Identifier, Value> staticArguments) {
    var arguments = ruleArguments(rules, mode.builtIns(region));
    var declared = arguments.stream().map(RuleArgument::builtIn).collect(Collectors.toSet());
    if (!mode.acceptsParameters(declared)) {
      return Optional.empty();
    }

    var inputs = arguments.stream().collect(Collectors.toMap(
        RuleArgument::parameter, RuleArgument::value, (previous, current) -> current, HashMap::new));
    // Smithy's staticContextParams take precedence over client and built-in values.
    inputs.putAll(staticArguments);

    var result = RuleEvaluator.evaluate(rules, inputs);
    if (!(result instanceof EndpointValue address) || !address.getHeaders().isEmpty()) {
      return Optional.empty();
    }

    var url = routeUrl(address, mode, region);
    if (url.isEmpty()) {
      return Optional.empty();
    }

    var regionalAddress = Node.objectNode().withMember("url", url.orElseThrow());
    return signingProperties(address, signingName).map(regionalAddress::merge);
  }

  /**
   * The routeUrl method keeps a custom route only when the rule returns
   * the probe URL unchanged. A regional template can share one address
   * across regions whose hostnames differ only by the region label.
   */
  private static Optional<String> routeUrl(EndpointValue address, RouteMode mode, String region) {
    var url = address.getUrl();

    if (mode == RouteMode.CUSTOM) {
      return Optional.of(url).filter(PROBE_URL::equals).map(probe -> "{url}");
    }

    return Optional.of(url.replace("." + region + ".", ".{region}."));
  }

  /**
   * The signingProperties method accepts the first advertised scheme when
   * it matches the client's SigV4 signer. An omitted authSchemes property
   * leaves the service's default signing settings in place.
   */
  private static Optional<ObjectNode> signingProperties(EndpointValue address, String signingName) {
    var auth = address.getProperties().get("authSchemes");
    if (auth == null) {
      return Optional.of(Node.objectNode());
    }

    return auth.toNode().expectArrayNode().getElements().stream()
        .findFirst()
        .map(Node::expectObjectNode)
        .filter(scheme -> acceptsSigningScheme(scheme, signingName))
        .map(AwsJsonOpenApiExtension::signingOverrides);
  }

  /**
   * The acceptsSigningScheme method checks that the scheme can use the
   * signing name shared by the generated service. A different name would
   * require the transport to sign with per-route settings it does not carry.
   */
  private static boolean acceptsSigningScheme(ObjectNode scheme, String signingName) {
    return scheme.expectStringMember("name").getValue().equals("sigv4")
        && scheme.getStringMemberOrDefault("signingName", signingName).equals(signingName);
  }

  /**
   * The signingOverrides method retains explicit signing region and path
   * rules so a caller need not infer them from the resolved hostname.
   */
  private static ObjectNode signingOverrides(ObjectNode scheme) {
    return Node.objectNodeBuilder()
        .withOptionalMember("signingRegion", scheme.getStringMember("signingRegion"))
        .withOptionalMember(
            "disableDoubleEncoding", scheme.getBooleanMember("disableDoubleEncoding"))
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

  /** {@inheritDoc} */
  @Override
  public List<OpenApiProtocol<? extends Trait>> getProtocols() {
    return List.of(
        new AwsJsonProtocol<>(AwsJson1_0Trait.class, "application/x-amz-json-1.0"),
        new AwsJsonProtocol<>(AwsJson1_1Trait.class, "application/x-amz-json-1.1"),
        new AwsQueryOpenApiProtocol(),
        new AwsRestXmlOpenApiProtocol());
  }

  /** {@inheritDoc} */
  @Override
  public List<OpenApiMapper> getOpenApiMappers() {
    return List.of(new AwsServiceMetadata(), validators);
  }

  /** {@inheritDoc} */
  @Override
  public List<JsonSchemaMapper> getJsonSchemaMappers() {
    return List.of(
        new AwsEmptyInput(), new AwsErrorMetadata(), new AwsRestXmlOpenApiProtocol.XmlMetadata(), validators);
  }

  /**
   * The AwsJsonValidators mapper lets separate operation documents refer to
   * the same validator after Smithy has applied the shape and member traits.
   * Each error component retains its own code and retry policy for error dispatch.
   *
   * @see JsonSchemaMapper#updateSchema
   * @see OpenApiMapper#after
   */
  private static final class AwsJsonValidators implements JsonSchemaMapper, OpenApiMapper {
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
      var service = model.expectShape(config.getService());
      if (!(service.hasTrait(AwsJson1_0Trait.ID) || service.hasTrait(AwsJson1_1Trait.ID))) {
        return builder;
      }

      if (shape.hasTrait(ErrorTrait.ID)) {
        var schema = builder.build();
        var check = schema.toBuilder().description(null).removeExtension("x-aws-error").build();
        return Schema.builder()
            .ref(sharedReference(config, "_Error", check))
            .description(schema.getDescription().orElse(null))
            .putExtension("x-aws-error", schema.getExtension("x-aws-error").orElseThrow());
      }

      if (!shape.isMemberShape()
          || (shape.getMemberTrait(model, LengthTrait.class).isEmpty()
              && shape.getMemberTrait(model, PatternTrait.class).isEmpty())) {
        return builder;
      }

      var schema = builder.build();
      if (schema.getType().filter("string"::equals).isEmpty()) {
        return builder;
      }

      var check = schema.toBuilder()
          .description(null)
          .defaultValue(schema.getDefaultValue().filter(value -> !value.isNullNode()).orElse(null))
          .build();
      return Schema.builder()
          .ref(sharedReference(config, "_String", check))
          .description(schema.getDescription().orElse(null));
    }

    private String sharedReference(JsonSchemaConfig config, String prefix, Schema check) {
      var identity = UUID.nameUUIDFromBytes(Node.printJson(check.toNode()).getBytes(StandardCharsets.UTF_8));
      var name = prefix + Long.toUnsignedString(identity.getLeastSignificantBits(), 36);
      definitions.put(name, check);

      return config.getDefinitionPointer() + "/" + name;
    }

    @Override
    public OpenApi after(Context<? extends Trait> context, OpenApi openapi) {
      var components = openapi.getComponents().toBuilder();
      definitions.forEach(components::putSchema);
      return openapi.toBuilder().components(components.build()).build();
    }
  }

  /**
   * The AwsEmptyInput mapper distinguishes an operation input with zero
   * Smithy members from a free-form object. The caller can pass an empty
   * record; the generated schema rejects any supplied member.
   *
   * @see JsonSchemaMapper#updateSchema
   * @see InputTrait
   */
  private static final class AwsEmptyInput implements JsonSchemaMapper {
    /** {@inheritDoc} */
    @Override
    public Schema.Builder updateSchema(JsonSchemaMapperContext context, Schema.Builder builder) {
      var shape = context.getShape();
      if (shape.hasTrait(InputTrait.class) && shape.members().isEmpty()) {
        return builder.additionalProperties(NO_ADDITIONAL_PROPERTIES);
      }

      return builder;
    }
  }

  /**
   * The AwsJsonProtocol class gives each projected operation a separate
   * OpenAPI document. The HTTP path is shared, so the X-Amz-Target header
   * identifies the operation on the wire. The selected protocol version
   * determines the media type for requests and responses.
   *
   * @see "AWS JSON 1.0 and 1.1, Identification for claiming"
   */
  public static final class AwsJsonProtocol<P extends Trait> implements OpenApiProtocol<P> {
    private final Class<P> protocolType;
    private final String contentType;

    private AwsJsonProtocol(Class<P> protocolType, String contentType) {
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
      return "/";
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
      var description = OperationObject.builder()
          .operationId(operation.getId().getName())
          .addParameter(targetHeader(context.getService(), operation))
          .requestBody(requestBody(context, operation))
          .putResponse("200", successResponse(context, operation));

      addModeledResponses(context, operation, description);

      var method = getOperationMethod(context, operation);
      var uri = getOperationUri(context, operation);
      return Optional.of(Operation.create(method, uri, description));
    }

    /**
     * The targetHeader method constrains X-Amz-Target to the Smithy
     * service name and operation name that AWS expects.
     */
    private static ParameterObject targetHeader(ServiceShape service, OperationShape operation) {
      var target = service.getId().getName() + "." + operation.getId().getName();
      var schema = Schema.builder().type("string").enumValues(List.of(target)).build();

      return ParameterObject.builder()
          .name("X-Amz-Target")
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
    private ResponseObject successResponse(Context<P> context, OperationShape operation) {
      var content = Optional.of(operation.getOutputShape())
          .filter(id -> !id.equals(UnitTypeTrait.UNIT))
          .map(id -> context.getModel().expectShape(id, StructureShape.class))
          .filter(output -> !output.members().isEmpty())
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
      var signingName = service.expectTrait(SigV4Trait.class).getName();
      var queryCompatible = service.getTrait(AwsQueryCompatibleTrait.class)
          .map(trait -> Node.from(true));
      var restXml = Optional.of(protocol).filter(RestXmlTrait.class::isInstance);

      var metadata = Node.objectNodeBuilder()
          .withMember("service", service.getId().toString())
          .withMember("version", service.getVersion())
          .withMember("protocol", protocol.toShapeId().getName())
          .withMember("signingName", signingName)
          .withOptionalMember("awsQueryCompatible", queryCompatible)
          .withOptionalMember("xmlNamespace", xmlNamespace(service, protocol))
          .withOptionalMember("restXml", restXml)
          .build();

      builder.putExtension("x-aws-service", metadata);

      if (protocol instanceof AwsQueryTrait) {
        builder.putExtension("x-aws-query-shapes", queryShapes(context));
      }
    }

    /**
     * The queryShapes mapper retains collection identities from the projected
     * model because Smithy's DefaultRefStrategy inlines collections into their
     * OpenAPI uses. Both Query codecs can refer to the same modeled member
     * binding even when a collection appears in several operations.
     * OperationShape#getInputShape supplies Unit for an operation whose
     * input has no relationship in Walker.
     *
     * @see software.amazon.smithy.openapi.fromsmithy.Context#getPointer
     * @see software.amazon.smithy.model.neighbor.Walker#walkShapes
     * @see refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst (Query key resolution)
     */
    private static ObjectNode queryShapes(Context<? extends Trait> context) {
      var model = context.getModel();
      var connected = new Walker(model).walkShapes(context.getService());
      var unitInput = connected.stream().flatMap(shape -> shape.asOperationShape().stream())
          .map(OperationShape::getInputShape)
          .filter(UnitTypeTrait.UNIT::equals)
          .findFirst()
          .map(model::expectShape);

      return Stream.concat(connected.stream(), unitInput.stream()).distinct()
          .filter(AwsServiceMetadata::isQueryAggregate)
          .sorted()
          .collect(ObjectNode.collectStringKeys(
              shape -> queryComponent(context, shape),
              shape -> Node.objectNodeBuilder()
                  .withMember("type", shape.isSetShape() ? "list" : shape.getType().toString())
                  .withMember("members", queryMembers(shape).stream()
                      .map(member -> queryMember(context, member))
                      .collect(ArrayNode.collect()))
                  .build()));
    }

    private static boolean isQueryAggregate(Shape shape) {
      return switch (shape.getType()) {
        case STRUCTURE, UNION, LIST, SET, MAP -> true;
        default -> false;
      };
    }

    private static Collection<MemberShape> queryMembers(Shape shape) {
      return shape.asMapShape()
          .<Collection<MemberShape>>map(map -> List.of(map.getKey(), map.getValue()))
          .orElseGet(shape::members);
    }

    private static String queryComponent(Context<? extends Trait> context, Shape shape) {
      String pointer = context.getPointer(shape);
      return pointer.substring(pointer.lastIndexOf('/') + 1);
    }

    private static ObjectNode queryMember(Context<? extends Trait> context, MemberShape member) {
      var model = context.getModel();
      var target = model.expectShape(member.getTarget());
      var aggregate = Optional.of(target).filter(AwsServiceMetadata::isQueryAggregate)
          .map(shape -> Node.from(queryComponent(context, shape)));

      return Node.objectNodeBuilder()
          .withMember("name", member.getMemberName())
          .withOptionalMember("target", aggregate)
          .withOptionalMember("xmlName", member.getMemberTrait(model, XmlNameTrait.class))
          .withOptionalMember("xmlFlattened",
              member.getTrait(XmlFlattenedTrait.class).map(trait -> Node.from(true)))
          .withOptionalMember("xmlAttribute",
              member.getTrait(XmlAttributeTrait.class).map(trait -> Node.from(true)))
          .build();
    }

    /**
     * The xmlNamespace method keeps the service namespace for protocols
     * that read XML. Missing namespace metadata fails AWS Query projection.
     */
    private static Optional<Node> xmlNamespace(ServiceShape service, Trait protocol) {
      if (!(protocol instanceof RestXmlTrait || protocol instanceof AwsQueryTrait)) {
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
     * The addRestJsonMetadata method preserves the full input for SDK
     * callers. Smithy's OpenAPI body can describe a subset because labels,
     * headers, and query values are sent elsewhere in the request.
     *
     * @see HttpBindingIndex#getRequestBindings
     */
    private static void addRestJsonMetadata(
        Context<? extends Trait> context, OperationShape shape, OperationObject.Builder result) {
      var model = context.getModel();
      var index = HttpBindingIndex.of(model);
      var request = index.getRequestBindings(shape).values();

      var errors = OperationIndex.of(model).getErrors(shape).stream()
          .map(context::createRef)
          .collect(ArrayNode.collect());

      result.putExtension("x-aws-input", operationInputRef(context, shape).toNode())
          .putExtension("x-aws-errors", errors)
          .putExtension("x-aws-http-bindings",
              httpBindings(context.getJsonSchemaConverter(), shape, request));
    }

    /**
     * The httpBindings method indexes the wire locations under the
     * encoded input member names the shared client receives.
     *
     * @see JsonSchemaConverter#toPropertyName
     */
    private static ObjectNode httpBindings(
        JsonSchemaConverter converter, OperationShape shape, Collection<HttpBinding> request) {
      return request.stream().collect(ObjectNode.collectStringKeys(
          binding -> converter.toPropertyName(binding.getMember()),
          binding -> restJsonBinding(shape, binding)));
    }

    /**
     * The restJsonBinding method rejects a modeled location the emitted
     * client cannot send. For example, an httpPayload needs a body codec
     * for the whole payload rather than a member of the JSON document.
     */
    private static ObjectNode restJsonBinding(OperationShape shape, HttpBinding binding) {
      return switch (binding.getLocation()) {
        case LABEL, QUERY, HEADER, DOCUMENT -> Node.objectNode()
            .withMember("location", binding.getLocation().toString())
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
