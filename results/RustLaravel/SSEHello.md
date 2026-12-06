# Rust Laravel — SSE Hello Benchmark

**Tested**: 2026-12-06 00:13:54 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8103/sse/hello`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 66,213.16 |
| Avg Latency | 1.81ms |
| Max Latency | 8.75ms |
| Total Requests | 1,325,367 |
| Transfer/sec | 23.49MB |
| Port | 8103 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 33.16MiB |
| Memory Limit | 1GiB |
| Memory % | 3.24% |
| CPU % | 0.01% |
| PIDs | 4 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 1.81ms | 715.68us | 8.75ms | 74.04% |
| Req/Sec | 33.30k | 5.25k | 48.31k | 71.25% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8103/sse/hello
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     1.81ms  715.68us   8.75ms   74.04%
    Req/Sec    33.30k     5.25k   48.31k    71.25%
  1325367 requests in 20.02s, 470.20MB read
Requests/sec:  66213.16
Transfer/sec:     23.49MB
```
