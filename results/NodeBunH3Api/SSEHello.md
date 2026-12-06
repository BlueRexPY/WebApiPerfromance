# JS Bun H3 — SSE Hello Benchmark

**Tested**: 2026-12-06 15:02:55 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8105/sse/hello`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 52,627.11 |
| Avg Latency | 2.29ms |
| Max Latency | 12.72ms |
| Total Requests | 1,053,539 |
| Transfer/sec | 12.70MB |
| Port | 8105 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 27.71MiB |
| Memory Limit | 1GiB |
| Memory % | 2.71% |
| CPU % | 0.00% |
| PIDs | 6 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 2.29ms | 548.09us | 12.72ms | 93.17% |
| Req/Sec | 26.47k | 1.77k | 30.30k | 70.75% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8105/sse/hello
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     2.29ms  548.09us  12.72ms   93.17%
    Req/Sec    26.47k     1.77k   30.30k    70.75%
  1053539 requests in 20.02s, 254.20MB read
Requests/sec:  52627.11
Transfer/sec:     12.70MB
```
