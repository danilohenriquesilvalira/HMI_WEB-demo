import{$r as e,Ot as t,Sr as n,Xr as r,Yr as i,ai as a,ei as o,ii as s,ni as c,ri as l,ti as u}from"./index-BM83JqvP.js";var d=u`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  --obc-poi-line-line-color: var(--overlay-element-active-color);
  --obc-poi-line-outline-color: var(--element-disabled-color);
  --obc-poi-line-dash-array: 1 3;
  --obc-poi-line-route-dash-array: 4 3;
  --obc-poi-line-current-dash-array: var(--obc-poi-line-dash-array);
}

.wrapper.line-style-selected,
.wrapper.line-style-enhanced {
  --obc-poi-line-line-color: var(--overlay-element-active-color);
  --obc-poi-line-outline-color: var(--element-active-color);
}

.wrapper.line-style-alarm {
  --obc-poi-line-line-color: var(--alert-alarm-color);
  --obc-poi-line-outline-color: var(--on-alarm-color);
}

.wrapper.line-style-caution {
  --obc-poi-line-line-color: var(--alert-caution-color);
  --obc-poi-line-outline-color: var(--alert-caution-outline-color);
}

.wrapper.line-style-warning {
  --obc-poi-line-line-color: var(--alert-warning-color);
  --obc-poi-line-outline-color: var(--on-warning-color);
}

.wrapper.line-style-route {
  --obc-poi-line-line-color: var(--instrument-enhanced-secondary-color);
  --obc-poi-line-outline-color: var(--overlay-element-active-color);
}

.wrapper.line-type-dashed.line-style-route {
  --obc-poi-line-line-color: var(--base-blue-500);
  --obc-poi-line-outline-color: var(--base-blue-050);
  --obc-poi-line-current-dash-array: var(--obc-poi-line-route-dash-array);
}
`,f=a({ObcPoiGraphicLine:()=>A,POILineType:()=>h,POIStyle:()=>m,POI_LINE_TYPE_OPTIONS:()=>O,POI_STYLE_OPTIONS:()=>D,POI_VISUAL_VARIANTS:()=>k,getPOILineConfig:()=>E,graphicLine:()=>j,resolvePOIStyle:()=>T}),p,m=function(e){return e.Normal=`normal`,e.Enhanced=`enhanced`,e.Regular=`regular`,e.Selected=`selected`,e.Alarm=`alarm`,e.Caution=`caution`,e.Warning=`warning`,e.Route=`route`,e}({}),h=function(e){return e.Regular=`regular`,e.Dashed=`dashed`,e}({}),g={lineColor:`var(--obc-poi-line-line-color, var(--overlay-element-active-color))`,outlineColor:`var(--obc-poi-line-outline-color, var(--element-disabled-color))`},_={...g,width:6,lineWidth:1,outlineWidth:1,shadowAlpha:.8,dotStart:2,lineEnd:3,filterDimensions:{x:.5,y:.5,width:3}},v={width:8,lineWidth:1.5,outlineWidth:2,shadowAlpha:.2,dotStart:0,lineEnd:3,filterDimensions:{x:0,y:0,width:4}},y={dashArray:`var(--obc-poi-line-current-dash-array, 1 3)`,dashOffset:0,strokeLinecap:`butt`},b={...g,width:8,lineWidth:1.5,outlineWidth:2,shadowAlpha:.2,dotStart:0,lineEnd:3,filterDimensions:{x:0,y:0,width:4}},x={..._,...y,dashOutlineAndShadow:!0},S={..._,width:8,lineWidth:1,outlineWidth:2,shadowAlpha:v.shadowAlpha,...y},C={...b,lineWidth:1,outlineWidth:2,dashArray:`var(--obc-poi-line-current-dash-array, 4 3)`,dashOffset:0,strokeLinecap:`butt`},w={regular:{regular:_,dashed:x},selected:{regular:{...g,...v},dashed:S},alarm:{regular:{...g,...v},dashed:x},caution:{regular:{...g,...v},dashed:x},warning:{regular:{...g,...v},dashed:x},route:{regular:b,dashed:C}};function T(e){switch(e){case`enhanced`:case`selected`:return`selected`;case`alarm`:return`alarm`;case`caution`:return`caution`;case`warning`:return`warning`;case`route`:return`route`;default:return`regular`}}function E(e,t=`regular`){let n=T(e),r=t===`dashed`?`dashed`:`regular`;return w[n][r]}var D=[`regular`,`selected`,`alarm`,`caution`,`warning`,`route`],O=[`regular`,`dashed`],k=[{style:`regular`,type:`regular`},{style:`selected`,type:`regular`},{style:`alarm`,type:`regular`},{style:`warning`,type:`regular`},{style:`caution`,type:`regular`},{style:`route`,type:`regular`},{style:`regular`,type:`dashed`},{style:`selected`,type:`dashed`},{style:`alarm`,type:`dashed`},{style:`warning`,type:`dashed`},{style:`caution`,type:`dashed`},{style:`route`,type:`dashed`}],A=class extends r{static{p=this}constructor(...e){super(...e),this._idPrefix=`poi-graphic-line-${p._idCounter++}`,this.lineHeight=96,this.lineStart=1,this.lineStyle=`enhanced`,this.lineType=`regular`,this.offset=0}static{this._idCounter=0}render(){let t=E(this.lineStyle,this.lineType);return e`
      <div
        class="wrapper line-style-${this.lineStyle} line-type-${this.lineType}"
      >
        ${j({style:t,lineHeight:this.lineHeight,lineStart:this.lineStart,totalHeight:this.lineHeight+this.lineStart,offset:this.offset,idPrefix:this._idPrefix})}
      </div>
    `}static{this.styles=c(d)}};l([i({type:Number})],A.prototype,`lineHeight`,void 0),l([i({type:Number})],A.prototype,`lineStart`,void 0),l([i({type:String})],A.prototype,`lineStyle`,void 0),l([i({type:String})],A.prototype,`lineType`,void 0),l([i({type:Number})],A.prototype,`offset`,void 0),A=p=l([s(`obc-poi-graphic-line`)],A);function j({style:e,lineHeight:r,lineStart:i=1,totalHeight:a,offset:s,idPrefix:c}){let l=e.outlineWidth,u=l/2,d=u+t(e.width,l)/2,f,p;s>=0?(f=d,p=f+s):(f=d-s,p=d);let m=e.width+Math.abs(s),h=Math.max(i,u),g=Math.min(i+r,a-u),_=Math.min(i+10,g),v=Math.min(_+30,g),y=!!e.dashArray,b=e.dashArray,x=e.dashArray?`${e.dashOffset??0}`:void 0,S=y&&e.dashOutlineAndShadow===!0,C=S?b:void 0,w=S?x:void 0,T=e=>`${c}-${e}`,E=T(`mask`),D=T(`filter`),O=T(`linear-gradient`),k=T(`bg-fix`),A=T(`hard-alpha`),j=T(`drop-shadow`),M=T(`shape`),N;N=s===0?`M${f} ${h}V ${g}`:`M${f} ${h}V ${_} L ${p} ${v}V ${g}`;let P=`M${f} ${h}V ${h+.001}`;return o`
    <svg
      width="${m}"
      height="${a}"
      viewBox="0 0 ${m} ${a}"
      fill="none"
      vector-effect="non-scaling-stroke"
    >
      <mask id="${E}" maskUnits="userSpaceOnUse">
        <rect
          x="0"
          y="0"
          width=${m}
          height=${a}
          fill="url(#${O})"
        />
      </mask>
      <g mask="url(#${E})">
        <g filter="url(#${D})">
          <path
            d=${N}
            stroke="${e.outlineColor}"
            stroke-width="${e.outlineWidth}"
            stroke-linecap="${S?e.strokeLinecap??`butt`:`butt`}"
            stroke-linejoin="round"
            stroke-dasharray=${n(C)}
            stroke-dashoffset=${n(w)}
          />
        </g>
        <path
          d=${N}
          stroke="${e.outlineColor}"
          stroke-width="${e.outlineWidth}"
          stroke-linecap="${S?e.strokeLinecap??`butt`:y?`round`:e.strokeLinecap??`round`}"
          stroke-dasharray=${n(C)}
          stroke-dashoffset=${n(w)}
        />
        <path
          d=${N}
          stroke="${e.lineColor}"
          stroke-width="${e.lineWidth}"
          stroke-linecap="${e.strokeLinecap??`round`}"
          stroke-dasharray=${n(b)}
          stroke-dashoffset=${n(x)}
        />
        ${y?o`<path
              d=${P}
              stroke="${e.lineColor}"
              stroke-width="${e.lineWidth}"
              stroke-linecap="round"
              stroke-linejoin="round"
            ></path>`:null}
      </g>
      <defs>
        <filter
          id="${D}"
          x="-3"
          y="-3"
          width="${m+6}"
          height="${a+6}"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB"
        >
          <feFlood flood-opacity="0" result="${k}" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="${A}"
          />
          <feOffset dy="0" />
          <feGaussianBlur stdDeviation="0.85" />
          <feComposite in2="${A}" operator="out" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${e.shadowAlpha} 0"
          />
          <feBlend
            mode="normal"
            in2="${k}"
            result="${j}"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="${j}"
            result="${M}"
          />
        </filter>
        <linearGradient
          id="${O}"
          gradientTransform="rotate(90)"
        >
          <stop stop-color="white" />
          <stop offset="1" stop-color="black" />
        </linearGradient>
      </defs>
    </svg>
  `}export{T as a,f as i,m as n,E as r,h as t};