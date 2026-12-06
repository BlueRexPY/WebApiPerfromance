# PHP Laravel — Hello World Benchmark

**Tested**: 2026-12-06 00:05:37 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8037/`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 41,117.34 |
| Avg Latency | 18.16ms |
| Max Latency | 82.24ms |
| Total Requests | 823,137 |
| Transfer/sec | 7.33MB |
| Port | 8037 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 58.35MiB |
| Memory Limit | 1GiB |
| Memory % | 5.70% |
| CPU % | 0.13% |
| PIDs | 65 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 18.16ms | 24.67ms | 82.24ms | 79.34% |
| Req/Sec | 20.69k | 5.09k | 35.91k | 64.25% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8037/
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    18.16ms   24.67ms  82.24ms   79.34%
    Req/Sec    20.69k     5.09k   35.91k    64.25%
  823137 requests in 20.02s, 146.80MB read
Requests/sec:  41117.34
Transfer/sec:      7.33MB
```
