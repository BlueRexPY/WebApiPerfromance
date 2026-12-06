# JS Bun H3 — Hello World Benchmark

**Tested**: 2026-12-06 15:01:03 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8105/`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 128,552.56 |
| Avg Latency | 0.96ms |
| Max Latency | 46.55ms |
| Total Requests | 2,572,850 |
| Transfer/sec | 18.27MB |
| Port | 8105 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 10.37MiB |
| Memory Limit | 1GiB |
| Memory % | 1.01% |
| CPU % | 0.34% |
| PIDs | 5 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 0.96ms | 0.88ms | 46.55ms | 96.33% |
| Req/Sec | 64.65k | 6.58k | 85.54k | 70.50% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8105/
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     0.96ms    0.88ms  46.55ms   96.33%
    Req/Sec    64.65k     6.58k   85.54k    70.50%
  2572850 requests in 20.01s, 365.60MB read
Requests/sec: 128552.56
Transfer/sec:     18.27MB
```
