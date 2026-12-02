import{_r as e,ai as t,ei as n,gr as r,vr as i}from"./index-ChT0uVmO.js";var a=t({BAR_HALF_THICKNESS:()=>8,LINEAR_DOT_ANGLE_SPACING:()=>72,LinearRotPosition:()=>D,ROT_ZERO_DEADBAND_DEG:()=>m,ROT_ZERO_DEADBAND_PX:()=>h,RotPosition:()=>s,RotType:()=>o,renderLinearRotBarDots:()=>j,renderLinearRotBarStatic:()=>A,renderLinearRotDots:()=>k,renderLinearRotZeroPill:()=>C,renderRotBarDots:()=>T,renderRotBarStatic:()=>w,renderRotDots:()=>v,renderRotZeroPill:()=>S,rotBarThresholdAngle:()=>x,shortestAngularDeltaDeg:()=>b}),o=function(e){return e.dots=`dots`,e.bar=`bar`,e}({}),s=function(e){return e.scale=`scale`,e.innerCircle=`innerCircle`,e}({}),c=5,l=Array.from({length:c},(e,t)=>360/c*t),u=172,d=100,f=8,p=4,m=.05,h=.5;function g(e,t=0){return(e===`scale`?u:d)+t}function _(e,t){let n=r(e);return{cx:Math.sin(n)*t,cy:-Math.cos(n)*t}}function v(e,t,r=0){let i=g(t,r);return n`${l.map(t=>{let{cx:r,cy:a}=_(t,i);return n`<circle cx="${r}" cy="${a}" r="${f}" fill="${e}" />`})}`}function y(e,t,n){let i=n+8,a=n-8,o=r(e),s=r(t),c=Math.sin(o)*i,l=-Math.cos(o)*i,u=Math.sin(o)*a,d=-Math.cos(o)*a,f=Math.sin(s)*i,p=-Math.cos(s)*i,m=Math.sin(s)*a,h=-Math.cos(s)*a,g=((s-o)%(2*Math.PI)+2*Math.PI)%(2*Math.PI),_,v;return g<=Math.PI?(_=1,v=0):(_=0,v=1),[`M ${c} ${l}`,`A ${i} ${i} 0 0 ${_} ${f} ${p}`,`A 8 8 0 0 ${_} ${m} ${h}`,`A ${a} ${a} 0 0 ${v} ${u} ${d}`,`Z`].join(` `)}function b(t,n){let r=e(n-t);return r<=180?r:360-r}function x(e,t=0){let n=g(e,t);return i(8/n)}function S(e,t,r,i=0){let a=g(r,i);return n`
    <g transform="rotate(${t})">
      <rect
        x="${-4}"
        y="${-a-8}"
        width="${8}"
        height="${16}"
        rx="${4}"
        fill="${e}"
      />
    </g>
  `}function C(e,t,r){return n`
    <rect
      x="${t-4}"
      y="${r-8}"
      width="${8}"
      height="${16}"
      rx="${4}"
      fill="${e}"
    />
  `}function w(e){let{startAngle:t,endAngle:r,barColor:i,position:a,maskId:o=`rot-bar-mask`,radiusOffset:s=0}=e;if(b(t,r)<x(a,s))return n``;let c=y(t,r,g(a,s));return n`
    <defs>
      <clipPath id="${o}">
        <path d="${c}" />
      </clipPath>
    </defs>
    <path d="${c}" fill="${i}" />
  `}function T(e,t,r=0){let i=g(t,r);return n`
    ${l.map(t=>{let{cx:r,cy:a}=_(t,i);return n`<circle cx="${r}" cy="${a}" r="${p}" fill="${e}" />`})}
  `}360/c;var E=4,D=function(e){return e.track=`track`,e.scale=`scale`,e}({});function O(e,t,r,i,a){if(r<=0)return n``;let o=c*r,s=i/2+o,l=Math.floor(-s/r),u=Math.ceil(s/r),d=[];for(let i=l;i<=u;i++)d.push(n`<circle cx="${i*r}" cy="${t}" r="${a}" fill="${e}" />`);return n`${d}`}function k(e,t,n,r){return O(e,t,n,r,E)}function A(e){let{startX:t,endX:r,barColor:i,trackY:a,maskId:o=`rot-bar-mask-linear`}=e;if(Math.abs(r-t)<8)return n``;let s=a-8,c=a+8,l=r>=t,u=t,d=r,f=l?`M ${u} ${s} L ${d} ${s} A 8 8 0 0 1 ${d} ${c} L ${u} ${c} Z`:`M ${u} ${s} L ${d} ${s} A 8 8 0 0 0 ${d} ${c} L ${u} ${c} Z`;return n`
    <defs>
      <clipPath id="${o}">
        <path d="${f}" />
      </clipPath>
    </defs>
    <path d="${f}" fill="${i}" />
  `}function j(e,t,n,r){return O(e,t,n,r,E)}export{o as a,k as c,w as d,v as f,b as g,a as h,s as i,C as l,x as m,m as n,j as o,S as p,h as r,A as s,D as t,T as u};