# JS Bun H3 Cluster — Hello World Benchmark

**Tested**: 2026-12-06 15:14:13 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8108/`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 169,114.82 |
| Avg Latency | 745.42us |
| Max Latency | 33.67ms |
| Total Requests | 3,384,755 |
| Transfer/sec | 24.03MB |
| Port | 8108 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 27.31MiB |
| Memory Limit | 1GiB |
| Memory % | 2.67% |
| CPU % | 0.64% |
| PIDs | 15 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 745.42us | 839.39us | 33.67ms | 97.02% |
| Req/Sec | 85.07k | 7.17k | 101.19k | 68.50% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8108/
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   745.42us  839.39us  33.67ms   97.02%
    Req/Sec    85.07k     7.17k  101.19k    68.50%
  3384755 requests in 20.01s, 480.97MB read
Requests/sec: 169114.82
Transfer/sec:     24.03MB
```
