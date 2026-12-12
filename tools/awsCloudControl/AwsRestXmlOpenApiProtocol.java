import java.util.Collection;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import software.amazon.smithy.aws.traits.HttpChecksumTrait;
import software.amazon.smithy.aws.traits.customizations.S3UnwrappedXmlOutputTrait;
import software.amazon.smithy.aws.traits.protocols.AwsQueryTrait;
import software.amazon.smithy.aws.traits.protocols.Ec2QueryNameTrait;
import software.amazon.smithy.aws.traits.protocols.Ec2QueryTrait;
import software.amazon.smithy.aws.traits.protocols.RestXmlTrait;
import software.amazon.smithy.aws.traits.protocols.RestJson1Trait;
import software.amazon.smithy.protocol.traits.Rpcv2CborTrait;
import software.amazon.smithy.jsonschema.JsonSchemaMapper;
import software.amazon.smithy.jsonschema.JsonSchemaMapperContext;
import software.amazon.smithy.jsonschema.Schema;
import software.amazon.smithy.model.Model;
import software.amazon.smithy.model.knowledge.EventStreamIndex;
import software.amazon.smithy.model.knowledge.HttpBinding;
import software.amazon.smithy.model.knowledge.HttpBindingIndex;
import software.amazon.smithy.model.knowledge.OperationIndex;
import software.amazon.smithy.model.node.ArrayNode;
import software.amazon.smithy.model.node.Node;
import software.amazon.smithy.model.node.ObjectNode;
import software.amazon.smithy.model.pattern.UriPattern;
import software.amazon.smithy.model.shapes.MapShape;
import software.amazon.smithy.model.shapes.MemberShape;
import software.amazon.smithy.model.shapes.OperationShape;
import software.amazon.smithy.model.shapes.Shape;
import software.amazon.smithy.model.traits.EventPayloadTrait;
import software.amazon.smithy.model.traits.HttpChecksumRequiredTrait;
import software.amazon.smithy.model.traits.HttpPayloadTrait;
import software.amazon.smithy.model.traits.HttpTrait;
import software.amazon.smithy.model.traits.RequiredTrait;
import software.amazon.smithy.model.traits.StreamingTrait;
import software.amazon.smithy.model.traits.TimestampFormatTrait;
import software.amazon.smithy.model.traits.UnitTypeTrait;
import software.amazon.smithy.model.traits.XmlAttributeTrait;
import software.amazon.smithy.model.traits.XmlFlattenedTrait;
import software.amazon.smithy.model.traits.XmlNameTrait;
import software.amazon.smithy.model.traits.XmlNamespaceTrait;
import software.amazon.smithy.openapi.OpenApiConfig;
import software.amazon.smithy.openapi.fromsmithy.Context;
import software.amazon.smithy.openapi.fromsmithy.OpenApiProtocol;
import software.amazon.smithy.openapi.model.MediaTypeObject;
import software.amazon.smithy.openapi.model.OperationObject;
import software.amazon.smithy.openapi.model.ParameterObject;
import software.amazon.smithy.openapi.model.Ref;
import software.amazon.smithy.openapi.model.RequestBodyObject;
import software.amazon.smithy.openapi.model.ResponseObject;
import software.amazon.smithy.utils.StringUtils;

/**
 * The AwsRestXmlOpenApiProtocol class lets the SDK generator distinguish an
 * operation's logical output from the contents of its HTTP body. For example,
 * GetObject has a byte stream in its body and returns metadata in its headers.
 * The OpenAPI extension retains the Smithy member names for both.
 *
 * @see OpenApiProtocol
 * @see HttpBindingIndex
 */
public final class AwsRestXmlOpenApiProtocol implements OpenApiProtocol<RestXmlTrait> {
  private static final String XML_CONTENT_TYPE = "application/xml";
  private static final String EVENT_STREAM_CONTENT_TYPE = "application/vnd.amazon.eventstream";

  /** {@inheritDoc} */
  @Override
  public Class<RestXmlTrait> getProtocolType() {
    return RestXmlTrait.class;
  }

