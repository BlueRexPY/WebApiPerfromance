# JS Bun H3 — WS Echo Benchmark

**Tested**: 2026-12-06 15:01:53 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8105/ws/echo`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 3,253.24\* |
| Avg Latency | 3.86626ms |
| Max Latency | 16ms |
| Total Requests | 65,212 |
| Transfer/sec | N/A |
| Port | 8105 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 3.86626 | 8 | 16 |
| Iteration Duration | 36.82ms | 105.92ms | — |
| Checks Passed | 43.77% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 24.43MiB |
| Memory Limit | 1GiB |
| Memory % | 2.39% |
| CPU % | 0.10% |
| PIDs | 8 |

## Raw Output

```
/\      Grafana   /‾‾/  
    /\  /  \     |\  __   /  /   
   /  \/    \    | |/ /  /   ‾‾\ 
  /          \   |   (  |  (‾)  |
 / __________ \  |_|\_\  \_____/ 


     execution: local
        script: /home/admin/Projects/Python/WebApiPerfromance/benchmarks/ws/echo.js
        output: -

     scenarios: (100.00%) 1 scenario, 120 max VUs, 50s max duration (incl. graceful stop):
              * default: 120 looping VUs for 20s (gracefulStop: 30s)


running (01.0s), 120/120 VUs, 12319 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 21552 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 28941 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 31126 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 33259 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 35421 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 37625 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 39771 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 41850 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 44024 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 46089 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 48221 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 50335 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 52505 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 54599 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 56698 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 58770 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 60852 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 62963 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 65071 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_echo_rtt_ms
    ✓ 'p(95)<100' p(95)=8


  █ TOTAL RESULTS 

    checks_total.......: 65212  3253.243229/s
    checks_succeeded...: 43.77% 28548 out of 65212
    checks_failed......: 56.22% 36664 out of 65212

    ✗ ws connected (101)
      ↳  43% — ✓ 28548 / ✗ 36664

    EXECUTION
    iteration_duration..........: avg=36.82ms min=2.45ms   med=21.12ms max=281.83ms p(90)=85.4ms  p(95)=105.92ms
    iterations..................: 65212  3253.243229/s
    vus.........................: 120    min=120       max=120
    vus_max.....................: 120    min=120       max=120

    NETWORK
    data_received...............: 5.6 MB 278 kB/s
    data_sent...................: 14 MB  677 kB/s

    WEBSOCKET
    ws_connecting...............: avg=34.99ms min=298.88µs med=19.87ms max=281.78ms p(90)=85.31ms p(95)=105.79ms
    ws_echo_messages_received...: 28548  1424.17941/s
    ws_echo_messages_sent.......: 28548  1424.17941/s
    ws_echo_rtt_ms..............: avg=3.86626 min=0        med=3       max=16       p(90)=7       p(95)=8       
    ws_msgs_received............: 28548  1424.17941/s
    ws_msgs_sent................: 28548  1424.17941/s
    ws_session_duration.........: avg=36.75ms min=2.4ms    med=21.05ms max=281.79ms p(90)=85.34ms p(95)=105.83ms
    ws_sessions.................: 65212  3253.243229/s




running (20.0s), 000/120 VUs, 65212 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
