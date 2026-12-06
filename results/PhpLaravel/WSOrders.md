# PHP Laravel — WS Orders Benchmark

**Tested**: 2026-12-06 00:20:40 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8037/ws/orders`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 1,996.33\* |
| Avg Latency | 20.482718ms |
| Max Latency | 192ms |
| Total Requests | 40,083 |
| Transfer/sec | N/A |
| Port | 8037 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 20.482718 | 76 | 192 |
| Iteration Duration | 59.89ms | 128.6ms | — |
| Checks Passed | 77.47% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 80.97MiB |
| Memory Limit | 1GiB |
| Memory % | 7.91% |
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
        script: /home/admin/Projects/Python/WebApiPerfromance/benchmarks/ws/orders.js
        output: -

     scenarios: (100.00%) 1 scenario, 120 max VUs, 50s max duration (incl. graceful stop):
              * default: 120 looping VUs for 20s (gracefulStop: 30s)


running (01.0s), 120/120 VUs, 1477 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 2997 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 4539 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 6101 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 7679 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 9206 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 10823 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 12388 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 13983 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 16243 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 18534 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 20741 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 23160 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 26027 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 28972 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 30941 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 33269 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 35450 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 37501 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 39873 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_orders_rtt_ms
    ✓ 'p(95)<500' p(95)=76


  █ TOTAL RESULTS 

    checks_total.......: 65427  3258.584239/s
    checks_succeeded...: 77.47% 50688 out of 65427
    checks_failed......: 22.52% 14739 out of 65427

    ✗ ws connected (101)
      ↳  63% — ✓ 25344 / ✗ 14739
    ✓ received 100 orders

    EXECUTION
    iteration_duration.............: avg=59.89ms   min=1.28ms   med=63.54ms max=377.26ms p(90)=105.36ms p(95)=128.6ms 
    iterations.....................: 40083  1996.329223/s
    vus............................: 120    min=120       max=120
    vus_max........................: 120    min=120       max=120

    NETWORK
    data_received..................: 291 MB 15 MB/s
    data_sent......................: 8.5 MB 424 kB/s

    WEBSOCKET
    ws_connecting..................: avg=44.48ms   min=235.31µs med=32.43ms max=377.21ms p(90)=98.62ms  p(95)=125.41ms
    ws_msgs_received...............: 25344  1262.255016/s
    ws_msgs_sent...................: 25344  1262.255016/s
    ws_orders_requests_sent........: 25344  1262.255016/s
    ws_orders_responses_received...: 25344  1262.255016/s
    ws_orders_rtt_ms...............: avg=20.482718 min=0        med=7       max=192      p(90)=71       p(95)=76      
    ws_session_duration............: avg=59.68ms   min=1.24ms   med=63.28ms max=377.22ms p(90)=105.11ms p(95)=128.46ms
    ws_sessions....................: 40083  1996.329223/s




running (20.1s), 000/120 VUs, 40083 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
