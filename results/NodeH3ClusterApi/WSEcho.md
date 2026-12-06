# JS Node H3 Cluster — WS Echo Benchmark

**Tested**: 2026-12-06 15:11:53 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8107/ws/echo`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,846.63\* |
| Avg Latency | 0.700561ms |
| Max Latency | 77ms |
| Total Requests | 57,053 |
| Transfer/sec | N/A |
| Port | 8107 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 0.700561 | 1 | 77 |
| Iteration Duration | 42.08ms | 108.98ms | — |
| Checks Passed | 49.05% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 52.7MiB |
| Memory Limit | 1GiB |
| Memory % | 5.15% |
| CPU % | 0.00% |
| PIDs | 29 |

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


running (01.0s), 120/120 VUs, 3270 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 6450 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 11759 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 16012 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 21070 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 25866 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 29197 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 31362 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 33513 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 35630 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 37746 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 39795 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 41969 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 44173 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 46319 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 48463 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 50564 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 52694 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 54826 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 56918 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_echo_rtt_ms
    ✓ 'p(95)<100' p(95)=1


  █ TOTAL RESULTS 

    checks_total.......: 57053  2846.634379/s
    checks_succeeded...: 49.05% 27989 out of 57053
    checks_failed......: 50.94% 29064 out of 57053

    ✗ ws connected (101)
      ↳  49% — ✓ 27989 / ✗ 29064

    EXECUTION
    iteration_duration..........: avg=42.08ms  min=268.31µs med=32.65ms max=319.76ms p(90)=86.97ms p(95)=108.98ms
    iterations..................: 57053  2846.634379/s
    vus.........................: 120    min=120       max=120
    vus_max.....................: 120    min=120       max=120

    NETWORK
    data_received...............: 4.4 MB 221 kB/s
    data_sent...................: 12 MB  598 kB/s

    WEBSOCKET
    ws_connecting...............: avg=41.63ms  min=170.22µs med=32.14ms max=319.71ms p(90)=86.8ms  p(95)=108.56ms
    ws_echo_messages_received...: 27989  1396.498863/s
    ws_echo_messages_sent.......: 27989  1396.498863/s
    ws_echo_rtt_ms..............: avg=0.700561 min=0        med=1       max=77       p(90)=1       p(95)=1       
    ws_msgs_received............: 27989  1396.498863/s
    ws_msgs_sent................: 27989  1396.498863/s
    ws_session_duration.........: avg=42.03ms  min=252.52µs med=32.6ms  max=319.72ms p(90)=86.93ms p(95)=108.95ms
    ws_sessions.................: 57053  2846.634379/s




running (20.0s), 000/120 VUs, 57053 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
