# JS Bun H3 Cluster — WS Orders Benchmark

**Tested**: 2026-12-06 15:15:39 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8108/ws/orders`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,076.00\* |
| Avg Latency | 196.282609ms |
| Max Latency | 320ms |
| Total Requests | 41,614 |
| Transfer/sec | N/A |
| Port | 8108 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 196.282609 | 313 | 320 |
| Iteration Duration | 57.72ms | 127.96ms | — |
| Checks Passed | 0.66% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 52.71MiB |
| Memory Limit | 1GiB |
| Memory % | 5.15% |
| CPU % | 0.19% |
| PIDs | 18 |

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


running (01.0s), 120/120 VUs, 1991 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 4159 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 6274 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 8391 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 10508 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 12627 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 14769 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 16840 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 18853 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 20891 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 22912 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 25013 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 27081 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 29128 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 31148 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 33201 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 35295 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 37358 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 39397 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 41469 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_orders_rtt_ms
    ✓ 'p(95)<500' p(95)=313


  █ TOTAL RESULTS 

    checks_total.......: 41752  2082.886004/s
    checks_succeeded...: 0.66%  276 out of 41752
    checks_failed......: 99.33% 41476 out of 41752

    ✓ received 100 orders
    ✗ ws connected (101)
      ↳  0% — ✓ 138 / ✗ 41476

    EXECUTION
    iteration_duration.............: avg=57.72ms    min=6.74ms med=50.46ms max=349.26ms p(90)=106.67ms p(95)=127.96ms
    iterations.....................: 41614  2076.001585/s
    vus............................: 120    min=120       max=120
    vus_max........................: 120    min=120       max=120

    NETWORK
    data_received..................: 1.6 MB 77 kB/s
    data_sent......................: 8.0 MB 399 kB/s

    WEBSOCKET
    ws_connecting..................: avg=56.97ms    min=1.3ms  med=50.09ms max=304.32ms p(90)=105.93ms p(95)=126.41ms
    ws_msgs_received...............: 138    6.884419/s
    ws_msgs_sent...................: 138    6.884419/s
    ws_orders_requests_sent........: 138    6.884419/s
    ws_orders_responses_received...: 138    6.884419/s
    ws_orders_rtt_ms...............: avg=196.282609 min=0      med=210.5   max=320      p(90)=307      p(95)=313     
    ws_session_duration............: avg=57.65ms    min=6.68ms med=50.4ms  max=349.18ms p(90)=106.6ms  p(95)=127.87ms
    ws_sessions....................: 41614  2076.001585/s




running (20.0s), 000/120 VUs, 41614 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
