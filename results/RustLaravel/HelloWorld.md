# Rust Laravel — Hello World Benchmark

**Tested**: 2026-12-06 00:13:02 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8103/`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 114,362.49 |
| Avg Latency | 1.05ms |
| Max Latency | 35.59ms |
| Total Requests | 2,289,307 |
| Transfer/sec | 26.72MB |
| Port | 8103 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 19.79MiB |
| Memory Limit | 1GiB |
| Memory % | 1.93% |
| CPU % | 0.00% |
| PIDs | 4 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 1.05ms | 478.62us | 35.59ms | 80.33% |
| Req/Sec | 57.55k | 9.04k | 82.49k | 64.50% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8103/
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     1.05ms  478.62us  35.59ms   80.33%
    Req/Sec    57.55k     9.04k   82.49k    64.50%
  2289307 requests in 20.02s, 534.90MB read
Requests/sec: 114362.49
Transfer/sec:     26.72MB
```
