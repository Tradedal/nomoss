import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.function.Predicate;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import software.amazon.smithy.aws.traits.protocols.AwsJson1_0Trait;
import software.amazon.smithy.aws.traits.protocols.RestJson1Trait;
import software.amazon.smithy.build.FileManifest;
import software.amazon.smithy.model.Model;
import software.amazon.smithy.model.knowledge.TopDownIndex;
import software.amazon.smithy.model.loader.ModelAssembler;
import software.amazon.smithy.model.node.Node;
import software.amazon.smithy.model.shapes.OperationShape;
import software.amazon.smithy.model.shapes.ServiceShape;
import software.amazon.smithy.model.shapes.Shape;
import software.amazon.smithy.model.shapes.ShapeId;
import software.amazon.smithy.model.traits.EndpointTrait;
import software.amazon.smithy.model.transform.ModelTransformer;
import software.amazon.smithy.openapi.OpenApiConfig;
import software.amazon.smithy.openapi.OpenApiVersion;
import software.amazon.smithy.openapi.fromsmithy.OpenApiConverter;

/**
 * The Convert command gives each AWS operation its own OpenAPI document.
 * AWS JSON operations share POST / and require distinct target headers,
 * so a single OpenAPI path cannot represent all their request contracts.
 *
 * @see refs/smithy/docs/source-2.0/aws/protocols/aws-json.rst.template (X-Amz-Target)
 */
public final class Convert {
  /**
   * The main method accepts a model path, a service ID, an output directory
   * and optional operation names. Omitting the names selects the entire
   * service. Unknown names fail the request before the first file is written.
   *
   * @see refs/smithy/smithy-build/src/main/java/software/amazon/smithy/build/FileManifest.java (writeFile)
   */
  public static void main(String[] args) throws Exception {
    Model model =
        Model.assembler()
            .discoverModels()
            .putProperty(ModelAssembler.ALLOW_UNKNOWN_TRAITS, true)
            .addImport(args[0])
            .assemble()
            .unwrap();

    var service = model.expectShape(ShapeId.from(args[1]), ServiceShape.class);
    var directory = Files.createDirectories(Path.of(args[2]));
    var operations = resolveOperations(model, service, List.of(args).subList(3, args.length));

    // The route table depends on the original service rules and the static
    // context of every selected operation. Each document carries the same
    // table so the client can resolve addresses across the whole selection.
    // See refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (staticContextParams).
    var routes = AwsJsonOpenApiExtension.compileAddresses(model, service, operations);
    var projection = operationService(model, service);
    var output = FileManifest.create(directory);

    operations.forEach(operation -> output.writeFile(
        operation.getName() + ".json", renderOperation(model, projection, operation, routes)));
  }

  /**
   * The resolveOperations method includes operations attached to resources.
   * Smithy's index orders them by shape ID, so repeated names and the order
   * of the arguments have no effect on the order of the documents.
   *
   * @see refs/smithy/docs/source-2.0/guides/building-codegen/using-the-semantic-model.rst (TopDownIndex)
   */
  private static List<ShapeId> resolveOperations(
      Model model, ServiceShape service, List<String> names) {
    var operations = TopDownIndex.of(model).getContainedOperations(service);
    var available = operations.stream().map(operation -> operation.getId().getName())
        .collect(Collectors.toSet());
    var requested = Optional.of(Set.copyOf(names))
        .filter(available::containsAll)
        .orElseThrow(() -> new IllegalArgumentException(
            "Unknown operations in " + service.getId() + ": "
                + names.stream().filter(Predicate.not(available::contains)).toList()));

    return operations.stream()
        .map(Shape::getId)
        .filter(id -> requested.isEmpty() || requested.contains(id.getName()))
        .toList();
  }

  /**
   * The operationService method detaches resources so their other operations
   * stay out of each document. The compiled routes replace the service rules.
   *
   * @see refs/smithy/docs/source-2.0/spec/service-types.rst (Service closure)
   */
  private static ServiceShape operationService(Model model, ServiceShape service) {
    var builder = service.toBuilder()
        .clearResources()
        .removeTrait("smithy.rules#endpointRuleSet")
        .removeTrait("smithy.rules#endpointBdd")
        .removeTrait("smithy.rules#endpointTests");

    // The generated schema names share a module with JavaScript globals.
    // Smithy's service renames take precedence over the fallback names.
    // See refs/smithy/docs/source-2.0/spec/service-types.rst (Disambiguating shapes with rename).
    Stream.of("Date", "Error", "Object")
        .map(name -> ShapeId.fromParts(service.getId().getNamespace(), name))
        .filter(model.getShapeIds()::contains)
        .filter(Predicate.not(service.getRename()::containsKey))
        .forEach(id -> builder.putRename(id, id.getName() + "Shape"));

    return builder.build();
  }

  /**
   * The renderOperation method preserves the host prefix that the client
   * needs when signing a request. For example, SendApiAsset uses the
   * {@code api-fulfill.} prefix even though the OpenAPI path contains only {@code /v1}.
   *
   * @see refs/smithy/docs/source-2.0/spec/endpoint-traits.rst (hostPrefix)
   */
  private static String renderOperation(
      Model model, ServiceShape service, ShapeId operation, Node routes) {
    var selected = service.toBuilder().operations(List.of(operation)).build();
    var builder = model.toBuilder().addShape(selected);
    var shape = model.expectShape(operation, OperationShape.class);
    var prefix = shape.getTrait(EndpointTrait.class).map(EndpointTrait::getHostPrefix);
    prefix.ifPresent(pattern ->
        builder.addShape(shape.toBuilder().removeTrait(EndpointTrait.ID).build()));

    var projection = ModelTransformer.create().removeUnreferencedShapes(builder.build());
    var converted = OpenApiConverter.create()
        .config(openApiConfig(service))
        .convertToNode(projection)
        .expectObjectNode();
    var document = converted.withMember("x-aws-service",
        converted.expectObjectMember("x-aws-service").withMember("routes", routes));

    var result = prefix.map(pattern -> document.withMember("x-aws-host-prefix", pattern.toString()))
        .orElse(document);
    return Node.prettyPrintJson(result) + "\n";
  }

  /**
   * The openApiConfig method selects AWS JSON 1.0 when a service offers it
   * alongside other protocols. The client also needs schemas referenced
   * only by AWS extensions, which OpenAPI would otherwise discard.
   *
   * @see refs/smithy/docs/source-2.0/guides/model-translations/converting-to-openapi.rst (protocol and keepUnusedComponents)
   */
  private static OpenApiConfig openApiConfig(ServiceShape service) {
    var config = new OpenApiConfig();
    config.setService(service.getId());
    config.setVersion(OpenApiVersion.VERSION_3_1_0);
    config.setKeepUnusedComponents(true);

    service.getTrait(AwsJson1_0Trait.class)
        .map(AwsJson1_0Trait::toShapeId)
        .ifPresent(config::setProtocol);

    // The REST JSON mapper preserves header maps in AWS extensions because
    // OpenAPI can describe only individually named headers.
    // See refs/smithy/docs/source-2.0/guides/model-translations/converting-to-openapi.rst (HTTP prefix headers).
    service.getTrait(RestJson1Trait.class)
        .ifPresent(trait -> config.setOnHttpPrefixHeaders(OpenApiConfig.HttpPrefixHeadersStrategy.WARN));

    return config;
  }
}
