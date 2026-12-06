# Rust Laravel — SSE Orders Benchmark

**Tested**: 2026-12-06 00:14:21 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8103/sse/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 6,230.16 |
| Avg Latency | 19.23ms |
| Max Latency | 41.84ms |
| Total Requests | 124,682 |
| Transfer/sec | 85.41MB |
| Port | 8103 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 41MiB |
| Memory Limit | 1GiB |
| Memory % | 4.00% |
| CPU % | 0.01% |
| PIDs | 4 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 19.23ms | 5.75ms | 41.84ms | 68.93% |
| Req/Sec | 3.13k | 414.20 | 4.02k | 64.00% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8103/sse/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    19.23ms    5.75ms  41.84ms   68.93%
    Req/Sec     3.13k   414.20     4.02k    64.00%
  124682 requests in 20.01s, 1.67GB read
Requests/sec:   6230.16
Transfer/sec:     85.41MB
```
