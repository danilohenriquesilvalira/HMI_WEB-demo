import{Tt as e,bt as t,ei as n,gr as r,xt as i}from"./index-CmsU_36H.js";function a(a,o,s){if(s===i.main||s===i.tertiary)throw Error(`Only secondary tickmarks or undefined tickmarks (dots) are supported`);let c={x:0,y:0},l=e(t.regular),u=s===i.secondary?4:1,d=[],f=Math.sin(r(a)),p=Math.cos(r(a)),m=Math.sin(r(o)),h=Math.cos(r(o)),g=u*1.5;for(let e=0;e<=160;e+=g){let t=c.x+f*e,r=c.y-p*e,i=c.x+m*e,g=c.y-h*e;if(s===void 0)d.push(n`<rect 
          x=${t-.5} 
          y=${r-.5} 
          width=${1} 
          height=${1} 
          fill=${l} 
          transform="rotate(${a} ${t} ${r})" 
          vector-effect="non-scaling-stroke"/>`),d.push(n`<rect 
          x=${i-.5} 
          y=${g-.5} 
          width=${1} 
          height=${1} 
          fill=${l} 
          transform="rotate(${o} ${i} ${g})" 
          vector-effect="non-scaling-stroke"/>`);else{let a=Math.min(e+u,160),o=c.x+f*a,s=c.y-p*a,_=c.x+m*a,v=c.y-h*a;if(d.push(n`<line x1=${t} y1=${r} x2=${o} y2=${s} stroke=${l} stroke-width=${`1.2`} vector-effect="non-scaling-stroke"/>`),d.push(n`<line x1=${i} y1=${g} x2=${_} y2=${v} stroke=${l} stroke-width=${`1.2`} vector-effect="non-scaling-stroke"/>`),a>=160)break}}return d}export{a as radialTickmarks};