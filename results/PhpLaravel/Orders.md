# PHP Laravel — Orders Benchmark

**Tested**: 2026-12-06 00:06:03 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8037/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 5,143.62 |
| Avg Latency | 32.29ms |
| Max Latency | 194.11ms |
| Total Requests | 103,057 |
| Transfer/sec | 56.01MB |
| Port | 8037 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 65.89MiB |
| Memory Limit | 1GiB |
| Memory % | 6.43% |
| CPU % | 0.13% |
| PIDs | 65 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 32.29ms | 33.06ms | 194.11ms | 79.59% |
| Req/Sec | 2.59k | 0.88k | 5.04k | 66.25% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8037/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    32.29ms   33.06ms 194.11ms   79.59%
    Req/Sec     2.59k     0.88k    5.04k    66.25%
  103057 requests in 20.04s, 1.10GB read
Requests/sec:   5143.62
Transfer/sec:     56.01MB
```
