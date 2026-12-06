# Go Laravel — SSE Orders Benchmark

**Tested**: 2026-12-06 00:12:25 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8102/sse/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,162.19 |
| Avg Latency | 55.53ms |
| Max Latency | 329.21ms |
| Total Requests | 43,275 |
| Transfer/sec | 29.64MB |
| Port | 8102 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 42.21MiB |
| Memory Limit | 1GiB |
| Memory % | 4.12% |
| CPU % | 0.00% |
| PIDs | 64 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 55.53ms | 17.09ms | 329.21ms | 72.81% |
| Req/Sec | 1.09k | 84.50 | 1.30k | 69.50% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8102/sse/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    55.53ms   17.09ms 329.21ms   72.81%
    Req/Sec     1.09k    84.50     1.30k    69.50%
  43275 requests in 20.01s, 593.13MB read
Requests/sec:   2162.19
Transfer/sec:     29.64MB
```
