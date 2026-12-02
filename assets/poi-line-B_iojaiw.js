import{$r as e,Xr as t,Yr as n,Zr as r,ai as i,ii as a,ni as o,ri as s,ti as c}from"./index-h7jRc6dQ.js";import{n as l,r as u,t as d}from"./poi-graphic-line-DTnh9BOV.js";import{n as f}from"./pointerDot-JDmNqD7l.js";var p=c`* {
  -webkit-tap-highlight-color: transparent;
}

.offset-wrapper {
  --obc-poi-line-transition-duration: 0s;
  transform: translateX(var(--poi-offset, 0));
  transition: transform var(--obc-poi-line-transition-duration, 0.1s) ease-out;
}

.offset-wrapper.animate-position {
  --obc-poi-line-transition-duration: 0.1s;
}

.container {
  position: relative;
}

:host {
  display: block;
  width: 0;
  --obc-poi-line-line-color: var(--overlay-element-active-color);
  --obc-poi-line-outline-color: var(--element-disabled-color);
  --obc-poi-line-dash-array: 1 3;
  --obc-poi-line-route-dash-array: 4 3;
  --obc-poi-line-current-dash-array: var(--obc-poi-line-dash-array);
}

.offset-wrapper.poi-style-selected,
.offset-wrapper.poi-style-enhanced {
  --obc-poi-line-line-color: var(--overlay-element-active-color);
  --obc-poi-line-outline-color: var(--element-active-color);
}

.offset-wrapper.poi-style-alarm {
  --obc-poi-line-line-color: var(--alert-alarm-color);
  --obc-poi-line-outline-color: var(--on-alarm-color);
}

.offset-wrapper.poi-style-caution {
  --obc-poi-line-line-color: var(--alert-caution-color);
  --obc-poi-line-outline-color: var(--alert-caution-outline-color);
}

.offset-wrapper.poi-style-warning {
  --obc-poi-line-line-color: var(--alert-warning-color);
  --obc-poi-line-outline-color: var(--on-warning-color);
}

.offset-wrapper.poi-style-route {
  --obc-poi-line-line-color: var(--instrument-enhanced-secondary-color);
  --obc-poi-line-outline-color: var(--overlay-element-active-color);
}

.offset-wrapper.line-type-dashed.poi-style-route {
  --obc-poi-line-line-color: var(--base-blue-500);
  --obc-poi-line-outline-color: var(--base-blue-050);
  --obc-poi-line-current-dash-array: var(--obc-poi-line-route-dash-array);
}

.container > * {
  position: absolute;
  top: -1px;
  left: 0;
}
`,m=i({ObcPoiLine:()=>h}),h=class extends t{constructor(...e){super(...e),this.height=96,this.poiStyle=l.Normal,this.lineType=d.Regular,this.offset=0,this.hasPointer=!1,this.animatePosition=!1}render(){let t=u(this.poiStyle,this.lineType),n=this.height-2,i=this.poiStyle===l.Regular||this.poiStyle===l.Normal?2:1,a=n+t.width+t.dotStart,o=-t.width/2+(this.offset<0?this.offset:0);return e`
      <div
        class="offset-wrapper poi-style-${this.poiStyle} line-type-${this.lineType}${this.animatePosition?` animate-position`:``}"
      >
        <div
          class="container"
          style="height: ${a}px; width: ${t.width}px; transform: translateX(${o}px);"
        >
          <obc-poi-graphic-line
            .lineHeight=${n}
            .lineStyle=${this.poiStyle}
            .lineType=${this.lineType}
            .offset=${this.offset}
          ></obc-poi-graphic-line>
          ${this.hasPointer?f({lineStyle:this.poiStyle,centerX:2+(this.offset>0?this.offset:0),centerY:n+i,width:t.width+(this.offset>0?this.offset:0),vbHeight:a,lineColor:t.lineColor,outlineColor:t.outlineColor}):r}
        </div>
      </div>
    `}static{this.styles=o(p)}};s([n({type:Number})],h.prototype,`height`,void 0),s([n({type:String})],h.prototype,`poiStyle`,void 0),s([n({type:String})],h.prototype,`lineType`,void 0),s([n({type:Number})],h.prototype,`offset`,void 0),s([n({type:Boolean})],h.prototype,`hasPointer`,void 0),s([n({type:Boolean})],h.prototype,`animatePosition`,void 0),h=s([a(`obc-poi-line`)],h);export{m as t};