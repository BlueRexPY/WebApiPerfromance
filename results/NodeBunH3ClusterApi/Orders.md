# JS Bun H3 Cluster — Orders Benchmark

**Tested**: 2026-12-06 15:14:39 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8108/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 8,032.89 |
| Avg Latency | 16.22ms |
| Max Latency | 387.94ms |
| Total Requests | 160,800 |
| Transfer/sec | 85.75MB |
| Port | 8108 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 50.68MiB |
| Memory Limit | 1GiB |
| Memory % | 4.95% |
| CPU % | 1.51% |
| PIDs | 15 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 16.22ms | 15.77ms | 387.94ms | 98.01% |
| Req/Sec | 4.04k | 557.49 | 4.98k | 90.75% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8108/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    16.22ms   15.77ms 387.94ms   98.01%
    Req/Sec     4.04k   557.49     4.98k    90.75%
  160800 requests in 20.02s, 1.68GB read
Requests/sec:   8032.89
Transfer/sec:     85.75MB
```
