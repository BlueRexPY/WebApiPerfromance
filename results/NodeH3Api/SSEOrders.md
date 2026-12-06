# JS Node H3 — SSE Orders Benchmark

**Tested**: 2026-12-06 15:00:13 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8104/sse/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 1,227.02 |
| Avg Latency | 98.82ms |
| Max Latency | 560.61ms |
| Total Requests | 24,569 |
| Transfer/sec | 14.80MB |
| Port | 8104 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 51.32MiB |
| Memory Limit | 1GiB |
| Memory % | 5.01% |
| CPU % | 0.02% |
| PIDs | 11 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 98.82ms | 27.48ms | 560.61ms | 97.61% |
| Req/Sec | 616.71 | 81.11 | 790.00 | 85.00% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8104/sse/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    98.82ms   27.48ms 560.61ms   97.61%
    Req/Sec   616.71     81.11   790.00     85.00%
  24569 requests in 20.02s, 296.26MB read
Requests/sec:   1227.02
Transfer/sec:     14.80MB
```
