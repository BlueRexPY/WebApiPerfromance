# JS Node H3 Cluster — SSE Orders Benchmark

**Tested**: 2026-12-06 15:13:23 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8107/sse/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 1,746.54 |
| Avg Latency | 72.78ms |
| Max Latency | 672.36ms |
| Total Requests | 34,971 |
| Transfer/sec | 21.06MB |
| Port | 8107 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 103.2MiB |
| Memory Limit | 1GiB |
| Memory % | 10.08% |
| CPU % | 0.00% |
| PIDs | 29 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 72.78ms | 47.72ms | 672.36ms | 97.61% |
| Req/Sec | 0.88k | 164.77 | 1.17k | 83.75% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8107/sse/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    72.78ms   47.72ms 672.36ms   97.61%
    Req/Sec     0.88k   164.77     1.17k    83.75%
  34971 requests in 20.02s, 421.69MB read
Requests/sec:   1746.54
Transfer/sec:     21.06MB
```