  /**
   * The updateDefaultSettings method lets conversion continue when a modeled
   * prefix identifies a family of headers that OpenAPI cannot list individually.
   * The operation extension retains their Smithy bindings for the SDK generator.
   */
  @Override
  public void updateDefaultSettings(Model model, OpenApiConfig config) {
    config.setOnHttpPrefixHeaders(OpenApiConfig.HttpPrefixHeadersStrategy.WARN);
    config.setIgnoreUnsupportedTraits(true);
  }

  /**
   * The createOperation method gives OpenAPI consumers a method, path, and
   * HTTP schemas. The TypeScript emitter also gets the logical shape
   * references and REST XML bindings so it can assemble the modeled result.
   */
  @Override
  public Optional<Operation> createOperation(
      Context<RestXmlTrait> context, OperationShape operation) {
    var index = HttpBindingIndex.of(context.getModel());
    var pattern = operation.expectTrait(HttpTrait.class).getUri();
    var request = index.getRequestBindings(operation).values();
    var response = index.getResponseBindings(operation).values();

    var description = OperationObject.builder()
        .operationId(operation.getId().getName())
        .parameters(requestParameters(context, index, pattern, request))
        .putResponse(
            getOperationResponseStatusCode(context, operation),
            successResponse(context, index, operation, response))
        .putExtension(
            "x-aws-input", AwsJsonOpenApiExtension.operationInputRef(context, operation).toNode())
        .putExtension("x-aws-errors", errorReferences(context, operation))
        .putExtension(
            "x-aws-rest-xml", wireMetadata(context, operation, pattern, request, response));

    requestBody(context, index, operation, request).ifPresent(description::requestBody);
    outputReference(context, operation)
        .ifPresent(output -> description.putExtension("x-aws-output", output));
    EventStreamIndex.of(context.getModel()).getOutputInfo(operation)
        .ifPresent(info -> description.putExtension("x-aws-event-stream",
            AwsJsonOpenApiExtension.eventStreamMetadata(context, info)));

    var method = getOperationMethod(context, operation);
    var path = operationPath(getOperationUri(context, operation));
    return Optional.of(Operation.create(method, path, description));
  }

  /**
   * The operationPath method keeps literal query parameters out of the
   * OpenAPI path key. They remain required parameters on the operation.
   *
   * @see UriPattern#getQueryLiterals()
   */
  private static String operationPath(String uri) {
    var queryStart = uri.indexOf('?');
    return queryStart < 0 ? uri : uri.substring(0, queryStart);
  }

  /**
   * The errorReferences method includes errors modeled on the service as
   * well as those declared by the operation, so generation sees the complete
   * set of modeled rejections.
   */
  private static ArrayNode errorReferences(
      Context<RestXmlTrait> context, OperationShape operation) {
    return operation.getErrors(context.getService()).stream()
        .map(context::createRef)
        .collect(ArrayNode.collect());
  }

  /**
   * The outputReference method omits the logical output reference for
   * Smithy Unit. The HTTP status still applies to the bodyless reply.
   */
  private static Optional<Node> outputReference(
      Context<RestXmlTrait> context, OperationShape operation) {
    return Optional.of(operation.getOutputShape())
        .filter(output -> !output.equals(UnitTypeTrait.UNIT))
        .map(output -> context.createRef(output).toNode());
  }

  /**
   * The requestParameters method combines Smithy's member bindings with
   * URI literals. A URI literal is required on the wire even though the
   * generated SDK method needs no input member for it.
   */
  private static List<ParameterObject> requestParameters(
      Context<RestXmlTrait> context,
      HttpBindingIndex index,
      UriPattern pattern,
      Collection<HttpBinding> request) {
    var members = request.stream()
        .flatMap(binding -> memberParameter(context, index, pattern, binding).stream());
    var literals = pattern.getQueryLiterals().entrySet().stream()
        .map(entry -> literalQueryParameter(entry.getKey(), entry.getValue()));

    return Stream.concat(members, literals).toList();
  }

