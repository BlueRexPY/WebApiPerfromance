# JS Deno H3 — Orders Benchmark

**Tested**: 2026-12-06 15:04:33 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8106/orders`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 3,636.16 |
| Avg Latency | 35.38ms |
| Max Latency | 455.93ms |
| Total Requests | 72,847 |
| Transfer/sec | 38.82MB |
| Port | 8106 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 62.6MiB |
| Memory Limit | 1GiB |
| Memory % | 6.11% |
| CPU % | 0.01% |
| PIDs | 5 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 35.38ms | 26.95ms | 455.93ms | 98.03% |
| Req/Sec | 1.84k | 248.27 | 2.21k | 83.12% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8106/orders
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency    35.38ms   26.95ms 455.93ms   98.03%
    Req/Sec     1.84k   248.27     2.21k    83.12%
  72847 requests in 20.03s, 777.67MB read
Requests/sec:   3636.16
Transfer/sec:     38.82MB
```
