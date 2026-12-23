# renders the models of a trade: pip install bpy; cd tools/jobs-3d; PX=440 SP=56 python run.py bouw [name,name] [part parts] → out/<trade>/*.png
import sys,importlib,time,traceback,os; sys.path.insert(0,'.'); import lib
job=sys.argv[1]; names=sys.argv[2].split(',') if len(sys.argv)>2 and sys.argv[2] else None; mod=importlib.import_module(job); todo=[n for n in mod.ALL if not names or n in names]; part,parts=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (0,1); os.makedirs('out/'+job,exist_ok=True)
for n in todo[part::parts]:
    t=time.time(); lib.reset()
    try: k=mod.ALL[n]() or {}; lib.shoot(os.path.abspath(f'out/{job}/{n}.png'),px=int(os.environ.get('PX','360')),samples=int(os.environ.get('SP','40')),**k); print('OK',n,round(time.time()-t,1),flush=True)
    except Exception: print('FAIL',n,traceback.format_exc()[-400:],flush=True)
