// WCAG 2.x contrast for the palette pairs used in the UI
const L=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
const cr=(a,b)=>{const[x,y]=[L(a),L(b)].sort((p,q)=>q-p);return ((x+.05)/(y+.05))};
const pairs=[
['txt-d on ink-0','#EDF0F1','#090C0E'],['txt-d on ink-1','#EDF0F1','#11171B'],['mut-d on ink-0','#A3B1B9','#090C0E'],['mut-d on ink-1','#A3B1B9','#11171B'],['mut-d on ink-2','#A3B1B9','#1A2229'],
['signal on ink-0','#FF6A2B','#090C0E'],['signal on ink-1','#FF6A2B','#11171B'],['ink-0 on signal (button)','#090C0E','#FF6A2B'],
['txt-l on paper','#0B1013','#F3F5F6'],['mut-l on paper','#43525B','#F3F5F6'],['signal-deep on paper','#A93A0A','#F3F5F6'],['txt-d on signal-deep (badge)','#FFFFFF','#A93A0A'],
['denim-lt on ink-0','#9DB9DA','#090C0E'],['line-d on ink-0 (non-text)','#2B363E','#090C0E'],['line-l on paper (non-text)','#AEB8BE','#F3F5F6']];
for(const[n,f,b]of pairs)console.log(n.padEnd(34),f,b,cr(f,b).toFixed(2)+':1');
