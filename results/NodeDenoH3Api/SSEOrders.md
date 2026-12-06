# JS Deno H3 — SSE Orders Benchmark

**Tested**: 2026-12-06 15:06:25 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8106/sse/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 1,562.74 |
| Avg Latency | 79.99ms |
| Max Latency | 697.57ms |
| Total Requests | 31,300 |
| Transfer/sec | 18.72MB |
| Port | 8106 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 127.1MiB |
| Memory Limit | 1GiB |
| Memory % | 12.41% |
| CPU % | 0.00% |
| PIDs | 5 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 79.99ms | 41.98ms | 697.57ms | 97.54% |
| Req/Sec | 789.39 | 153.94 | 1.15k | 74.12% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8106/sse/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    79.99ms   41.98ms 697.57ms   97.54%
    Req/Sec   789.39    153.94     1.15k    74.12%
  31300 requests in 20.03s, 374.87MB read
Requests/sec:   1562.74
Transfer/sec:     18.72MB
```
