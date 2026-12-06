# Go Laravel — SSE Hello Benchmark

**Tested**: 2026-12-06 00:11:59 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8102/sse/hello`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 40,783.82 |
| Avg Latency | 3.04ms |
| Max Latency | 31.91ms |
| Total Requests | 816,841 |
| Transfer/sec | 14.47MB |
| Port | 8102 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 43.68MiB |
| Memory Limit | 1GiB |
| Memory % | 4.27% |
| CPU % | 0.00% |
| PIDs | 64 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 3.04ms | 1.63ms | 31.91ms | 79.44% |
| Req/Sec | 20.52k | 1.89k | 25.95k | 73.25% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8102/sse/hello
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     3.04ms    1.63ms  31.91ms   79.44%
    Req/Sec    20.52k     1.89k   25.95k    73.25%
  816841 requests in 20.03s, 289.79MB read
Requests/sec:  40783.82
Transfer/sec:     14.47MB
```
