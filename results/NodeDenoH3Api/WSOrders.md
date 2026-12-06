# JS Deno H3 — WS Orders Benchmark

**Tested**: 2026-12-06 15:05:33 UTC
**Command**: `k6 run --vus 120 --duration 20s ws://127.0.0.1:8106/ws/orders`

> **Warning**: Some checks failed during this test.

## Summary

| Metric | Value |
| --- | --- |
| Requests/sec | 2,111.57\* |
| Avg Latency | 308.712ms |
| Max Latency | 388ms |
| Total Requests | 42,321 |
| Transfer/sec | N/A |
| Port | 8106 |

## k6 Stats

| Stat | Avg | p(95) | Max |
| --- | --- | --- | --- |
| RTT (ms) | 308.712 | 382.8 | 388 |
| Iteration Duration | 56.73ms | 128.5ms | — |
| Checks Passed | 0.58% | — | — |

## Resource Usage

| Metric | Value |
| --- | --- |
| Memory Usage | 52.05MiB |
| Memory Limit | 1GiB |
| Memory % | 5.08% |
| CPU % | 0.10% |
| PIDs | 5 |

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


running (01.0s), 120/120 VUs, 1595 complete and 0 interrupted iterations
default   [   5% ] 120 VUs  01.0s/20s

running (02.0s), 120/120 VUs, 3728 complete and 0 interrupted iterations
default   [  10% ] 120 VUs  02.0s/20s

running (03.0s), 120/120 VUs, 5992 complete and 0 interrupted iterations
default   [  15% ] 120 VUs  03.0s/20s

running (04.0s), 120/120 VUs, 8197 complete and 0 interrupted iterations
default   [  20% ] 120 VUs  04.0s/20s

running (05.0s), 120/120 VUs, 10358 complete and 0 interrupted iterations
default   [  25% ] 120 VUs  05.0s/20s

running (06.0s), 120/120 VUs, 12511 complete and 0 interrupted iterations
default   [  30% ] 120 VUs  06.0s/20s

running (07.0s), 120/120 VUs, 14617 complete and 0 interrupted iterations
default   [  35% ] 120 VUs  07.0s/20s

running (08.0s), 120/120 VUs, 16704 complete and 0 interrupted iterations
default   [  40% ] 120 VUs  08.0s/20s

running (09.0s), 120/120 VUs, 18888 complete and 0 interrupted iterations
default   [  45% ] 120 VUs  09.0s/20s

running (10.0s), 120/120 VUs, 21009 complete and 0 interrupted iterations
default   [  50% ] 120 VUs  10.0s/20s

running (11.0s), 120/120 VUs, 23153 complete and 0 interrupted iterations
default   [  55% ] 120 VUs  11.0s/20s

running (12.0s), 120/120 VUs, 25289 complete and 0 interrupted iterations
default   [  60% ] 120 VUs  12.0s/20s

running (13.0s), 120/120 VUs, 27379 complete and 0 interrupted iterations
default   [  65% ] 120 VUs  13.0s/20s

running (14.0s), 120/120 VUs, 29489 complete and 0 interrupted iterations
default   [  70% ] 120 VUs  14.0s/20s

running (15.0s), 120/120 VUs, 31620 complete and 0 interrupted iterations
default   [  75% ] 120 VUs  15.0s/20s

running (16.0s), 120/120 VUs, 33737 complete and 0 interrupted iterations
default   [  80% ] 120 VUs  16.0s/20s

running (17.0s), 120/120 VUs, 35840 complete and 0 interrupted iterations
default   [  85% ] 120 VUs  17.0s/20s

running (18.0s), 120/120 VUs, 37983 complete and 0 interrupted iterations
default   [  90% ] 120 VUs  18.0s/20s

running (19.0s), 120/120 VUs, 40079 complete and 0 interrupted iterations
default   [  95% ] 120 VUs  19.0s/20s

running (20.0s), 120/120 VUs, 42183 complete and 0 interrupted iterations
default   [ 100% ] 120 VUs  20.0s/20s


  █ THRESHOLDS 

    ws_orders_rtt_ms
    ✓ 'p(95)<500' p(95)=382.8


  █ TOTAL RESULTS 

    checks_total.......: 42446  2117.807267/s
    checks_succeeded...: 0.58%  250 out of 42446
    checks_failed......: 99.41% 42196 out of 42446

    ✓ received 100 orders
    ✗ ws connected (101)
      ↳  0% — ✓ 125 / ✗ 42196

    EXECUTION
    iteration_duration.............: avg=56.73ms min=9.66ms med=48.48ms max=403.46ms p(90)=106.4ms  p(95)=128.5ms 
    iterations.....................: 42321  2111.570498/s
    vus............................: 120    min=120       max=120
    vus_max........................: 120    min=120       max=120

    NETWORK
    data_received..................: 1.4 MB 70 kB/s
    data_sent......................: 8.1 MB 406 kB/s

    WEBSOCKET
    ws_connecting..................: avg=55.72ms min=2.58ms med=48.16ms max=328.57ms p(90)=105.52ms p(95)=126.7ms 
    ws_msgs_received...............: 125    6.236769/s
    ws_msgs_sent...................: 125    6.236769/s
    ws_orders_requests_sent........: 125    6.236769/s
    ws_orders_responses_received...: 125    6.236769/s
    ws_orders_rtt_ms...............: avg=308.712 min=3      med=336     max=388      p(90)=373.2    p(95)=382.8   
    ws_session_duration............: avg=56.67ms min=9.61ms med=48.41ms max=403.41ms p(90)=106.35ms p(95)=128.45ms
    ws_sessions....................: 42321  2111.570498/s




running (20.0s), 000/120 VUs, 42321 complete and 0 interrupted iterations
default ✓ [ 100% ] 120 VUs  20s
```
