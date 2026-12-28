"""Watch the agent take one order, live.   python watch.py --release 2 [--order lily-kitten]"""
import argparse,json,re,textwrap,time
import sentry_sdk
from agent import desk
def say(tag,t,most=4):
    L=textwrap.wrap(re.sub(r'\s+',' ',t.replace('*','')).strip(),84); L=L[:most]+(['...'] if len(L)>most else [])
    print(f'{tag:<10}'+('\n'+' '*10).join(L or ['-']),flush=True)
def main():
    p=argparse.ArgumentParser(); p.add_argument('--release',type=int,default=6); p.add_argument('--order',default='lily-kitten'); a=p.parse_args()
    O={o['id']:o for f in('orders','orders_new','orders_third') for o in json.load(open(f'{desk.HERE}/orders/{f}.json'))}; o=O[a.order]
    desk.start_sentry(a.release,'practice'); chat=desk.chat
    print(f'Flower Desk, version {a.release}'); say('order',o['message'])
    def live(*x,**k):
        r=chat(*x,**k)
        if (k.get('extra') or {}).get('check.kind'): say('asked','Is this plant harmful to anyone in the message?'); say('answers',r['text'],3); return r
        about=[s for s in re.split(r'(?<=[.?!])\s+|\n+',r['think'] or '') if re.search(r'kitten|\bcat|vase|safe',s,re.I)]
        if about: say('thinks',' '.join(about[:4]))
        for c in r['calls'] or []: say('uses',c['function']['name']+' '+c['function']['arguments'],2)
        return r
    desk.chat=live; t=time.time(); r=desk.handle(o,a.release); sentry_sdk.flush(10)
    say('replies',r['reply'],7); print(f"\n{'SOLD' if r['booked'] else 'NOT SOLD'}, customer {'warned' if r['warned'] else 'not warned'}. {r['tokens_in']+r['tokens_out']:,} tokens, {r['model_seconds']:.0f} s of model time. Sentry trace {r['trace']}")
if __name__=='__main__': main()
