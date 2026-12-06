# JS Bun H3 Cluster — WS Echo Benchmark

**Tested**: 2026-12-06 15:15:03 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8108/ws/echo`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 3,283.06\* |
| Avg Latency | 2.380017ms |
| Max Latency | 26ms |
| Total Requests | 65,786 |
| Transfer/sec | N/A |
| Port | 8108 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 2.380017 | 7 | 26 |
| Iteration Duration | 36.49ms | 110.52ms | — |
| Checks Passed | 44.42% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 48.65MiB |
| Memory Limit | 1GiB |
| Memory % | 4.75% |
| CPU % | 0.24% |
| PIDs | 20 |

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


running (01.0s), 120/120 VUs, 15989 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 24497 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 30097 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 32257 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 34375 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 36482 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 38554 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 40631 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 42723 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 44790 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 46907 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 49037 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 51134 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 53241 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 55336 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 57407 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 59425 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 61468 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 63545 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 65656 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_echo_rtt_ms
    ✓ 'p(95)<100' p(95)=7


  █ TOTAL RESULTS 

    checks_total.......: 65786  3283.059605/s
    checks_succeeded...: 44.42% 29225 out of 65786
    checks_failed......: 55.57% 36561 out of 65786

    ✗ ws connected (101)
      ↳  44% — ✓ 29225 / ✗ 36561

    EXECUTION
    iteration_duration..........: avg=36.49ms  min=342.89µs med=21.85ms max=321.79ms p(90)=87.35ms p(95)=110.52ms
    iterations..................: 65786  3283.059605/s
    vus.........................: 120    min=120       max=120
    vus_max.....................: 120    min=120       max=120

    NETWORK
    data_received...............: 5.7 MB 284 kB/s
    data_sent...................: 14 MB  684 kB/s

    WEBSOCKET
    ws_connecting...............: avg=35.28ms  min=216.27µs med=20.87ms max=321.73ms p(90)=87.25ms p(95)=110.4ms 
    ws_echo_messages_received...: 29225  1458.477745/s
    ws_echo_messages_sent.......: 29225  1458.477745/s
    ws_echo_rtt_ms..............: avg=2.380017 min=0        med=2       max=26       p(90)=5       p(95)=7       
    ws_msgs_received............: 29225  1458.477745/s
    ws_msgs_sent................: 29225  1458.477745/s
    ws_session_duration.........: avg=36.42ms  min=320.72µs med=21.79ms max=321.75ms p(90)=87.27ms p(95)=110.45ms
    ws_sessions.................: 65786  3283.059605/s




running (20.0s), 000/120 VUs, 65786 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
