import{$r as e,Xr as t,Yr as n,Zr as r,ei as i,ii as a,mr as o,ni as s,ri as c,ti as l}from"./index-CmsU_36H.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-block;
  width: var(--global-size-spacing-touch-target-min);
  height: var(--global-size-spacing-touch-target-min);
}

.indicator {
  width: 100%;
  height: 100%;
  display: block;
}

.frame {
  fill: var(--instrument-frame-primary-color);
  stroke: var(--instrument-frame-tertiary-color);
  stroke-width: 1;
}

.fill {
  fill: var(--instrument-enhanced-tertiary-color);
}

.line {
  fill: none;
  stroke: var(--instrument-enhanced-secondary-color);
  stroke-width: 1;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.dot {
  fill: var(--instrument-enhanced-secondary-color);
}
`,d=function(e){return e.outline=`outline`,e.filled=`filled`,e}({}),f=8,p=8,m=32,h=4,g=3,_=class extends t{constructor(...e){super(...e),this.variant=`outline`,this.values=[],this.idBase=typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():Math.random().toString(16).slice(2)}clamp01(e){return Number.isFinite(e)?o(e,0,1):0}get points(){let e=Array.isArray(this.values)?this.values:[];if(e.length===0)return[];let t=f,n=p,r=m;if(e.length===1)return[{x:40,y:n+(1-this.clamp01(e[0]??0))*r}];let i=r/(e.length-1);return e.map((e,a)=>{let o=this.clamp01(e);return{x:t+i*a,y:n+(1-o)*r}})}get linePath(){let e=this.points;if(e.length===0)return``;let[t,...n]=e;return t?n.reduce((e,t)=>`${e} L ${t.x} ${t.y}`,`M ${t.x} ${t.y}`):``}get fillPath(){if(this.variant!==`filled`)return``;let e=this.points;if(e.length===0)return``;let t=e[0],n=e[e.length-1];if(!t||!n)return``;let r=p;return`M ${t.x} ${r} L ${t.x} ${t.y} ${this.linePath.slice(`M ${t.x} ${t.y}`.length)} L ${n.x} ${r} Z`}get dotCenter(){let e=this.points,t=e[e.length-1];if(t)return{x:40,y:t.y}}render(){let t=this.variant===`filled`,n=this.linePath,a=this.fillPath,o=this.dotCenter,s=`dept-indicator-clip-${this.idBase}`;return e`
      <svg
        class="indicator"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id=${s} clipPathUnits="userSpaceOnUse">
            <rect
              x=${f}
              y=${p}
              width=${m}
              height=${m}
              rx=${h}
            />
          </clipPath>
        </defs>

        <rect
          x=${f}
          y=${p}
          width=${m}
          height=${m}
          rx=${h}
          class="frame"
          vector-effect="non-scaling-stroke"
        />

        ${t&&a?i`<path
              d=${a}
              class="fill"
              clip-path="url(#${s})"
              vector-effect="non-scaling-stroke"
            />`:r}
        ${n?i`<path
              d=${n}
              class="line"
              clip-path="url(#${s})"
              vector-effect="non-scaling-stroke"
            />`:r}
        ${o?i`<circle
              cx=${o.x}
              cy=${o.y}
              r=${g}
              class="dot"
              vector-effect="non-scaling-stroke"
            />`:r}
      </svg>
    `}static{this.styles=s(u)}};c([n({type:String})],_.prototype,`variant`,void 0),c([n({type:Array})],_.prototype,`values`,void 0),_=c([a(`obc-depth-indicator`)],_);export{_ as ObcDepthIndicator,d as ObcDepthIndicatorVariant};