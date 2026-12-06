# JS Bun H3 Cluster — SSE Orders Benchmark

**Tested**: 2026-12-06 15:16:31 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8108/sse/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 3,631.77 |
| Avg Latency | 39.26ms |
| Max Latency | 751.25ms |
| Total Requests | 72,725 |
| Transfer/sec | 42.38MB |
| Port | 8108 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 66.14MiB |
| Memory Limit | 1GiB |
| Memory % | 6.46% |
| CPU % | 1.01% |
| PIDs | 21 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 39.26ms | 52.67ms | 751.25ms | 97.59% |
| Req/Sec | 1.83k | 331.29 | 2.20k | 96.00% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8108/sse/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    39.26ms   52.67ms 751.25ms   97.59%
    Req/Sec     1.83k   331.29     2.20k    96.00%
  72725 requests in 20.02s, 848.65MB read
Requests/sec:   3631.77
Transfer/sec:     42.38MB
```