  /**
   * The memberParameter method maps individually named HTTP bindings to
   * OpenAPI parameters. Other bindings remain available in the operation
   * extension; for example, a prefix binding identifies multiple headers.
   */
  private static Optional<ParameterObject> memberParameter(
      Context<RestXmlTrait> context,
      HttpBindingIndex index,
      UriPattern pattern,
      HttpBinding binding) {
    var location = switch (binding.getLocation()) {
      case LABEL -> Optional.of("path");
      case HEADER -> Optional.of("header");
      case QUERY -> Optional.of("query");
      default -> Optional.<String>empty();
    };

    return location.map(in -> ParameterObject.builder()
        .in(in)
        .name(parameterName(pattern, binding))
        .required(binding.getLocation() == HttpBinding.Location.LABEL
            || binding.getMember().isRequired())
        .schema(parameterSchema(context, index, binding))
        .build());
  }

  /**
   * The parameterName method keeps the plus sign on a greedy Smithy label
   * so the parameter matches the label in the emitted OpenAPI path.
   *
   * @see UriPattern#getLabel(String)
   */
  private static String parameterName(UriPattern pattern, HttpBinding binding) {
    var name = binding.getLocationName();
    var greedy = binding.getLocation() == HttpBinding.Location.LABEL
        && pattern.getLabel(binding.getMemberName()).orElseThrow().isGreedyLabel();
    return greedy ? name + "+" : name;
  }

  /**
   * The literalQueryParameter method keeps the required query key even
   * when its value is empty, as in the URI for GetBucketTagging.
   */
  private static ParameterObject literalQueryParameter(String name, String value) {
    var schema = Schema.builder().type("string").enumValues(List.of(value)).build();

    return ParameterObject.builder()
        .in("query")
        .name(name)
        .required(true)
        .allowEmptyValue(value.isEmpty())
        .schema(schema)
        .build();
  }

  /**
   * The requestBody method uses Smithy's media type selection for document,
   * raw payload, and event stream bodies. A required header alone does not
   * make the body required.
   *
   * @see HttpBindingIndex#determineRequestContentType
   */
  private static Optional<RequestBodyObject> requestBody(
      Context<RestXmlTrait> context,
      HttpBindingIndex index,
      OperationShape operation,
      Collection<HttpBinding> request) {
    var required = request.stream()
        .filter(binding -> binding.getLocation() == HttpBinding.Location.DOCUMENT
            || binding.getLocation() == HttpBinding.Location.PAYLOAD)
        .map(HttpBinding::getMember)
        .anyMatch(MemberShape::isRequired);

    return index.determineRequestContentType(operation, XML_CONTENT_TYPE, EVENT_STREAM_CONTENT_TYPE)
        .map(type -> RequestBodyObject.builder()
            .required(required)
            .putContent(type, body(context, request))
            .build());
  }

  /**
   * The successResponse method allows an operation to return modeled headers
   * even when Smithy assigns no media type or body to the success response.
   *
   * @see HttpBindingIndex#determineResponseContentType
   */
  private static ResponseObject successResponse(
      Context<RestXmlTrait> context,
      HttpBindingIndex index,
      OperationShape operation,
      Collection<HttpBinding> response) {
    var headers = index.getResponseBindings(operation, HttpBinding.Location.HEADER).stream()
        .collect(Collectors.toMap(
            HttpBinding::getLocationName,
            binding -> responseHeader(context, index, binding),
            (previous, current) -> current,
            LinkedHashMap::new));
    var content = index
        .determineResponseContentType(operation, XML_CONTENT_TYPE, EVENT_STREAM_CONTENT_TYPE)
        .map(type -> Map.of(type, body(context, response)))
        .orElseGet(Map::of);

    return ResponseObject.builder()
        .description("Successful response")
        .headers(headers)
        .content(content)
        .build();
  }

  /**
   * The responseHeader method uses the same timestamp rules as a request
   * header, so the header schema describes the text AWS sends over HTTP.
   */
  private static Ref<ParameterObject> responseHeader(
      Context<RestXmlTrait> context, HttpBindingIndex index, HttpBinding binding) {
    var schema = parameterSchema(context, index, binding);
    return Ref.local(ParameterObject.builder().schema(schema).build());
  }

