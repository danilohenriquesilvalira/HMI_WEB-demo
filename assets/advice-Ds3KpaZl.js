import{Bn as e,Tt as t,Zr as n,_t as r,ai as i,bt as a,ei as o,gt as s,zn as c}from"./index-ChT0uVmO.js";var l=i({LINEAR_LABEL_GAP:()=>f,atSetpoint:()=>u,formatLinearLabel:()=>p,linearScaleLabel:()=>m,linearTickInterval:()=>g,thrusterColors:()=>b,valueToY:()=>_,verticalScaleTickmarks:()=>h,watchfaceLinear:()=>d});function u(e,t,n){return n.touching?!1:n.autoAtSetpoint&&t!==void 0?Math.abs(e-t)<n.autoAtSetpointDeadband:n.atSetpoint}function d({height:t,width:r,scaleWidth:i,minValue:a,maxValue:s},c,l,u,d,f,h){let g=`M -${r/2} 0  V -${t/2-8}  a 8 8 0 0 1 8 -8 h ${r-16} a 8 8 0 0 1 8 8 V ${t/2-8} a 8 8 0 0 1 -8 8 h -${r-16} a 8 8 0 0 1 -8 -8 Z`,b=o`
      <path d=${g} 
       fill=${u.container}
       />
  `,x=r-i-8,S=o`
      <path d="M -${r/2} 0  V -${t/2-8}  a 8 8 0 0 1 8 -8 h ${x} V ${t/2} h -${x} a 8 8 0 0 1 -8 -8 Z" 
       stroke="var(--instrument-frame-secondary-color)"
       fill="var(--instrument-frame-secondary-color)"
       vector-effect="non-scaling-stroke"
       />
  `,C=o`
      <path d=${g} 
      stroke="var(--instrument-frame-tertiary-color)" 
      fill="none" 
      vector-effect="non-scaling-stroke"/>
  `;(d.off||d.hideTrack)&&(S=n);let{boxFill:w,boxStroke:E,barFill:D,barStroke:O}=y(d.priority===e.enhanced),k=[],A=d.maskId??`boxMask`,j=d.hideContainer?n:o`
  <defs>
  <mask id=${A}>
  <path d=${g} fill="white" stroke="white" vector-effect="non-scaling-stroke"/>
  </defs>`,M=d.hideContainer?void 0:`url(#${A})`,N=[];if(f.mainTickmarks)for(let e of f.mainTickmarks){if(e<a||e>s)continue;let n=_(e,a,s,t);k.push(o`<line x1=${-r/2} x2=${r/2} y1=${n} y2=${n} stroke="var(--instrument-frame-tertiary-color)" stroke-width="1" vector-effect="non-scaling-stroke"/>`),N.push(e)}let P=r/2-i+4,F=new Set([s,a]);if(f.primaryTickmarkInterval!==void 0&&f.primaryTickmarkInterval>0&&Number.isFinite(f.primaryTickmarkInterval)){let{svgs:e,values:n}=v({height:t,interval:f.primaryTickmarkInterval,minValue:a,maxValue:s,tickmarksX:P,tickmarksWidth:r/2-P,skipValues:N});k.push(...e),N.push(...n),n.forEach(e=>F.add(e))}let I=f.labels?[...F].sort((e,t)=>t-e).map(e=>m(r/2+4,_(e,a,s,t),(f.labelFormatter??p)(e))):[];if(f.secondaryTickmarkInterval!==void 0&&f.secondaryTickmarkInterval>0&&Number.isFinite(f.secondaryTickmarkInterval)){let{svgs:e,values:n}=v({height:t,interval:f.secondaryTickmarkInterval,minValue:a,maxValue:s,tickmarksX:P,tickmarksWidth:8,skipValues:N});k.push(...e),N.push(...n)}let L=-r/2,R=r-i,z=c.map(e=>{let n=_(e.min,a,s,t),r=_(e.max,a,s,t),i=Math.min(n,r),c=Math.abs(r-n);return o`<rect width=${R} height=${c} x=${L} y=${i} fill=${e.fill??w} stroke=${e.fill??E} vector-effect="non-scaling-stroke"/>`}),B=h.map(e=>T(t,a,s,r,i,e)),V=l?o`
<rect x=${L} y=${_(l.value,a,s,t)-4} width=${R} height="8" rx="4" fill=${D} stroke=${O} vector-effect="non-scaling-stroke"/>
`:n,H=[j,C,o`<g mask=${M}>${k}${z} </g>`,I,B,V];return d.hideContainer||H.splice(0,0,[b,S]),H}var f=4;function p(e){return String(Number(e.toPrecision(12)))}function m(e,t,n){return o`<text class="linear-label" x=${e} y=${t} text-anchor="start" dominant-baseline="central" font-family="var(--font-family-main)" font-size="var(--global-typography-ui-label-font-size)" fill="var(--instrument-tick-mark-label-secondary-color)">${n}</text>`}function h(e){return{mainTickmarks:[0],primaryTickmarkInterval:e<=5?1:5,secondaryTickmarkInterval:e<=5?.5:1}}function g(e,t,n=16){if(!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(n)||e<=0||t<=0||n<=0)return 0;let r=n/(e/(2*t)),i=10**Math.floor(Math.log10(r));for(let e of[1,2,5,10])if(i*e>=r)return i*e;return i*10}function _(e,t,n,r){let i=n-t;return(-e+t)*r/i+r/2}function v({height:e,interval:t,tickmarksX:n,tickmarksWidth:r,minValue:i,maxValue:a,skipValues:s}){let c=[],l=[];for(let u=0;u<a;u+=t){if(s.includes(u))continue;let t=_(u,i,a,e);l.push(u),c.push(o`<line x1=${n} x2=${n+r} y1=${t} y2=${t} stroke="var(--instrument-frame-tertiary-color)" stroke-width="1" vector-effect="non-scaling-stroke"/>`)}for(let u=-t;u>i;u-=t){if(s.includes(u))continue;let t=_(u,i,a,e);l.push(u),c.push(o`<line x1=${n} x2=${n+r} y1=${t} y2=${t} stroke="var(--instrument-frame-tertiary-color)" stroke-width="1" vector-effect="non-scaling-stroke"/>`)}return{svgs:c,values:l}}function y(e){return e?{boxFill:`var(--instrument-enhanced-tertiary-color)`,boxStroke:`var(--instrument-enhanced-tertiary-color)`,barFill:`var(--instrument-enhanced-secondary-color)`,barStroke:`var(--instrument-enhanced-tertiary-color)`}:{boxFill:`var(--instrument-regular-tertiary-color)`,boxStroke:`var(--instrument-regular-tertiary-color)`,barFill:`var(--instrument-regular-secondary-color)`,barStroke:`var(--instrument-regular-tertiary-color)`}}function b(t,n,r=e.regular){let i=r===e.enhanced,a=i?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`,o=i?`var(--instrument-enhanced-primary-color)`:`var(--instrument-regular-primary-color)`,s=`var(--instrument-regular-secondary-color)`,l=`var(--instrument-frame-primary-color)`,u=i?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`,d=!1;return t.atSetpoint&&(o=a),n===c.loading?(a=`transparent`,o=`var(--instrument-frame-tertiary-color)`,u=`var(--instrument-frame-tertiary-color)`,s=`var(--instrument-regular-secondary-color)`,d=!0):n===c.off&&(a=`transparent`,o=`var(--instrument-frame-tertiary-color)`,s=`var(--instrument-frame-tertiary-color)`,u=`var(--instrument-frame-tertiary-color)`,d=!0,l=`transparent`),{zeroLineColor:u,boxColor:a,containerBackgroundColor:l,hideTicks:d,setPointColor:o,arrowColor:s}}var x=i({renderAdvice:()=>T,resolveLinearAdvice:()=>S,singleSidedTickmark:()=>w});function S(e,t,n){return e.map(e=>{let r=n>=e.min&&t<=e.max?s.triggered:e.hinted?s.hinted:s.regular;return{...e,min:e.min,max:e.max,state:r}})}function C({height:e,minValue:t,maxValue:n,min:r,max:i,fill:a,stroke:s,x1:c}){let l=c+8+4,u=_(r,t,n,e)-8,d=_(i,t,n,e)+8,f=`M ${c+4} ${u} 
                    A 4 4 0 0 0 ${l} ${u}
                    V ${d}
                    A 4 4 0 0 0 ${c+4} ${d}
                    Z`;return o`<path d=${f} fill=${a} stroke=${s} stroke-width="1" vector-effect="non-scaling-stroke" />`}function w({height:e,scaleWidth:n,minValue:r,maxValue:i,value:a,style:s,x1:c}){if(a>=i||a<=r)return null;let l=t(s),u=_(a,r,i,e);return o`<line x1=${c-2} x2=${c+n} y1=${u}  y2=${u} stroke=${l} stroke-width="1" vector-effect="non-scaling-stroke"/>`}function T(e,t,i,c,l,u){let d=c/2-l,f=-c/2,p=c/2-l,m=[];if(u.min>t){let n=_(u.min,t,i,e);m.push(o`<line x1=${f} x2=${p} y1=${n} y2=${n} 
                    stroke="var(--instrument-frame-tertiary-color)" stroke-width="1" vector-effect="non-scaling-stroke" 
                    stroke-dasharray="4 4"/>`)}if(u.max<i){let n=_(u.max,t,i,e);m.push(o`<line x1=${f} x2=${p} y1=${n} y2=${n} 
                    stroke="var(--instrument-frame-tertiary-color)" stroke-width="1" vector-effect="non-scaling-stroke" 
                    stroke-dasharray="4 4"/>`)}if(u.type===r.caution){let r,c=`var(--instrument-frame-primary-color)`;u.state===s.hinted?r=`var(--instrument-frame-tertiary-color)`:u.state===s.regular?r=`var(--instrument-tick-mark-tertiary-color)`:(r=`var(--on-caution-active-color)`,c=`var(--alert-caution-color)`);let f=[];for(let e=-128;e<224;e+=16)f.push(o`<g transform="translate(0 ${-e}) ">
            <path d="M 50 0 L 0 ${50}" stroke=${r} stroke-width="6"/>
            </g>
            `);let p=`adviceMask-${u.min}-${u.max}`,h=a.regular;return u.state===s.regular?h=a.regular:u.state===s.triggered&&(h=a.enhanced),o`
            <mask id=${p}>
                ${C({height:e,minValue:t,maxValue:i,min:u.min,max:u.max,fill:`white`,stroke:`black`,x1:d})}
            </mask>
            <g mask="url(#${p})">
                ${c?o`<rect x="-256" y="-512" width="512" height="1024" fill="${c}"/>`:n}
                ${f}
            </g>
            ${C({height:e,minValue:t,maxValue:i,min:u.min,max:u.max,fill:`none`,stroke:r,x1:d})}
            ${w({height:e,scaleWidth:l,minValue:t,maxValue:i,value:u.min,style:h,x1:d})}
            ${w({height:e,scaleWidth:l,minValue:t,maxValue:i,value:u.max,style:h,x1:d})}
            ${m}
        `}{let n,r,c;return u.state===s.hinted?(n=`var(--instrument-frame-tertiary-color)`,c=`var(--instrument-frame-primary-color)`,r=a.regular):u.state===s.regular?(n=`var(--instrument-regular-secondary-color)`,c=`var(--instrument-frame-primary-color)`,r=a.regular):(n=`var(--instrument-enhanced-secondary-color)`,c=n,r=a.regular),o`
            ${C({height:e,minValue:t,maxValue:i,min:u.min,max:u.max,fill:c,stroke:n,x1:d})}
            ${w({height:e,scaleWidth:l,minValue:t,maxValue:i,value:u.min,style:r,x1:d})}
            ${w({height:e,scaleWidth:l,minValue:t,maxValue:i,value:u.max,style:r,x1:d})}
            ${m}
        `}}export{g as a,l as i,S as n,h as o,p as r,d as s,x as t};