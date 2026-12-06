"""Production server timing, not a browser/Lighthouse benchmark. Run after npm run build."""
import json, os, pathlib, shutil, socket, statistics, subprocess, sys, time, urllib.request
root = pathlib.Path(__file__).resolve().parents[2]
routes = ['/about', '/work/kash-lv', '/work/foresight', '/projects']
opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
rows=[]
for route in routes:
    cold=[];warm=[]
    for trial in range(3):
        shutil.rmtree(root/'.next/cache/fetch-cache', ignore_errors=True)
        env={**os.environ,'NODE_OPTIONS':'--require='+str(root/'scripts/performance/upstream-fixture.cjs')}
        p=subprocess.Popen(['node','node_modules/next/dist/bin/next','start','--port','3201','--hostname','127.0.0.1'],cwd=root,env=env,stdout=open("/tmp/shez-benchmark-server.log","w"),stderr=subprocess.STDOUT)
        try:
            for attempt in range(100):
                try:
                    with socket.create_connection(('127.0.0.1',3201),timeout=.1): break
                except OSError: time.sleep(.1)
            for measurements in (cold,warm):
                start=time.perf_counter()
                with opener.open('http://127.0.0.1:3201'+route,timeout=30) as response:
                    body=response.read()
                    assert response.status==200 and len(body)>1000
                measurements.append(round((time.perf_counter()-start)*1000,1))
        finally:
            p.terminate();p.wait(timeout=10)
    rows.append({'route':route,'cold_ms':cold,'cold_median_ms':statistics.median(cold),'warm_ms':warm,'warm_median_ms':statistics.median(warm)})
path=root/sys.argv[1];path.write_text(json.dumps({'method':'production next start; fresh process and empty fetch cache per trial; controlled empty public feed with 250ms response delay; complete HTML download on loopback; three trials','node':subprocess.check_output(['node','--version'],text=True).strip(),'rows':rows},indent=2)+'\n')
shutil.rmtree(root/'.next/cache/fetch-cache', ignore_errors=True)
print(path.read_text())
