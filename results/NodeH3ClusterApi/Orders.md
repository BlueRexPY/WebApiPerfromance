# JS Node H3 Cluster — Orders Benchmark

**Tested**: 2026-12-06 15:11:29 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8107/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 4,013.63 |
| Avg Latency | 31.70ms |
| Max Latency | 478.90ms |
| Total Requests | 80,347 |
| Transfer/sec | 43.02MB |
| Port | 8107 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 96.96MiB |
| Memory Limit | 1GiB |
| Memory % | 9.47% |
| CPU % | 0.01% |
| PIDs | 29 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 31.70ms | 24.15ms | 478.90ms | 93.63% |
| Req/Sec | 2.02k | 363.54 | 2.66k | 82.75% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8107/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    31.70ms   24.15ms 478.90ms   93.63%
    Req/Sec     2.02k   363.54     2.66k    82.75%
  80347 requests in 20.02s, 861.19MB read
Requests/sec:   4013.63
Transfer/sec:     43.02MB
```
