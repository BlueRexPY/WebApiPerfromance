# JS Node H3 — WS Echo Benchmark

**Tested**: 2026-12-06 14:58:45 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8104/ws/echo`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,881.35\* |
| Avg Latency | 0.377907ms |
| Max Latency | 13ms |
| Total Requests | 57,762 |
| Transfer/sec | N/A |
| Port | 8104 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 0.377907 | 1 | 13 |
| Iteration Duration | 41.58ms | 102.28ms | — |
| Checks Passed | 48.45% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 19.93MiB |
| Memory Limit | 1GiB |
| Memory % | 1.95% |
| CPU % | 0.00% |
| PIDs | 11 |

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


running (01.0s), 120/120 VUs, 3060 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 7926 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 13858 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 18063 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 22210 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 26799 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 29588 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 31796 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 33992 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 36170 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 38334 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 40509 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 42708 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 44858 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 46987 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 49131 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 51252 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 53395 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 55483 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 57631 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_echo_rtt_ms
    ✓ 'p(95)<100' p(95)=1


  █ TOTAL RESULTS 

    checks_total.......: 57762  2881.354734/s
    checks_succeeded...: 48.45% 27991 out of 57762
    checks_failed......: 51.54% 29771 out of 57762

    ✗ ws connected (101)
      ↳  48% — ✓ 27991 / ✗ 29771

    EXECUTION
    iteration_duration..........: avg=41.58ms  min=9.21ms med=31.08ms max=291.53ms p(90)=82.41ms p(95)=102.28ms
    iterations..................: 57762  2881.354734/s
    vus.........................: 120    min=120       max=120
    vus_max.....................: 120    min=120       max=120

    NETWORK
    data_received...............: 4.4 MB 221 kB/s
    data_sent...................: 12 MB  605 kB/s

    WEBSOCKET
    ws_connecting...............: avg=41.3ms   min=9.16ms med=30.66ms max=291.45ms p(90)=82.32ms p(95)=102.2ms 
    ws_echo_messages_received...: 27991  1396.281299/s
    ws_echo_messages_sent.......: 27991  1396.281299/s
    ws_echo_rtt_ms..............: avg=0.377907 min=0      med=0       max=13       p(90)=1       p(95)=1       
    ws_msgs_received............: 27991  1396.281299/s
    ws_msgs_sent................: 27991  1396.281299/s
    ws_session_duration.........: avg=41.53ms  min=9.18ms med=31.03ms max=291.47ms p(90)=82.34ms p(95)=102.22ms
    ws_sessions.................: 57762  2881.354734/s




running (20.0s), 000/120 VUs, 57762 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
