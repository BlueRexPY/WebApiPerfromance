# JS Bun H3 — SSE Orders Benchmark

**Tested**: 2026-12-06 15:03:21 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8105/sse/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,193.72 |
| Avg Latency | 55.14ms |
| Max Latency | 290.53ms |
| Total Requests | 43,927 |
| Transfer/sec | 25.60MB |
| Port | 8105 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 37.09MiB |
| Memory Limit | 1GiB |
| Memory % | 3.62% |
| CPU % | 0.92% |
| PIDs | 9 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 55.14ms | 13.12ms | 290.53ms | 98.08% |
| Req/Sec | 1.10k | 121.79 | 1.26k | 92.00% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8105/sse/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    55.14ms   13.12ms 290.53ms   98.08%
    Req/Sec     1.10k   121.79     1.26k    92.00%
  43927 requests in 20.02s, 512.60MB read
Requests/sec:   2193.72
Transfer/sec:     25.60MB
```
