permit (
  principal,
  action == Action::"Delete",
  resource is Resource
)
unless {
  context.environment == "prod" && resource.protected
};
