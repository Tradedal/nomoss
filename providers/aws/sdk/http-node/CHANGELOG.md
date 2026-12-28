# Changelog

## [0.0.15](https://github.com/Tradedal/nomoss/compare/aws-http-node-v0.0.14...aws-http-node-v0.0.15) (2026-12-28)

The Node.js HTTP/2 transport now verifies that the server accepts HTTP/2 before it sends a signed Kinesis shard subscription. If the server selects another protocol, the connection fails before the request leaves the client.

## [0.0.14](https://github.com/Tradedal/nomoss/compare/aws-http-node-v0.0.13...aws-http-node-v0.0.14) (2026-12-23)

### Documentation

Updated the package guide for HTTP client configuration and HTTP/2 streams.
