# The app over the sample library, with a made-up answer for Search Details, so nothing is asked on the internet.
cd "$AMETONE_APP" && PY=${AMETONE_PYTHON:-python3} HERE=$OLDPWD
"$PY" "$HERE/sources.py" 18761 & echo $! > "$SAMPLE/src.pid"
AMETONE_DETAILS_MB=http://127.0.0.1:18761/mb/ AMETONE_DETAILS_CAA=http://127.0.0.1:18761/caa/ AMETONE_DETAILS_WD=http://127.0.0.1:18761/wd AMETONE_DETAILS_SPEED=0.3 AMETONE_AUTH=off AMETONE_NO_PLUGIN_UPDATE=1 AMETONE_NO_DEFAULT_PLUGINS=1 LIBRARY_WRITE_DELAY=0 "$PY" backend/main.py --save-dir "$SAMPLE/lib" --cache-dir "$SAMPLE/cache" --host 127.0.0.1 --port 18760 > "$SAMPLE/log" 2>&1 & echo $! > "$SAMPLE/srv.pid"
for i in $(seq 60); do curl -s -m 2 -o /dev/null http://127.0.0.1:18760/config && break; sleep .5; done
