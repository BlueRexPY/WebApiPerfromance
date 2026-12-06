# JS Bun H3 — Orders Benchmark

**Tested**: 2026-12-06 15:01:29 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8105/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 4,946.92 |
| Avg Latency | 27.96ms |
| Max Latency | 566.15ms |
| Total Requests | 99,029 |
| Transfer/sec | 52.81MB |
| Port | 8105 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 25.56MiB |
| Memory Limit | 1GiB |
| Memory % | 2.50% |
| CPU % | 0.79% |
| PIDs | 5 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 27.96ms | 35.25ms | 566.15ms | 97.97% |
| Req/Sec | 2.49k | 389.72 | 2.86k | 96.50% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8105/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    27.96ms   35.25ms 566.15ms   97.97%
    Req/Sec     2.49k   389.72     2.86k    96.50%
  99029 requests in 20.02s, 1.03GB read
Requests/sec:   4946.92
Transfer/sec:     52.81MB
```
