# JS Bun H3 Cluster — SSE Hello Benchmark

**Tested**: 2026-12-06 15:16:05 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8108/sse/hello`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 91,713.04 |
| Avg Latency | 1.40ms |
| Max Latency | 27.87ms |
| Total Requests | 1,836,630 |
| Transfer/sec | 22.13MB |
| Port | 8108 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 50.24MiB |
| Memory Limit | 1GiB |
| Memory % | 4.91% |
| CPU % | 0.53% |
| PIDs | 15 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 1.40ms | 1.07ms | 27.87ms | 93.81% |
| Req/Sec | 46.15k | 3.80k | 55.81k | 71.75% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8108/sse/hello
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     1.40ms    1.07ms  27.87ms   93.81%
    Req/Sec    46.15k     3.80k   55.81k    71.75%
  1836630 requests in 20.03s, 443.14MB read
Requests/sec:  91713.04
Transfer/sec:     22.13MB
```
