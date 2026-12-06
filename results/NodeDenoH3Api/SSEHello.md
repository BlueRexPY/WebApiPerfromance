# JS Deno H3 — SSE Hello Benchmark

**Tested**: 2026-12-06 15:05:59 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8106/sse/hello`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 28,290.33 |
| Avg Latency | 4.26ms |
| Max Latency | 18.40ms |
| Total Requests | 566,220 |
| Transfer/sec | 7.34MB |
| Port | 8106 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 79.22MiB |
| Memory Limit | 1GiB |
| Memory % | 7.74% |
| CPU % | 0.01% |
| PIDs | 5 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 4.26ms | 1.12ms | 18.40ms | 90.19% |
| Req/Sec | 14.23k | 1.59k | 17.07k | 83.25% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8106/sse/hello
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     4.26ms    1.12ms  18.40ms   90.19%
    Req/Sec    14.23k     1.59k   17.07k    83.25%
  566220 requests in 20.01s, 146.88MB read
Requests/sec:  28290.33
Transfer/sec:      7.34MB
```
