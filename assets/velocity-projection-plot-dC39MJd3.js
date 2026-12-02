import{$r as e,Xr as t,Yr as n,Zr as r,ei as i,gr as a,ii as o,mr as s,ni as c,ri as l,ti as u}from"./index-thUkKZhw.js";import{i as d,n as f,t as p}from"./vessel-DzIJbdLQ.js";import"./watch-DxpSvAYu.js";var m=u`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.container {
  position: relative;
  width: 100%;
  height: 100%;
}

.container > * {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

:host {
  display: block;
  width: 100%;
  height: 100%;
}
`,h=class extends t{constructor(...e){super(...e),this.dataPoints=[],this.currentWindFromDirection=null,this.currentWindSpeedKnots=null,this.currentFromDirection=null,this.currentSpeedKnots=null,this.vesselImage=p.cargoWindTop}render(){let t=this.currentSpeedKnots==null?null:s(Math.round(this.currentSpeedKnots),0,4);return e`
      <div class="container">
        <obc-watch
          crosshairEnabled
          northArrow
          .vessels=${[{size:f.small,...d(this.vesselImage,this.vesselImageSrc),transform:``}]}
          .windFromDirectionDeg=${this.currentWindFromDirection}
          .windKnots=${this.currentWindSpeedKnots}
          .currentFromDirectionDeg=${this.currentFromDirection}
          .current=${t}
          .padding=${70}
        >
        </obc-watch>
        <svg viewBox="${`-160 -160 320 320`}">${this.renderPlotLines()}</svg>
      </div>
    `}isSelected(e){return this.currentWindFromDirection==null||e.startAngleDeg<=this.currentWindFromDirection&&e.endAngleDeg>=this.currentWindFromDirection}color(e){return this.isSelected(e)?{totalEnergy:`var(--instrument-frame-tertiary-color)`,windEnergy:`var(--instrument-enhanced-tertiary-color)`,speed:`var(--instrument-enhanced-secondary-color)`}:{totalEnergy:`var(--instrument-frame-primary-color)`,windEnergy:`var(--instrument-frame-secondary-color)`,speed:`var(--instrument-frame-secondary-color)`}}renderPlotLines(){let e=32.5,t=this.dataPoints,n=Math.max(...t.map(e=>e.ratioWindEnergyOrExcessSpeed*e.ratioTotalEnergy),...t.map(e=>e.ratioTotalEnergy)),o=t.map(t=>{let o=a(t.startAngleDeg)-Math.PI/2,s=a(t.endAngleDeg)-Math.PI/2,c=this.color(t),l=67.5*(t.ratioTotalEnergy/n)+e,u=(l-e)*t.ratioWindEnergyOrExcessSpeed+e,d=`M ${Math.cos(s)*e} ${Math.sin(s)*e} A ${e} ${e} 0 0 0 ${Math.cos(o)*e} ${Math.sin(o)*e}`,f=`${Math.cos(o)*l} ${Math.sin(o)*l} A ${l} ${l} 0 0 1 ${Math.cos(s)*l} ${Math.sin(s)*l}`,p=`${Math.cos(o)*u} ${Math.sin(o)*u} A ${u} ${u} 1 0 1 ${Math.cos(s)*u} ${Math.sin(s)*u}`,m=`${Math.cos(s)*u} ${Math.sin(s)*u} A ${u} ${u} 1 0 0 ${Math.cos(o)*u} ${Math.sin(o)*u}`,h=i`<path d="${d} L ${p} Z" fill=${c.windEnergy} stroke=${c.windEnergy} stroke-width="1" />`,g=i`<path d="M${p}" fill="none" stroke=${c.windEnergy} stroke-width="1" />`,_=i`
      <path d="M${f}" fill="none" stroke="var(--border-silhouette-color)" stroke-width="2" />
      <path d="M${f}" fill="none" stroke="var(--element-inactive-color)" stroke-width="1" />
      `,v=i`<path d="${d} L ${f} Z" fill=${c.totalEnergy}/>`,y=t.ratioWindEnergyOrExcessSpeed>1?i`<path d="M${f} L ${m} Z" fill=${c.speed}/>`:r,b=Math.max(l,u)+.5,x=i`<line x1="${Math.cos(o)*32}" y1="${Math.sin(o)*32}" x2="${Math.cos(o)*b}" y2="${Math.sin(o)*b}" stroke="var(--border-silhouette-color)" stroke-width="1" />`,S=i`<line x1="${Math.cos(s)*32}" y1="${Math.sin(s)*32}" x2="${Math.cos(s)*b}" y2="${Math.sin(s)*b}" stroke="var(--border-silhouette-color)" stroke-width="1" />`;return i`<g>
      ${v}
        ${h}
        ${y}
        ${_}
        ${g}
        ${x}
        ${S}
      </g>`});return i`<g>
        ${o}
      </g>`}static{this.styles=c(m)}};l([n({type:Array,attribute:!1})],h.prototype,`dataPoints`,void 0),l([n({type:Number})],h.prototype,`currentWindFromDirection`,void 0),l([n({type:Number})],h.prototype,`currentWindSpeedKnots`,void 0),l([n({type:Number})],h.prototype,`currentFromDirection`,void 0),l([n({type:Number})],h.prototype,`currentSpeedKnots`,void 0),l([n({type:String})],h.prototype,`vesselImage`,void 0),l([n({type:Object,attribute:!1})],h.prototype,`vesselImageSrc`,void 0),h=l([o(`obc-velocity-projection-plot`)],h);export{h as ObcVelocityProjectionPlot};