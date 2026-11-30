import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Collectors;
import software.amazon.smithy.aws.traits.protocols.AwsJson1_0Trait;
import software.amazon.smithy.build.FileManifest;
import software.amazon.smithy.model.Model;
import software.amazon.smithy.model.knowledge.TopDownIndex;
import software.amazon.smithy.model.loader.ModelAssembler;
import software.amazon.smithy.model.node.Node;
import software.amazon.smithy.model.node.ObjectNode;
import software.amazon.smithy.model.shapes.ServiceShape;
import software.amazon.smithy.model.shapes.OperationShape;
import software.amazon.smithy.model.traits.EndpointTrait;
import software.amazon.smithy.model.shapes.Shape;
import software.amazon.smithy.model.shapes.ShapeId;
import software.amazon.smithy.model.transform.ModelTransformer;
import software.amazon.smithy.openapi.OpenApiConfig;
import software.amazon.smithy.openapi.OpenApiVersion;
import software.amazon.smithy.openapi.fromsmithy.OpenApiConverter;

/**
 * The Convert command publishes one OpenAPI document per selected AWS
 * operation. Separate documents let operations such as AWS JSON 1.0 calls
 * share POST / while retaining their distinct target headers.
 *
 * See refs/smithy/docs/source-2.0/guides/model-translations/converting-to-openapi.rst.
 */
public final class Convert {
  public static void main(String[] args) throws Exception {
    Model model =
        Model.assembler()
            .discoverModels()
            .putProperty(ModelAssembler.ALLOW_UNKNOWN_TRAITS, true)
            .addImport(args[0])
            .assemble()
            .unwrap();

    ServiceShape service = model.expectShape(ShapeId.from(args[1]), ServiceShape.class);
    var routes = AwsJsonOpenApiExtension.compileAddresses(
        service.findTrait("smithy.rules#endpointRuleSet").orElseThrow().toNode(),
        service.findTrait("aws.auth#sigv4").orElseThrow().toNode().expectObjectNode()
            .expectStringMember("name").getValue());

    Path directory = Path.of(args[2]);
    Files.createDirectories(directory);

    var names = List.of(args).subList(3, args.length);
    var selectedOperations = resolveOperations(model, service, names);

    FileManifest output = FileManifest.create(directory);
    for (var operation : selectedOperations) {
      String document = renderOperation(model, service, operation, routes);
      output.writeFile(operation.getName() + ".json", document);
    }
  }

  /**
   * The renderOperation method returns one OpenAPI document with its final newline.
   * The command writes that text with Smithy's FileManifest.writeFile.
   *
   * See refs/smithy/docs/source-2.0/guides/model-translations/converting-to-openapi.rst
   * and refs/smithy/smithy-build FileManifest#writeFile.
   */
  private static String renderOperation(
      Model model, ServiceShape service, ShapeId operation, ObjectNode routes) {
    var selectedBuilder = service.toBuilder().clearResources().operations(List.of(operation))
        .removeTrait("smithy.rules#endpointRuleSet").removeTrait("smithy.rules#endpointBdd")
        .removeTrait("smithy.rules#endpointTests");
    // These modeled names would shadow JavaScript globals in the generated SDK module.
    for (String name : List.of("Error", "Object")) {
      ShapeId id = ShapeId.fromParts(service.getId().getNamespace(), name);
      if (model.getShape(id).isPresent() && !service.getRename().containsKey(id)) {
        selectedBuilder.putRename(id, name + "Shape");
      }
    }
    ServiceShape selected = selectedBuilder.build();

    var builder = model.toBuilder().addShape(selected);
    var operationShape = model.expectShape(operation, OperationShape.class);
    var prefix = operationShape.getTrait(EndpointTrait.class).map(EndpointTrait::getHostPrefix);
    // OpenAPI paths omit the host. Keep a literal operation prefix in the
    // document extension so the client signs the prefixed host.
    // See refs/smithy/docs/source-2.0/spec/endpoint-traits.rst (Client Behavior).
    prefix.ifPresent(pattern -> {
      builder.addShape(operationShape.toBuilder().removeTrait(EndpointTrait.ID).build());
    });
    Model projection = builder.build();
    projection = ModelTransformer.create().removeUnreferencedShapes(projection);

    OpenApiConfig config = new OpenApiConfig();
    config.setService(service.getId());

    // OpenApiConverter selects the service's protocol. Keep the existing
    // AWS JSON selection for services whose models expose multiple
    // protocols. See refs/smithy/smithy-openapi OpenApiConfig#getProtocol.
    service
        .getTrait(AwsJson1_0Trait.class)
        .map(AwsJson1_0Trait::toShapeId)
        .ifPresent(config::setProtocol);

    config.setVersion(OpenApiVersion.VERSION_3_1_0);
    config.setKeepUnusedComponents(true);

    var converted = OpenApiConverter.create().config(config).convertToNode(projection).expectObjectNode();
    var document = converted.withMember("x-aws-service",
        converted.expectObjectMember("x-aws-service").withMember("routes", routes));

    var result = prefix.map(pattern -> document.expectObjectNode()
        .withMember("x-aws-host-prefix", pattern.toString())).orElse(document.expectObjectNode());
    return Node.prettyPrintJson(result) + "\n";
  }

  /**
   * The resolveOperations method checks every requested name before conversion.
   * A caller can select operations declared on resources within the service.
   * If any name is unknown, the command reports the whole list before writing files.
   *
   * See refs/smithy/docs/source-2.0/guides/building-codegen/using-the-semantic-model.rst
   * (TopDownIndex#getContainedOperations).
   */
  private static List<ShapeId> resolveOperations(
      Model model, ServiceShape service, List<String> names) {
    var contained = TopDownIndex.of(model).getContainedOperations(service);
    if (names.isEmpty()) {
      return contained.stream().map(Shape::getId).sorted().toList();
    }

    var available =
        contained.stream().map(Shape::getId).collect(Collectors.groupingBy(ShapeId::getName));

    var missing = names.stream().filter(name -> !available.containsKey(name)).toList();
    if (!missing.isEmpty()) {
      throw new IllegalArgumentException(
          "Unknown operations in " + service.getId() + ": " + missing);
    }

    return names.stream()
        .distinct()
        .flatMap(name -> available.get(name).stream())
        .sorted()
        .toList();
  }
}
