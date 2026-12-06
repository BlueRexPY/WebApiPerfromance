# PHP Laravel — WS Echo Benchmark

**Tested**: 2026-12-06 00:19:45 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8037/ws/echo`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,447.24\* |
| Avg Latency | 8.365278ms |
| Max Latency | 82ms |
| Total Requests | 49,077 |
| Transfer/sec | N/A |
| Port | 8037 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 8.365278 | 70 | 82 |
| Iteration Duration | 48.89ms | 129.93ms | — |
| Checks Passed | 65.55% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 67.86MiB |
| Memory Limit | 1GiB |
| Memory % | 6.63% |
| CPU % | 0.16% |
| PIDs | 65 |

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


running (00.9s), 120/120 VUs, 4980 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  00.9s/20s

running (01.9s), 120/120 VUs, 9799 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  01.9s/20s

running (02.9s), 120/120 VUs, 13804 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  02.9s/20s

running (03.9s), 120/120 VUs, 16863 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  03.9s/20s

running (04.9s), 120/120 VUs, 20109 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  04.9s/20s

running (06.0s), 120/120 VUs, 22863 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (06.9s), 120/120 VUs, 26278 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  06.9s/20s

running (08.0s), 120/120 VUs, 29522 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (08.9s), 120/120 VUs, 32261 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  08.9s/20s

running (10.0s), 120/120 VUs, 33772 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (10.9s), 120/120 VUs, 35321 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  10.9s/20s

running (11.9s), 120/120 VUs, 36865 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  11.9s/20s

running (12.9s), 120/120 VUs, 38358 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  12.9s/20s

running (13.9s), 120/120 VUs, 39815 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  13.9s/20s

running (15.0s), 120/120 VUs, 41297 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (15.9s), 120/120 VUs, 42835 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  15.9s/20s

running (16.9s), 120/120 VUs, 44372 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  16.9s/20s

running (17.9s), 120/120 VUs, 45865 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  17.9s/20s

running (19.0s), 120/120 VUs, 47395 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 48890 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_echo_rtt_ms
    ✓ 'p(95)<100' p(95)=70


  █ TOTAL RESULTS 

    checks_total.......: 49077  2447.24456/s
    checks_succeeded...: 65.55% 32170 out of 49077
    checks_failed......: 34.44% 16907 out of 49077

    ✗ ws connected (101)
      ↳  65% — ✓ 32170 / ✗ 16907

    EXECUTION
    iteration_duration..........: avg=48.89ms  min=478.08µs med=36.75ms max=345.53ms p(90)=100.47ms p(95)=129.93ms
    iterations..................: 49077  2447.24456/s
    vus.........................: 120    min=120       max=120
    vus_max.....................: 120    min=120       max=120

    NETWORK
    data_received...............: 8.0 MB 401 kB/s
    data_sent...................: 11 MB  531 kB/s

    WEBSOCKET
    ws_connecting...............: avg=43.06ms  min=212.14µs med=26.73ms max=345.44ms p(90)=98.91ms  p(95)=129.71ms
    ws_echo_messages_received...: 32170  1604.170131/s
    ws_echo_messages_sent.......: 32170  1604.170131/s
    ws_echo_rtt_ms..............: avg=8.365278 min=0        med=2       max=82       p(90)=33.3     p(95)=70      
    ws_msgs_received............: 32170  1604.170131/s
    ws_msgs_sent................: 32170  1604.170131/s
    ws_session_duration.........: avg=48.76ms  min=440µs    med=36.56ms max=345.46ms p(90)=100.26ms p(95)=129.76ms
    ws_sessions.................: 49077  2447.24456/s




running (20.1s), 000/120 VUs, 49077 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
