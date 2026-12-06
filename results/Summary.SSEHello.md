# SSE Hello Performance Test Results — Summary

**Generated**: 2026-12-06 15:16:46 UTC
**Test Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:PORT/sse/hello`

**Test Configuration**:

- Threads: 2
- Connections: 120
- Duration: 20 seconds
- Endpoint: `/sse/hello` (SSE Hello)

## Results

| Framework               | Port | Req/sec   | Avg Latency | Max Latency | Total Requests | Transfer/sec | Memory   |
| ----------------------- | ---- | --------- | ----------- | ----------- | -------------- | ------------ | -------- |
| JS Node Bun Cluster     | 8047 | 94,123.93 | 1.68ms      | 56.81ms     | 1,882,803      | 17.23MB      | 89.19MiB |
| JS Bun H3 Cluster       | 8108 | 91,713.04 | 1.40ms      | 27.87ms     | 1,836,630      | 22.13MB      | 50.24MiB |
| C# .NET API             | 8001 | 87,282.52 | 6.67ms      | 74.26ms     | 1,747,041      | 18.98MB      | 34.82MiB |
| Rust Laravel            | 8103 | 66,213.16 | 1.81ms      | 8.75ms      | 1,325,367      | 23.49MB      | 33.16MiB |
| JS Bun                  | 8002 | 63,616.51 | 1.93ms      | 56.25ms     | 1,272,418      | 11.65MB      | 33.51MiB |
| JS Bun H3               | 8105 | 52,627.11 | 2.29ms      | 12.72ms     | 1,053,539      | 12.70MB      | 27.71MiB |
| JS Node H3 Cluster      | 8107 | 49,137.51 | 3.45ms      | 439.23ms    | 983,585        | 14.85MB      | 93.08MiB |
| Go Laravel              | 8102 | 40,783.82 | 3.04ms      | 31.91ms     | 816,841        | 14.47MB      | 43.68MiB |
| Go Chi                  | 8023 | 37,095.55 | 17.36ms     | 87.12ms     | 743,748        | 8.31MB       | 54.39MiB |
| Go Fiber                | 8008 | 37,084.54 | 8.42ms      | 79.59ms     | 744,604        | 8.84MB       | 19MiB    |
| Go Gin                  | 8066 | 35,426.96 | 18.40ms     | 84.58ms     | 709,686        | 7.94MB       | 23.08MiB |
| JS Node H3              | 8104 | 28,903.66 | 4.57ms      | 332.81ms    | 578,420        | 8.74MB       | 40.88MiB |
| JS Deno H3              | 8106 | 28,290.33 | 4.26ms      | 18.40ms     | 566,220        | 7.34MB       | 79.22MiB |
| Go Echo                 | 8096 | 27,351.46 | 12.53ms     | 95.98ms     | 548,938        | 6.13MB       | 17.4MiB  |
| JS Node Express Cluster | 8041 | 25,762.42 | 6.57ms      | 357.08ms    | 515,701        | 6.34MB       | 103.8MiB |
| JS Node Express         | 8014 | 19,205.29 | 8.21ms      | 602.22ms    | 384,118        | 4.73MB       | 44.23MiB |

**Note**: \* = Non-2xx or 3xx responses occurred during the test
