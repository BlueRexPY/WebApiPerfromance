# JS Node H3 Cluster — SSE Hello Benchmark

**Tested**: 2026-12-06 15:12:57 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8107/sse/hello`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 49,137.51 |
| Avg Latency | 3.45ms |
| Max Latency | 439.23ms |
| Total Requests | 983,585 |
| Transfer/sec | 14.85MB |
| Port | 8107 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 93.08MiB |
| Memory Limit | 1GiB |
| Memory % | 9.09% |
| CPU % | 0.03% |
| PIDs | 29 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 3.45ms | 9.12ms | 439.23ms | 97.56% |
| Req/Sec | 24.71k | 4.56k | 29.69k | 93.25% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8107/sse/hello
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     3.45ms    9.12ms 439.23ms   97.56%
    Req/Sec    24.71k     4.56k   29.69k    93.25%
  983585 requests in 20.02s, 297.35MB read
Requests/sec:  49137.51
Transfer/sec:     14.85MB
```
