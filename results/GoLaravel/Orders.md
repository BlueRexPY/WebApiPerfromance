# Go Laravel — Orders Benchmark

**Tested**: 2026-12-06 00:11:33 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8102/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 5,315.99 |
| Avg Latency | 28.17ms |
| Max Latency | 699.65ms |
| Total Requests | 106,439 |
| Transfer/sec | 58.69MB |
| Port | 8102 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 42.98MiB |
| Memory Limit | 1GiB |
| Memory % | 4.20% |
| CPU % | 0.00% |
| PIDs | 64 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 28.17ms | 47.70ms | 699.65ms | 97.91% |
| Req/Sec | 2.67k | 471.46 | 3.18k | 94.00% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8102/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    28.17ms   47.70ms 699.65ms   97.91%
    Req/Sec     2.67k   471.46     3.18k    94.00%
  106439 requests in 20.02s, 1.15GB read
Requests/sec:   5315.99
Transfer/sec:     58.69MB
```
