# JS Node H3 — Orders Benchmark

**Tested**: 2026-12-06 14:58:21 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8104/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,926.82 |
| Avg Latency | 42.76ms |
| Max Latency | 487.73ms |
| Total Requests | 58,603 |
| Transfer/sec | 31.37MB |
| Port | 8104 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 48.7MiB |
| Memory Limit | 1GiB |
| Memory % | 4.76% |
| CPU % | 0.00% |
| PIDs | 11 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 42.76ms | 24.34ms | 487.73ms | 98.38% |
| Req/Sec | 1.47k | 193.75 | 1.72k | 93.25% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8104/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    42.76ms   24.34ms 487.73ms   98.38%
    Req/Sec     1.47k   193.75     1.72k    93.25%
  58603 requests in 20.02s, 628.13MB read
Requests/sec:   2926.82
Transfer/sec:     31.37MB
```
