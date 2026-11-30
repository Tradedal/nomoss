import java.util.Optional;
import java.util.Set;
import software.amazon.smithy.aws.traits.protocols.AwsQueryTrait;
import software.amazon.smithy.jsonschema.Schema;
import software.amazon.smithy.model.Model;
import software.amazon.smithy.model.knowledge.OperationIndex;
import software.amazon.smithy.model.node.ArrayNode;
import software.amazon.smithy.model.shapes.MemberShape;
import software.amazon.smithy.model.shapes.OperationShape;
import software.amazon.smithy.model.shapes.ShapeType;
import software.amazon.smithy.model.shapes.StructureShape;
import software.amazon.smithy.model.traits.UnitTypeTrait;
import software.amazon.smithy.model.traits.XmlNameTrait;
import software.amazon.smithy.openapi.fromsmithy.Context;
import software.amazon.smithy.openapi.fromsmithy.OpenApiProtocol;
import software.amazon.smithy.openapi.model.MediaTypeObject;
import software.amazon.smithy.openapi.model.OperationObject;
import software.amazon.smithy.openapi.model.RequestBodyObject;
import software.amazon.smithy.openapi.model.ResponseObject;

/**
 * The AwsQueryOpenApiProtocol class keeps the Smithy member names in the input
 * schema that the generator uses for the public method. For a member with
 * {@code xmlName}, callers use the modeled name and the method sends the name
 * specified by the trait.
 *
 * @see "AWS Query protocol, Query key resolution"
 */
public final class AwsQueryOpenApiProtocol implements OpenApiProtocol<AwsQueryTrait> {
  /**
   * The FORM_PROPERTY_TYPES set covers values the converter can describe
   * with their original scalar schema. Other Query values can require a
   * different wire representation, such as Base64 for a blob.
   */
  private static final Set<ShapeType> FORM_PROPERTY_TYPES = Set.of(
      ShapeType.STRING,
      ShapeType.ENUM,
      ShapeType.BOOLEAN,
      ShapeType.BYTE,
      ShapeType.SHORT,
      ShapeType.INTEGER,
      ShapeType.LONG,
      ShapeType.INT_ENUM);

  @Override
  public Class<AwsQueryTrait> getProtocolType() {
    return AwsQueryTrait.class;
  }

  @Override
  public String getOperationMethod(Context<AwsQueryTrait> context, OperationShape operation) {
    return "POST";
  }

  @Override
  public String getOperationUri(Context<AwsQueryTrait> context, OperationShape operation) {
    return "/";
  }

  /**
   * The createOperation method lets the generator tell whether an XML reply
   * carries a modeled result. If Smithy declares a {@code Unit} output, the
   * generated client checks for the operation's response element and returns
   * no value.
   *
   * @see OpenApiProtocol#createOperation
   * @see "AWS Query protocol, Response serialization"
   */
  @Override
  public Optional<Operation> createOperation(
      Context<AwsQueryTrait> context, OperationShape operation) {
    Model model = context.getModel();
    StructureShape input = model.expectShape(operation.getInputShape(), StructureShape.class);
    var output = operation.getOutputShape();

    var errors =
        OperationIndex.of(model).getErrors(operation).stream()
            .map(error -> context.createRef(error).toNode())
            .collect(ArrayNode.collect());

    var success = ResponseObject.builder().description("Successful AWS Query response");

    Optional.of(output)
        .filter(id -> !id.equals(UnitTypeTrait.UNIT))
        .map(context::createRef)
        .map(schema -> MediaTypeObject.builder().schema(schema).build())
        .ifPresent(content -> success.putContent("text/xml", content));

    var inputSchema = AwsJsonOpenApiExtension.operationInputRef(context, operation);
    var projected =
        OperationObject.builder()
            .operationId(operation.getId().getName())
            .putResponse("200", success.build())
            .putExtension("x-aws-input", inputSchema.toNode())
            .putExtension("x-aws-errors", errors);

    formBody(model, input, inputSchema).ifPresent(projected::requestBody);

    return Optional.of(Operation.create(
        getOperationMethod(context, operation), getOperationUri(context, operation), projected));
  }

  /**
   * The formBody method lets OpenAPI readers use the input schema as a form
   * when the input has members and each member maps to one field with its
   * modeled name and type. When this method leaves the form out, the
   * generator can build it from the operation's full input schema.
   *
   * @see "AWS Query protocol, x-www-form-urlencoded shape serialization"
   */
  private static Optional<RequestBodyObject> formBody(
      Model model, StructureShape input, Schema inputSchema) {
    var members = input.members();
    if (members.isEmpty()) {
      return Optional.empty();
    }

    var canUseModeledSchema = members.stream().allMatch(member -> isFormProperty(model, member));
    if (!canUseModeledSchema) {
      return Optional.empty();
    }

    var content = MediaTypeObject.builder().schema(inputSchema).build();
    return Optional.of(RequestBodyObject.builder()
        .required(true)
        .putContent("application/x-www-form-urlencoded", content)
        .build());
  }

  /**
   * The isFormProperty method checks whether an OpenAPI property can describe
   * one field as AWS receives it. AWS Query uses {@code xmlName} to replace
   * a member's key and gives each item in a list a numbered key.
   *
   * @see "AWS Query protocol, Query key resolution"
   * @see "AWS Query protocol, x-www-form-urlencoded shape serialization"
   */
  private static boolean isFormProperty(Model model, MemberShape member) {
    if (member.hasTrait(XmlNameTrait.ID)) {
      return false;
    }

    return FORM_PROPERTY_TYPES.contains(model.expectShape(member.getTarget()).getType());
  }
}
