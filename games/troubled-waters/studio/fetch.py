"""Download the small CC0 subset needed only to re-orchestrate the stems."""
import concurrent.futures,subprocess,urllib.parse,hashlib,json
from pathlib import Path
base=Path(__file__).parent/'library';base.mkdir(exist_ok=True)
def fetch(record):
 local,remote=record['name'],record['path']
 out=base/(local+'.wav')
 for ref in ('master','440300901dfe9275fd84e0b7763af1f8443ae62e'):
  if not out.exists():
   url='https://raw.githubusercontent.com/sgossner/VSCO-2-CE/'+ref+'/'+urllib.parse.quote(remote)
   if subprocess.call(['curl','-fLs','--max-time','32',url,'-o',str(out)])!=0:
    print('Unavailable',local,ref,flush=True)
    continue
  if out.stat().st_size==record['bytes'] and hashlib.sha256(out.read_bytes()).hexdigest()==record['sha256']:
   print('Fetched',local,flush=True)
   return
  raise ValueError('Unexpected sample '+local)
 raise RuntimeError(remote)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(5) as pool:
  list(pool.map(fetch,json.loads((base.parent/'instruments.json').read_text())))
