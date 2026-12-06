# JS Node H3 — Hello World Benchmark

**Tested**: 2026-12-06 14:57:55 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8104/`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 78,490.73 |
| Avg Latency | 2.04ms |
| Max Latency | 269.06ms |
| Total Requests | 1,571,393 |
| Transfer/sec | 14.52MB |
| Port | 8104 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 28.01MiB |
| Memory Limit | 1GiB |
| Memory % | 2.74% |
| CPU % | 0.00% |
| PIDs | 7 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 2.04ms | 8.14ms | 269.06ms | 99.40% |
| Req/Sec | 39.48k | 4.69k | 47.39k | 83.75% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8104/
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     2.04ms    8.14ms 269.06ms   99.40%
    Req/Sec    39.48k     4.69k   47.39k    83.75%
  1571393 requests in 20.02s, 290.73MB read
Requests/sec:  78490.73
Transfer/sec:     14.52MB
```
