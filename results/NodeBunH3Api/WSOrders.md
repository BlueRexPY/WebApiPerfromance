# JS Bun H3 — WS Orders Benchmark

**Tested**: 2026-12-06 15:02:29 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8105/ws/orders`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,109.37\* |
| Avg Latency | 238.639344ms |
| Max Latency | 302ms |
| Total Requests | 42,276 |
| Transfer/sec | N/A |
| Port | 8105 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 238.639344 | 297 | 302 |
| Iteration Duration | 56.81ms | 121.97ms | — |
| Checks Passed | 0.57% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 28.11MiB |
| Memory Limit | 1GiB |
| Memory % | 2.74% |
| CPU % | 0.01% |
| PIDs | 7 |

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


running (01.0s), 120/120 VUs, 1936 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 4153 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 6329 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 8530 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 10706 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 12879 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 15039 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 17172 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 19300 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 21388 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 23522 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 25588 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 27638 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 29689 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 31776 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 33851 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 35919 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 37993 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 40060 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 42140 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_orders_rtt_ms
    ✓ 'p(95)<500' p(95)=297


  █ TOTAL RESULTS 

    checks_total.......: 42398  2115.454941/s
    checks_succeeded...: 0.57%  244 out of 42398
    checks_failed......: 99.42% 42154 out of 42398

    ✓ received 100 orders
    ✗ ws connected (101)
      ↳  0% — ✓ 122 / ✗ 42154

    EXECUTION
    iteration_duration.............: avg=56.81ms    min=6.66ms   med=50.65ms max=326.14ms p(90)=102.69ms p(95)=121.97ms
    iterations.....................: 42276  2109.367731/s
    vus............................: 120    min=120       max=120
    vus_max........................: 120    min=120       max=120

    NETWORK
    data_received..................: 1.4 MB 68 kB/s
    data_sent......................: 8.1 MB 405 kB/s

    WEBSOCKET
    ws_connecting..................: avg=56.02ms    min=967.88µs med=50.33ms max=291.02ms p(90)=101.87ms p(95)=120.31ms
    ws_msgs_received...............: 122    6.087209/s
    ws_msgs_sent...................: 122    6.087209/s
    ws_orders_requests_sent........: 122    6.087209/s
    ws_orders_responses_received...: 122    6.087209/s
    ws_orders_rtt_ms...............: avg=238.639344 min=1        med=276.5   max=302      p(90)=295      p(95)=297     
    ws_session_duration............: avg=56.74ms    min=6.59ms   med=50.59ms max=326.09ms p(90)=102.61ms p(95)=121.91ms
    ws_sessions....................: 42276  2109.367731/s




running (20.0s), 000/120 VUs, 42276 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
