# JS Node H3 — SSE Hello Benchmark

**Tested**: 2026-12-06 14:59:47 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8104/sse/hello`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 28,903.66 |
| Avg Latency | 4.57ms |
| Max Latency | 332.81ms |
| Total Requests | 578,420 |
| Transfer/sec | 8.74MB |
| Port | 8104 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 40.88MiB |
| Memory Limit | 1GiB |
| Memory % | 3.99% |
| CPU % | 0.02% |
| PIDs | 11 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 4.57ms | 8.48ms | 332.81ms | 99.57% |
| Req/Sec | 14.54k | 1.37k | 16.50k | 91.25% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8104/sse/hello
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     4.57ms    8.48ms 332.81ms   99.57%
    Req/Sec    14.54k     1.37k   16.50k    91.25%
  578420 requests in 20.01s, 174.86MB read
Requests/sec:  28903.66
Transfer/sec:      8.74MB
```