  /**
   * The parameterSchema method lets Smithy decide the wire format of a
   * timestamp. Without a format override, a header can carry an HTTP date
   * while an XML document uses date-time text.
   *
   * @see HttpBindingIndex#determineTimestampFormat
   */
  private static Schema parameterSchema(
      Context<RestXmlTrait> context, HttpBindingIndex index, HttpBinding binding) {
    var member = binding.getMember();
    if (!context.getModel().expectShape(member.getTarget()).isTimestampShape()) {
      return context.inlineOrReferenceSchema(member);
    }

    var format = index.determineTimestampFormat(
        member, binding.getLocation(), TimestampFormatTrait.Format.DATE_TIME);

    return switch (format) {
      case HTTP_DATE -> Schema.builder().type("string").format("http-date").build();
      case DATE_TIME -> Schema.builder().type("string").format("date-time").build();
      case EPOCH_SECONDS -> Schema.builder().type("number").build();
      default -> throw new IllegalArgumentException(
          "Unsupported timestamp format on " + member.getId());
    };
  }

  /**
   * The body method gives a Smithy httpPayload member the entire body.
   * Otherwise each document member contributes one property to the body schema.
   *
   * @see "Smithy HTTP protocol bindings, httpPayload trait"
   */
  private static MediaTypeObject body(
      Context<RestXmlTrait> context, Collection<HttpBinding> bindings) {
    var schema = payloadMember(bindings)
        .map(member -> payloadSchema(context, member))
        .orElseGet(() -> documentSchema(context, bindings));

    return MediaTypeObject.builder().schema(schema).build();
  }

  /**
   * The payloadMember method selects the member that owns the HTTP body.
   * Smithy's httpPayload trait permits at most one such member.
   */
  private static Optional<MemberShape> payloadMember(Collection<HttpBinding> bindings) {
    return bindings.stream()
        .filter(binding -> binding.getLocation() == HttpBinding.Location.PAYLOAD)
        .map(HttpBinding::getMember)
        .findFirst();
  }

  /**
   * The payloadSchema method marks a blob or event stream as bytes. A
   * structured payload keeps its schema so the generator can encode its
   * fields as XML.
   *
   * @see "AWS REST XML, Content-Type"
   */
  private static Schema payloadSchema(Context<RestXmlTrait> context, MemberShape member) {
    var target = context.getModel().expectShape(member.getTarget());
    return target.isBlobShape() || StreamingTrait.isEventStream(target)
        ? Schema.builder().type("string").format("binary").build()
        : context.inlineOrReferenceSchema(member);
  }

  /**
   * The documentSchema method keeps members bound to the path, query, or
   * headers out of the XML body. A document member retains its required
   * status from the Smithy model.
   */
  private static Schema documentSchema(
      Context<RestXmlTrait> context, Collection<HttpBinding> bindings) {
    var members = bindings.stream()
        .filter(binding -> binding.getLocation() == HttpBinding.Location.DOCUMENT)
        .map(HttpBinding::getMember)
        .toList();

    var properties = members.stream().collect(Collectors.toMap(
        MemberShape::getMemberName,
        context::inlineOrReferenceSchema,
        (previous, current) -> current,
        LinkedHashMap::new));
    var required = members.stream()
        .filter(MemberShape::isRequired)
        .map(MemberShape::getMemberName)
        .toList();

    return Schema.builder().type("object").properties(properties).required(required).build();
  }

