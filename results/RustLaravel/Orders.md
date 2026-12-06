# Rust Laravel — Orders Benchmark

**Tested**: 2026-12-06 00:13:28 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8103/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 13,696.46 |
| Avg Latency | 10.21ms |
| Max Latency | 409.96ms |
| Total Requests | 274,137 |
| Transfer/sec | 151.21MB |
| Port | 8103 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 34.24MiB |
| Memory Limit | 1GiB |
| Memory % | 3.34% |
| CPU % | 0.03% |
| PIDs | 4 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 10.21ms | 16.72ms | 409.96ms | 98.65% |
| Req/Sec | 6.89k | 1.14k | 8.77k | 79.75% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8103/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    10.21ms   16.72ms 409.96ms   98.65%
    Req/Sec     6.89k     1.14k    8.77k    79.75%
  274137 requests in 20.02s, 2.96GB read
Requests/sec:  13696.46
Transfer/sec:    151.21MB
```
