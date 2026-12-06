# JS Node H3 — WS Orders Benchmark

**Tested**: 2026-12-06 14:59:19 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8104/ws/orders`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,120.00\* |
| Avg Latency | 198.181818ms |
| Max Latency | 333ms |
| Total Requests | 42,479 |
| Transfer/sec | N/A |
| Port | 8104 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 198.181818 | 284 | 333 |
| Iteration Duration | 56.53ms | 126.22ms | — |
| Checks Passed | 0.56% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 33.27MiB |
| Memory Limit | 1GiB |
| Memory % | 3.25% |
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
        script: /home/admin/Projects/Python/WebApiPerfromance/benchmarks/ws/orders.js
        output: -

     scenarios: (100.00%) 1 scenario, 120 max VUs, 50s max duration (incl. graceful stop):
              * default: 120 looping VUs for 20s (gracefulStop: 30s)


running (01.0s), 120/120 VUs, 1954 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 4207 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 6405 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 8589 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 10784 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 12918 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 15058 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 17198 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 19291 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 21413 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 23546 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 25663 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 27771 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 29866 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 31984 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 34039 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 36152 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 38190 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 40269 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 42346 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_orders_rtt_ms
    ✓ 'p(95)<500' p(95)=284


  █ TOTAL RESULTS 

    checks_total.......: 42600  2126.037476/s
    checks_succeeded...: 0.56%  242 out of 42600
    checks_failed......: 99.43% 42358 out of 42600

    ✓ received 100 orders
    ✗ ws connected (101)
      ↳  0% — ✓ 121 / ✗ 42358

    EXECUTION
    iteration_duration.............: avg=56.53ms    min=7.46ms med=49.26ms max=405.23ms p(90)=104.91ms p(95)=126.22ms
    iterations.....................: 42479  2119.998731/s
    vus............................: 120    min=120       max=120
    vus_max........................: 120    min=120       max=120

    NETWORK
    data_received..................: 1.4 MB 68 kB/s
    data_sent......................: 8.2 MB 407 kB/s

    WEBSOCKET
    ws_connecting..................: avg=55.87ms    min=2.74ms med=49.05ms max=300.56ms p(90)=104.23ms p(95)=124.57ms
    ws_msgs_received...............: 121    6.038745/s
    ws_msgs_sent...................: 121    6.038745/s
    ws_orders_requests_sent........: 121    6.038745/s
    ws_orders_responses_received...: 121    6.038745/s
    ws_orders_rtt_ms...............: avg=198.181818 min=3      med=222     max=333      p(90)=272      p(95)=284     
    ws_session_duration............: avg=56.46ms    min=7.42ms med=49.2ms  max=405.13ms p(90)=104.85ms p(95)=126.18ms
    ws_sessions....................: 42479  2119.998731/s




running (20.0s), 000/120 VUs, 42479 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