  /**
   * The wireMetadata method gives the SDK generator HTTP bindings and
   * XML root names under their Smithy identifiers. The extension keeps
   * a raw body distinct from a member of a document.
   */
  private static ObjectNode wireMetadata(
      Context<RestXmlTrait> context,
      OperationShape operation,
      UriPattern pattern,
      Collection<HttpBinding> request,
      Collection<HttpBinding> response) {
    var model = context.getModel();
    var output = model.expectShape(operation.getOutputShape());
    var literals = ObjectNode.fromStringMap(pattern.getQueryLiterals());

    var requestRoot = payloadMember(request).flatMap(member -> payloadXmlRoot(context, member));
    if (requestRoot.isEmpty()
        && request.stream().anyMatch(binding -> binding.getLocation() == HttpBinding.Location.DOCUMENT)) {
      var input = model.expectShape(operation.getInputShape());
      requestRoot = Optional.of(xmlRoot(context, input, input.getId().getName()));
    }

    var responseRoot = payloadMember(response)
        .flatMap(member -> payloadXmlRoot(context, member))
        .map(root -> root.expectStringMember("name").getValue())
        .orElseGet(() -> xmlName(output).orElse(output.getId().getName()));

    // Smithy's UriPattern distinguishes a greedy label from an ordinary
    // label. The SDK only restores slashes within the greedy segment.
    var greedyLabelIndex = pattern.getGreedyLabel()
        .map(label -> Node.from(pattern.getSegments().indexOf(label)));

    return Node.objectNodeBuilder()
        .withMember("outputXmlName", responseRoot)
        .withMember("request", bindingMetadata(model, request))
        .withMember("response", bindingMetadata(model, response))
        .withMember("query", literals)
        .withOptionalMember("requestXmlRoot", requestRoot)
        .withOptionalMember("greedyLabelIndex", greedyLabelIndex)
        .withOptionalMember("requestChecksum", requestChecksum(operation, request))
        .withOptionalMember(
            "unwrappedXmlOutput",
            operation.getTrait(S3UnwrappedXmlOutputTrait.class).map(trait -> Node.from(true)))
        .build();
  }

