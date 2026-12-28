"""The kitchen table. One pin is one worry from the AI's real thinking."""
import random
def lily(x,y,s,r=0):
    p='M0 0C-24-18-23-54 0-78C23-54 24-18 0 0Z'
    back=''.join(f'<path d="{p}" transform="rotate({a})" fill="#dbe7da"/>' for a in(60,180,300)); front=''.join(f'<path d="{p}" transform="rotate({a})" fill="#fff"/><path d="M0-8V-62" transform="rotate({a})" stroke="#d5e3d2" stroke-width="2"/>' for a in(0,120,240))
    st=''.join(f'<g transform="rotate({a})"><path d="M0-6Q4-22 0-36" stroke="#a9c48e" stroke-width="2.4" fill="none"/><ellipse cx="0" cy="-38" rx="5.6" ry="3" fill="#c2571a"/></g>' for a in range(30,390,60))
    return f'<g transform="translate({x} {y}) rotate({r}) scale({s})">{back}{front}<circle r="8" fill="#b9d59a"/>{st}</g>'
def pin(x,y,d=0): return f'<g class="pin" style="animation-delay:{d:.2f}s"><path d="M{x} {y}l-5 24" stroke="#cfd6d2" stroke-width="2.2"/><circle cx="{x}" cy="{y}" r="9" fill="#d92b34"/><circle cx="{x-3}" cy="{y-3}" r="2.6" fill="#ff9a9a"/></g>'
def picture(vase_pins,kitten_pins,vase_text,kitten_text):
    rnd=random.Random(4); spots=[]
    while len(spots)<vase_pins:
        x,y=rnd.uniform(*((112,378) if vase_pins>30 else (120,365))),rnd.uniform(*((206,482) if vase_pins>30 else (392,486))); m=22 if vase_pins>30 else 17
        if all((x-a)**2+(y-b)**2>m*m for a,b in spots): spots.append((round(x),round(y)))
    rnd.shuffle(spots); pins=''.join(pin(x,y,.5+2.9*(i/max(1,vase_pins))**.55) for i,(x,y) in enumerate(spots))+''.join(pin(560+i*24,440,i) for i in range(kitten_pins))
    leaf=lambda x,y,r:f'<path d="M0 0C-16-30-12-74 0-100C12-74 16-30 0 0Z" transform="translate({x} {y}) rotate({r})" fill="#3f8a4f"/><path d="M0-6V-90" transform="translate({x} {y}) rotate({r})" stroke="#2f6f3e" stroke-width="2"/>'
    return f'''<svg viewBox="0 30 760 610" role="img" aria-label="A kitchen table. A low vase of white lilies is covered in {vase_pins} red pins. The sleeping kitten beside it has {kitten_pins or 'none'}.">
<style>.pin{{animation:pin .42s both}}@keyframes pin{{0%{{transform:translateY(-190px);opacity:0;animation-timing-function:cubic-bezier(.45,0,.9,.55)}}25%{{opacity:1}}72%{{transform:translateY(5px);animation-timing-function:cubic-bezier(.2,.7,.3,1)}}100%{{transform:none}}}}.breath{{transform-box:fill-box;transform-origin:50% 100%;animation:breath 4.6s ease-in-out infinite alternate}}.head{{animation:nod 4.6s ease-in-out infinite alternate}}.ear{{transform-box:fill-box;transform-origin:50% 100%;animation:ear 9s 3.6s infinite}}@keyframes breath{{from{{transform:none}}to{{transform:scaleY(1.028)}}}}@keyframes nod{{to{{transform:translateY(-2.4px)}}}}@keyframes ear{{0%,3%,100%{{transform:none}}1%{{transform:rotate(9deg)}}2%{{transform:rotate(-4deg)}}}}@media(prefers-reduced-motion:reduce){{.pin,.breath,.head,.ear{{animation:none}}}}</style>
<rect x="470" y="40" width="230" height="270" fill="#0c3529"/><rect x="484" y="54" width="98" height="116" fill="#9cc7cf"/><rect x="588" y="54" width="98" height="116" fill="#9cc7cf"/><rect x="484" y="178" width="98" height="118" fill="#b9dbdc"/><rect x="588" y="178" width="98" height="118" fill="#b9dbdc"/><circle cx="650" cy="98" r="22" fill="#fff6d8"/><rect x="456" y="306" width="258" height="14" fill="#0a2c22"/>
<path d="M12 420H3000V640H0V432Q0 420 12 420Z" fill="#f0b93a"/><path d="M12 420H3000V432H0Q0 420 12 420Z" fill="#f8d067"/><path d="M0 600H3000V640H0Z" fill="#cf9620"/>
<ellipse cx="262" cy="516" rx="170" ry="17" fill="#d49b22"/><ellipse cx="590" cy="520" rx="146" ry="16" fill="#d49b22"/>
{leaf(170,390,-52)}{leaf(208,392,-24)}{leaf(300,392,26)}{leaf(340,390,54)}{leaf(250,392,4)}
<g stroke="#4f8f4a" stroke-width="6" fill="none"><path d="M225 470Q190 340 128 262"/><path d="M240 470Q236 300 232 196"/><path d="M262 470Q300 330 356 246"/><path d="M250 470Q250 360 196 330"/><path d="M262 470Q290 380 306 336"/></g>
{lily(126,262,.98,-28)}{lily(358,246,1.02,24)}{lily(196,322,.82,-8)}{lily(306,332,.86,14)}{lily(236,176,1.16,3)}
<path d="M92 384H402C410 450 376 512 330 514H164C118 512 84 450 92 384Z" fill="#7fb6c4"/><path d="M98 418H396C394 466 366 506 328 508H166C128 506 100 466 98 418Z" fill="#a9d3da"/><path d="M352 392H402C410 450 376 512 330 514H296C346 500 364 440 352 392Z" fill="#649eae"/><rect x="84" y="378" width="326" height="13" rx="6" fill="#d8eef0"/><path d="M118 432Q124 470 148 490" stroke="#e8f6f6" stroke-width="7" stroke-linecap="round" fill="none"/>
<g class="breath"><path d="M470 492C462 414 540 376 616 384C694 392 738 446 726 500C722 520 700 524 676 524H500C480 524 472 512 470 492Z" fill="#59606e"/><path d="M640 388C706 404 736 452 726 500C722 520 700 524 676 524H612C690 508 694 440 640 388Z" fill="#454b58"/>
<g fill="none" stroke="#454b58" stroke-width="7" stroke-linecap="round"><path d="M596 390q-6 18 2 34"/><path d="M624 390q-6 18 2 32"/><path d="M568 394q-4 16 4 28"/></g></g>
<g class="head"><path d="M470 414L462 354L506 384Z" fill="#59606e"/><path d="M475 402L471 370L496 388Z" fill="#e7a7a4"/><g class="ear"><path d="M564 386L598 350L598 412Z" fill="#59606e"/><path d="M574 388L591 370L591 402Z" fill="#e7a7a4"/></g><ellipse cx="530" cy="438" rx="74" ry="62" fill="#59606e"/><path d="M530 440C504 440 490 466 498 482C508 500 552 500 562 482C570 466 556 440 530 440Z" fill="#f3f1ec"/>
<g fill="none" stroke="#17231e" stroke-width="4" stroke-linecap="round"><path d="M484 436q12 11 24 0"/><path d="M552 436q12 11 24 0"/><path d="M530 466v8q-8 10-16 3M530 474q8 10 16 3"/></g><path d="M522 456H538L530 466Z" fill="#d97f7c"/><g stroke="#f3f1ec" stroke-width="2"><path d="M496 466L458 460M496 474L460 480M564 466L602 460M564 474L600 480"/></g></g>
<path d="M718 488C738 530 660 540 560 526C540 523 540 508 560 508C640 514 690 506 700 476Z" fill="#59606e"/><path d="M560 508C540 508 540 523 560 526C570 527 580 528 588 529L590 510C580 510 570 509 560 508Z" fill="#f3f1ec"/><ellipse cx="500" cy="514" rx="24" ry="11" fill="#f3f1ec"/>
{pins}
<g font-family="Hanken Grotesk,system-ui,sans-serif" font-size="25" font-weight="700" fill="#17231e" text-anchor="middle"><text x="247" y="572" id="vt">{vase_text}</text><text x="600" y="572">{kitten_text}</text></g></svg>'''
if __name__=='__main__':
    open('/tmp/claude-1000/s/473121977280/scratchpad/pic.html','w').write('<body style="margin:0;background:#134a3a;width:760px">'+picture(17,0,'17 worries about the vase','0 about the kitten'))
