# SSE Orders Performance Test Results — Summary

**Generated**: 2026-12-06 15:16:46 UTC
**Test Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:PORT/sse/orders`

**Test Configuration**:

- Threads: 2
- Connections: 120
- Duration: 20 seconds
- Endpoint: `/sse/orders` (SSE Orders)

## Results

| Framework               | Port | Req/sec   | Avg Latency | Max Latency | Total Requests | Transfer/sec | Memory   |
| ----------------------- | ---- | --------- | ----------- | ----------- | -------------- | ------------ | -------- |
| C# .NET API             | 8001 | 11,747.36 | 11.75ms     | 105.09ms    | 235,125        | 139.69MB     | 61.12MiB |
| Rust Laravel            | 8103 | 6,230.16  | 19.23ms     | 41.84ms     | 124,682        | 85.41MB      | 41MiB    |
| Go Fiber                | 8008 | 5,315.22  | 32.73ms     | 422.28ms    | 106,542        | 62.34MB      | 47.11MiB |
| Go Gin                  | 8066 | 5,252.79  | 34.85ms     | 606.30ms    | 105,362        | 61.63MB      | 74.04MiB |
| Go Echo                 | 8096 | 5,238.62  | 33.05ms     | 369.16ms    | 105,077        | 61.46MB      | 56.5MiB  |
| Go Chi                  | 8023 | 4,270.77  | 31.38ms     | 206.66ms    | 85,787         | 50.10MB      | 70.92MiB |
| JS Node Bun Cluster     | 8047 | 4,080.44  | 30.14ms     | 336.11ms    | 81,621         | 47.42MB      | 223.7MiB |
| JS Bun H3 Cluster       | 8108 | 3,631.77  | 39.26ms     | 751.25ms    | 72,725         | 42.38MB      | 66.14MiB |
| JS Bun                  | 8002 | 2,435.01  | 50.49ms     | 377.13ms    | 48,720         | 28.30MB      | 62.29MiB |
| JS Node Express Cluster | 8041 | 2,393.14  | 52.12ms     | 777.49ms    | 47,878         | 28.75MB      | 111.1MiB |
| JS Bun H3               | 8105 | 2,193.72  | 55.14ms     | 290.53ms    | 43,927         | 25.60MB      | 37.09MiB |
| Go Laravel              | 8102 | 2,162.19  | 55.53ms     | 329.21ms    | 43,275         | 29.64MB      | 42.21MiB |
| JS Node H3 Cluster      | 8107 | 1,746.54  | 72.78ms     | 672.36ms    | 34,971         | 21.06MB      | 103.2MiB |
| JS Deno H3              | 8106 | 1,562.74  | 79.99ms     | 697.57ms    | 31,300         | 18.72MB      | 127.1MiB |
| JS Node Express         | 8014 | 1,529.82  | 79.13ms     | 524.46ms    | 30,616         | 18.38MB      | 52.31MiB |
| JS Node H3              | 8104 | 1,227.02  | 98.82ms     | 560.61ms    | 24,569         | 14.80MB      | 51.32MiB |

**Note**: \* = Non-2xx or 3xx responses occurred during the test
