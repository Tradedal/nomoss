forbid (
  principal,
  action == Action::"Delete",
  resource is Resource
)
when {
  context.environment == "prod" && resource.protected
};
