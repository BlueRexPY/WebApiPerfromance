# JS Deno H3 — Hello World Benchmark

**Tested**: 2026-12-06 15:04:06 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8106/`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 103,363.16 |
| Avg Latency | 1.20ms |
| Max Latency | 50.11ms |
| Total Requests | 2,069,377 |
| Transfer/sec | 14.69MB |
| Port | 8106 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 51.89MiB |
| Memory Limit | 1GiB |
| Memory % | 5.07% |
| CPU % | 0.00% |
| PIDs | 5 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 1.20ms | 0.95ms | 50.11ms | 96.09% |
| Req/Sec | 52.01k | 5.30k | 62.01k | 77.25% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8106/
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     1.20ms    0.95ms  50.11ms   96.09%
    Req/Sec    52.01k     5.30k   62.01k    77.25%
  2069377 requests in 20.02s, 294.05MB read
Requests/sec: 103363.16
Transfer/sec:     14.69MB
```
