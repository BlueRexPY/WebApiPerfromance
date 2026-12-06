# JS Deno H3 — WS Echo Benchmark

**Tested**: 2026-12-06 15:04:57 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8106/ws/echo`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 3,099.91\* |
| Avg Latency | 6.65428ms |
| Max Latency | 23ms |
| Total Requests | 62,138 |
| Transfer/sec | N/A |
| Port | 8106 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 6.65428 | 12 | 23 |
| Iteration Duration | 38.65ms | 104.33ms | — |
| Checks Passed | 45.08% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 34.66MiB |
| Memory Limit | 1GiB |
| Memory % | 3.38% |
| CPU % | 0.00% |
| PIDs | 5 |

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


running (01.0s), 120/120 VUs, 7622 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 14760 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 20825 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 26810 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 29726 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 31939 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 34084 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 36254 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 38376 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 40546 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 42720 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 44871 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 47037 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 49076 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 51201 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 53390 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 55539 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 57684 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 59834 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 61996 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_echo_rtt_ms
    ✓ 'p(95)<100' p(95)=12


  █ TOTAL RESULTS 

    checks_total.......: 62138  3099.906562/s
    checks_succeeded...: 45.08% 28014 out of 62138
    checks_failed......: 54.91% 34124 out of 62138

    ✗ ws connected (101)
      ↳  45% — ✓ 28014 / ✗ 34124

    EXECUTION
    iteration_duration..........: avg=38.65ms min=6.24ms med=23.9ms  max=293.04ms p(90)=83.79ms p(95)=104.33ms
    iterations..................: 62138  3099.906562/s
    vus.........................: 120    min=120       max=120
    vus_max.....................: 120    min=120       max=120

    NETWORK
    data_received...............: 5.5 MB 273 kB/s
    data_sent...................: 13 MB  646 kB/s

    WEBSOCKET
    ws_connecting...............: avg=35.51ms min=1.9ms  med=19.27ms max=293ms    p(90)=83.7ms  p(95)=104.23ms
    ws_echo_messages_received...: 28014  1397.547111/s
    ws_echo_messages_sent.......: 28014  1397.547111/s
    ws_echo_rtt_ms..............: avg=6.65428 min=0      med=6       max=23       p(90)=10      p(95)=12      
    ws_msgs_received............: 28014  1397.547111/s
    ws_msgs_sent................: 28014  1397.547111/s
    ws_session_duration.........: avg=38.58ms min=6.21ms med=23.83ms max=293.01ms p(90)=83.73ms p(95)=104.27ms
    ws_sessions.................: 62138  3099.906562/s




running (20.0s), 000/120 VUs, 62138 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