  /**
   * An optional checksum still covers the payload when a caller selects an
   * algorithm. A required checksum without an algorithm member uses Content-MD5.
   *
   * @see ../../refs/smithy/docs/source-2.0/aws/aws-core.rst (HTTP request checksums)
   * @see HttpChecksumTrait#getRequestAlgorithmMember
   * @see HttpBindingIndex#getRequestBindings
   */
  private static Optional<ObjectNode> requestChecksum(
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
   * The bindingMetadata method keys each HTTP binding by the modeled
   * member name. A header's wire name can differ from that name.
   */
  private static ObjectNode bindingMetadata(Model model, Collection<HttpBinding> bindings) {
    return bindings.stream().collect(ObjectNode.collectStringKeys(
        HttpBinding::getMemberName, binding -> describeBinding(model, binding)));
  }

  /**
   * The describeBinding method keeps traits on the member and on its target
   * distinct. For example, the target supplies streaming behavior and the
   * member can give an XML element its local name.
   */
  private static ObjectNode describeBinding(Model model, HttpBinding binding) {
    var member = binding.getMember();
    var target = model.expectShape(member.getTarget());
    var streaming = target.getTrait(StreamingTrait.class).map(trait -> Node.from(true));
    var required = member.getTrait(RequiredTrait.class).map(trait -> Node.from(true));

    return Node.objectNodeBuilder()
        .withMember("location", binding.getLocation().toString())
        .withMember("target", target.getId().toString())
        .withMember("name", binding.getLocationName())
        .withMember("type", target.getType().toString())
        .withOptionalMember("streaming", streaming)
        .withOptionalMember("xmlName", member.getTrait(XmlNameTrait.class))
        .withOptionalMember("required", required)
        .build();
  }

  /**
   * The payloadXmlRoot method chooses the element and namespace for a
   * structured httpPayload. Smithy's xmlName and xmlNamespace traits let
   * the member override the target; the service supplies the default namespace.
   */
  private static Optional<ObjectNode> payloadXmlRoot(
      Context<RestXmlTrait> context, MemberShape member) {
    var target = context.getModel().expectShape(member.getTarget());
    if (!isXmlContainer(target)) {
      return Optional.empty();
    }

    return Optional.of(xmlRoot(context, member, target.getId().getName()));
  }

  /**
   * The XML body uses the document or payload shape's name by default.
   * Smithy gives a payload member precedence over its target for xmlName and
   * xmlNamespace. The service supplies the namespace when neither specifies one.
   *
   * See refs/smithy/docs/source-2.0/spec/protocol-traits.rst (xmlName and xmlNamespace).
   *
   * @see Shape#getMemberTrait(Model, Class)
   */
  private static ObjectNode xmlRoot(
      Context<RestXmlTrait> context, Shape traitSource, String defaultName) {
    var model = context.getModel();
    var name = traitSource.getMemberTrait(model, XmlNameTrait.class)
        .map(XmlNameTrait::getValue)
        .orElse(defaultName);

    var namespace = traitSource.getMemberTrait(model, XmlNamespaceTrait.class)
        .or(() -> context.getService().getTrait(XmlNamespaceTrait.class));

    return Node.objectNodeBuilder()
        .withMember("name", name)
        .withOptionalMember("namespace", namespace)
        .build();
  }

  /**
   * The isXmlContainer predicate selects shapes whose named members can
   * supply XML properties. A list or map gets its entry names from the
   * member that uses it.
   */
  private static boolean isXmlContainer(Shape shape) {
    return shape.isStructureShape() || shape.isUnionShape();
  }

  /**
   * The xmlName method reads an explicit override so its caller can apply
   * the appropriate default for a root, list item, or map member.
   */
  private static Optional<String> xmlName(Shape shape) {
    return shape.getTrait(XmlNameTrait.class).map(XmlNameTrait::getValue);
  }

  /**
   * The XmlMetadata mapper keeps XML traits on individual members of a
   * structure or union. Two members that reference the same shape can
   * therefore have different element names in the generated codecs.
   *
   * WARNING: Add member traits in memberMetadata while Smithy supplies the
   * member to this mapper. Stop before adding a separate model pass. Show
   * what the existing hook cannot supply and obtain approval under
   * docs/development/effect-native-development.md (Change a provider generator).
   *
   * @see JsonSchemaMapper#updateSchema
   */
  static final class XmlMetadata implements JsonSchemaMapper {
    /**
     * The updateSchema method keeps member traits on the owning structure
     * or union, including containers Smithy inlines into other schemas.
     * For EC2 Query, the generator can use a form key override while
     * keeping the XML name for reading replies.
     *
     * @see JsonSchemaMapper#updateSchema
     * @see "refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Query key resolution)"
     */
    @Override
    public Schema.Builder updateSchema(JsonSchemaMapperContext context, Schema.Builder builder) {
      var model = context.getModel();
      var service = model.expectShape(context.getConfig().getService());
      var shape = context.getShape();
      var ec2Query = service.hasTrait(Ec2QueryTrait.ID);
      var restJson = service.hasTrait(RestJson1Trait.ID);
      var cbor = context.getConfig() instanceof OpenApiConfig config && Rpcv2CborTrait.ID.equals(config.getProtocol());
      if (!(service.hasTrait(RestXmlTrait.ID) || service.hasTrait(AwsQueryTrait.ID) || ec2Query || restJson || cbor)
          || !isXmlContainer(shape)) {
        return builder;
      }

      var metadata = shape.members().stream()
          .map(member -> Map.entry(member.getMemberName(), memberMetadata(model, member, ec2Query, restJson, cbor)))
          .filter(entry -> !entry.getValue().getMembers().isEmpty())
          .collect(ObjectNode.collectStringKeys(Map.Entry::getKey, Map.Entry::getValue));

      if (!metadata.getMembers().isEmpty()) {
        builder.putExtension("awsXmlMembers", metadata);
      }
      return builder;
    }

    /**
     * The memberMetadata method lets members that share a target shape
     * keep distinct XML names and timestamp formats. For EC2 requests,
     * a member's ec2QueryName takes precedence over a capitalized xmlName.
     * Without either trait, the capitalized Smithy member name is the
     * form key. The mapper supplies an override only when the resulting
     * key differs from the modeled member name.
     *
     * @see MemberShape#getMemberTrait
     * @see StringUtils#capitalize
     * @see "refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Query key resolution)"
     */
    private static ObjectNode memberMetadata(Model model, MemberShape member, boolean ec2Query, boolean restJson, boolean cbor) {
      var target = model.expectShape(member.getTarget());
      // The OpenAPI string and number schemas lose the distinction between
      // byte strings, tagged dates and ordinary scalars. Keep the target type
      // for the native values in the RPC v2 CBOR shape serialization table.
      // See refs/smithy/docs/source-2.0/additional-specs/protocols/smithy-rpc-v2-cbor.rst.
      if (cbor) {
        return Node.objectNodeBuilder().withOptionalMember("cborType", Optional.of(target)
            .filter(shape -> shape.isBlobShape() || shape.isTimestampShape())
            .map(shape -> Node.from(shape.getType().toString()))).build();
      }
      // REST JSON also uses eventPayload to assign a frame body to one member.
      // See refs/smithy/docs/source-2.0/spec/streaming.rst (eventPayload trait).
      var eventPayload = member.getTrait(EventPayloadTrait.class).map(trait ->
          Node.objectNodeBuilder()
              .withMember("type", target.getType().toString())
              .withMember("root", xmlName(target).orElse(target.getId().getName()))
              .build());
      if (restJson) {
        return Node.objectNodeBuilder().withOptionalMember("eventPayload", eventPayload).build();
      }

      var itemName = target.asListShape()
          .map(list -> Node.from(collectionName(list.getMember())))
          .or(() -> target.asSetShape().map(set -> Node.from(collectionName(set.getMember()))));
      var mapNames = target.asMapShape().map(XmlMetadata::mapMemberNames);

      var attribute = member.getTrait(XmlAttributeTrait.class).map(trait -> Node.from(true));
      var flattened = member.getTrait(XmlFlattenedTrait.class).map(trait -> Node.from(true));
      var timestamp = member.getMemberTrait(model, TimestampFormatTrait.class);
      var queryName = Optional.of(member).filter(ignored -> ec2Query)
          .flatMap(field -> field.getTrait(Ec2QueryNameTrait.class).map(Ec2QueryNameTrait::getValue)
              .or(() -> Optional.of(StringUtils.capitalize(xmlName(field).orElseGet(field::getMemberName))))
              .filter(name -> !name.equals(field.getMemberName())));

      // See Smithy streaming.rst (streaming trait). The same blob is bytes
      // in the HTTP body and Base64 text inside an XML document.
      var httpBlob = member.getTrait(HttpPayloadTrait.class).filter(trait -> target.isBlobShape())
          .flatMap(trait -> {
            var operations = OperationIndex.of(model);
            var download = !operations.getOutputBindings(member.getContainer()).isEmpty();
            if (!download && operations.getInputBindings(member.getContainer()).isEmpty()) {
              return Optional.empty();
            }
            return Optional.of(Node.objectNodeBuilder()
                .withMember("required", member.hasTrait(RequiredTrait.ID))
                .withOptionalMember("streaming", target.getTrait(StreamingTrait.class)
                    .map(streaming -> Node.from(download ? "download" : "upload")))
                .build());
          });

      return Node.objectNodeBuilder()
          .withOptionalMember("name", member.getMemberTrait(model, XmlNameTrait.class))
          .withOptionalMember("ec2QueryName", queryName.map(Node::from))
          .withOptionalMember("attribute", attribute)
          .withOptionalMember("namespace", member.getMemberTrait(model, XmlNamespaceTrait.class))
          .withOptionalMember("flattened", flattened)
          .withOptionalMember("item", itemName)
          .withOptionalMember("map", mapNames)
          .withOptionalMember("timestampFormat", timestamp)
          .withOptionalMember("eventPayload", eventPayload)
          .withOptionalMember("httpBlob", httpBlob)
          .build();
    }

    /**
     * The mapMemberNames method preserves the separate element names for
     * keys and values, allowing an XML codec to read the members of each entry.
     *
     * @see "Smithy XML bindings, Map serialization"
     */
    private static ObjectNode mapMemberNames(MapShape map) {
      return Node.objectNodeBuilder()
          .withMember("key", collectionName(map.getKey()))
          .withMember("value", collectionName(map.getValue()))
          .build();
    }

    /**
     * The collectionName method honors xmlName on a collection member. The
     * Smithy member name supplies the default: member, key, or value.
     */
    private static String collectionName(MemberShape member) {
      return xmlName(member).orElse(member.getMemberName());
    }
  }
}
