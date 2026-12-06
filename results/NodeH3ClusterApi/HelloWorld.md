# JS Node H3 Cluster — Hello World Benchmark

**Tested**: 2026-12-06 15:11:02 UTC
**Command**: `wrk -t 2 -c 120 -d 20s http://127.0.0.1:8107/`

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 112,386.01 |
| Avg Latency | 1.77ms |
| Max Latency | 180.98ms |
| Total Requests | 2,249,983 |
| Transfer/sec | 20.79MB |
| Port | 8107 |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 67.75MiB |
| Memory Limit | 1GiB |
| Memory % | 6.62% |
| CPU % | 0.02% |
| PIDs | 21 |

## Thread Stats

| Stat | Avg | Stdev | Max | +/- Stdev |
| --- | --- | --- | --- | --- |
| Latency | 1.77ms | 5.78ms | 180.98ms | 98.05% |
| Req/Sec | 56.55k | 11.16k | 75.65k | 86.00% |

## Raw Output

```
Running 20s test @ http://127.0.0.1:8107/
  2 threads and 120 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency     1.77ms    5.78ms 180.98ms   98.05%
    Req/Sec    56.55k    11.16k   75.65k    86.00%
  2249983 requests in 20.02s, 416.28MB read
Requests/sec: 112386.01
Transfer/sec:     20.79MB
```
