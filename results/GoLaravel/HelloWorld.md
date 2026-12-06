# Go Laravel — Hello World Benchmark

**Tested**: 2026-12-06 00:11:07 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8102/`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 59,901.78 |
| Avg Latency | 2.19ms |
| Max Latency | 52.69ms |
| Total Requests | 1,199,236 |
| Transfer/sec | 14.00MB |
| Port | 8102 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 16.29MiB |
| Memory Limit | 1GiB |
| Memory % | 1.59% |
| CPU % | 0.00% |
| PIDs | 64 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 2.19ms | 1.89ms | 52.69ms | 87.33% |
| Req/Sec | 30.14k | 3.55k | 39.83k | 72.00% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8102/
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     2.19ms    1.89ms  52.69ms   87.33%
    Req/Sec    30.14k     3.55k   39.83k    72.00%
  1199236 requests in 20.02s, 280.20MB read
Requests/sec:  59901.78
Transfer/sec:     14.00MB
```
