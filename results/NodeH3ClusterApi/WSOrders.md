# JS Node H3 Cluster — WS Orders Benchmark

**Tested**: 2026-12-06 15:12:27 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8107/ws/orders`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,141.21\* |
| Avg Latency | 26.140496ms |
| Max Latency | 83ms |
| Total Requests | 42,919 |
| Transfer/sec | N/A |
| Port | 8107 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 26.140496 | 66 | 83 |
| Iteration Duration | 55.94ms | 123.93ms | — |
| Checks Passed | 0.56% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 65.38MiB |
| Memory Limit | 1GiB |
| Memory % | 6.38% |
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
        script: /home/admin/Projects/Python/WebApiPerfromance/benchmarks/ws/orders.js
        output: -

     scenarios: (100.00%) 1 scenario, 120 max VUs, 50s max duration (incl. graceful stop):
              * default: 120 looping VUs for 20s (gracefulStop: 30s)


running (01.0s), 120/120 VUs, 2122 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 4392 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 6632 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 8822 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 10990 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 13146 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 15276 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 17408 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 19517 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 21666 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 23807 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 25926 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 28002 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 30099 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 32147 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 34248 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 36381 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 38497 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 40647 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 42783 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_orders_rtt_ms
    ✓ 'p(95)<500' p(95)=66


  █ TOTAL RESULTS 

    checks_total.......: 43040  2147.245771/s
    checks_succeeded...: 0.56%  242 out of 43040
    checks_failed......: 99.43% 42798 out of 43040

    ✗ ws connected (101)
      ↳  0% — ✓ 121 / ✗ 42798
    ✓ received 100 orders

    EXECUTION
    iteration_duration.............: avg=55.94ms   min=8.26ms med=49.6ms  max=354.85ms p(90)=103.66ms p(95)=123.93ms
    iterations.....................: 42919  2141.209137/s
    vus............................: 120    min=120       max=120
    vus_max........................: 120    min=120       max=120

    NETWORK
    data_received..................: 1.4 MB 68 kB/s
    data_sent......................: 8.2 MB 411 kB/s

    WEBSOCKET
    ws_connecting..................: avg=55.77ms   min=7.43ms med=49.4ms  max=354.78ms p(90)=103.53ms p(95)=123.76ms
    ws_msgs_received...............: 121    6.036634/s
    ws_msgs_sent...................: 121    6.036634/s
    ws_orders_requests_sent........: 121    6.036634/s
    ws_orders_responses_received...: 121    6.036634/s
    ws_orders_rtt_ms...............: avg=26.140496 min=3      med=17      max=83       p(90)=60       p(95)=66      
    ws_session_duration............: avg=55.88ms   min=8.21ms med=49.53ms max=354.8ms  p(90)=103.62ms p(95)=123.87ms
    ws_sessions....................: 42919  2141.209137/s




running (20.0s), 000/120 VUs, 42919 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
