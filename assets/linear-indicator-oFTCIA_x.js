import{ei as e,hr as t}from"./index-BM83JqvP.js";var n=function(e){return e.vertical=`vertical`,e.horizontal=`horizontal`,e}({}),r=function(e){return e.regular=`regular`,e.enhanced=`enhanced`,e.categorical=`categorical`,e}({}),i=4,a=1;function o(e,n){return e.height*t(n)/100}function s(e,t){return{x:e.x-t,y:e.y-t,width:e.width+2*t,height:e.height+2*t}}function c(e){return Math.round(e*1e3)/1e3}function l(e,n,r){return n.length<2?``:n.map((i,a)=>{let o=e.x+a/(n.length-1)*r,s=e.y+e.height*(1-t(i)/100);return`${c(o)},${c(s)}`}).join(` `)}function u(e){switch(e){case`enhanced`:return`var(--element-neutral-enhanced-color)`;case`categorical`:return`var(--base-teal-400)`;default:return`var(--element-neutral-color)`}}function d(e){switch(e){case`enhanced`:return`var(--element-neutral-enhanced-color)`;case`categorical`:return`var(--base-teal-500)`;default:return`var(--element-neutral-color)`}}function f(e){switch(e){case`enhanced`:return`var(--instrument-enhanced-tertiary-color)`;case`categorical`:return`var(--base-teal-100)`;default:return`var(--instrument-regular-tertiary-color)`}}function p(e,t,n){let r=c(e.x),i=c(e.y),a=c(e.x+t),o=c(e.y+e.height),s=c(n);return`M ${c(e.x+n)} ${i} H ${a} V ${o} H ${c(e.x+n)} A ${s} ${s} 0 0 1 ${r} ${c(o-n)} V ${c(e.y+n)} A ${s} ${s} 0 0 1 ${c(e.x+n)} ${i} Z`}function m(t,n,r,i){let a=s(t,.5),l=o(a,n),d=`${i}-bar-clip`;return e`
    <clipPath id=${d}>
      <rect x=${a.x} y=${a.y} width=${a.width} height=${a.height} rx="2.5"></rect>
    </clipPath>
    <rect
      class="bar-background"
      x=${t.x}
      y=${t.y}
      width=${t.width}
      height=${t.height}
      rx="2"
      style="fill: var(--instrument-frame-secondary-color); stroke: var(--border-outline-color)"
    ></rect>
    <rect
      class="bar-fill"
      clip-path="url(#${d})"
      x=${a.x}
      y=${c(a.y+a.height-l)}
      width=${a.width}
      height=${c(l)}
      style="fill: ${u(r)}"
    ></rect>
  `}function h(t,n,r,s,u){let m=t.width-i-a,h=l(t,n,m),g=c(t.y+t.height),_=h?`M ${c(t.x)},${g} L ${h.split(` `).join(` L `)} L ${c(t.x+m)},${g} Z`:``,v=t.x+t.width-i,y=o(t,r),b=d(s),x=`${u}-trend-clip`,S=`${u}-trend-bar-clip`;return e`
    <clipPath id=${x}>
      <path d=${p(t,m,2)}></path>
    </clipPath>
    <clipPath id=${S}>
      <rect x=${v} y=${t.y} width=${i} height=${t.height} rx="2"></rect>
    </clipPath>
    ${_?e`
          <path
            class="trend-area"
            clip-path="url(#${x})"
            d=${_}
            style="fill: ${f(s)}"
          ></path>
          <polyline
            class="trend-line"
            clip-path="url(#${x})"
            points=${h}
            fill="none"
            style="stroke: ${b}"
            stroke-width="1"
            vector-effect="non-scaling-stroke"
          ></polyline>
        `:``}
    <rect
      class="trend-track"
      x=${v}
      y=${t.y}
      width=${i}
      height=${t.height}
      rx="2"
      style="fill: var(--border-divider-color)"
    ></rect>
    <rect
      class="trend-bar-fill"
      clip-path="url(#${S})"
      x=${v}
      y=${c(t.y+t.height-y)}
      width=${i}
      height=${c(y)}
      style="fill: ${b}"
    ></rect>
  `}export{n as IndicatorDirection,r as LinearIndicatorScheme,s as expandRect,o as fillHeight,m as renderLinearBar,h as renderTrendGraph,p as roundedLeftRectPath,d as schemeAccentToken,f as schemeAreaToken,u as schemeFillToken,l as trendPolylinePoints};