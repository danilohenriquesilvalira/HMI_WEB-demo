import{$r as e,Bn as t,Xr as n,Yr as r,Zr as i,ei as a,ii as o,ni as s,ri as c,ti as l,zn as u}from"./index-BEPnIv44.js";import{a as d,n as f,o as p,r as m,t as h}from"./thruster-CBWwB-PT.js";var g=l`* {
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
`,_=class extends n{constructor(...e){super(...e),this._thrustSetpointId=`me-thrust-sp-${Math.random().toString(36).slice(2,9)}`,this._speedSetpointId=`me-speed-sp-${Math.random().toString(36).slice(2,9)}`,this.thrust=0,this.thrustTouching=!1,this.atThrustSetpoint=!1,this.speed=0,this.speedTouching=!1,this.atSpeedSetpoint=!1,this.autoAtThrustSetpoint=!0,this.autoAtSpeedSetpoint=!0,this.autoAtThrustSetpointDeadband=1,this.autoAtSpeedSetpointDeadband=1,this.thrustSetpointAtZeroDeadband=.5,this.speedSetpointAtZeroDeadband=.5,this.state=u.active,this.priority=t.regular,this.thrustAdvices=[]}render(){let n=h(this.thrust,this.thrustSetpoint,{atSetpoint:this.atThrustSetpoint,autoAtSetpoint:this.autoAtThrustSetpoint,autoAtSetpointDeadband:this.autoAtThrustSetpointDeadband,touching:this.thrustTouching}),r=d({atSetpoint:n,touching:this.thrustTouching},this.state,this.priority),o=h(this.speed,this.speedSetpoint,{atSetpoint:this.atSpeedSetpoint,autoAtSetpoint:this.autoAtSpeedSetpoint,autoAtSetpointDeadband:this.autoAtSpeedSetpointDeadband,touching:this.speedTouching}),s=d({atSetpoint:o,touching:this.speedTouching},this.state,this.priority),c=a`<rect x="-80" y="-176" width="160" height="352" fill="var(--instrument-frame-primary-color)" stroke="var(--instrument-frame-tertiary-color)" rx="8"/>`,l=a`<rect x="-80" y="-176" width="160" height="352" fill="none" stroke="var(--instrument-frame-tertiary-color)" rx="8" vector-effect="non-scaling-stroke"/>`,g=a`<rect x="-56" y="-176" width="48" height="352" fill="var(--instrument-frame-secondary-color)" vector-effect="non-scaling-stroke" stroke="var(--instrument-frame-secondary-color)"/>`,_=a`<rect x="8" y="-176" width="48" height="352" fill="var(--instrument-frame-secondary-color)" vector-effect="non-scaling-stroke" stroke="var(--instrument-frame-secondary-color)"/>`,v=a`<rect x="8" y="-2" height="4" width="72" fill="${r.zeroLineColor}" stroke=${r.zeroLineColor} vector-effect="non-scaling-stroke"/>`,{topAdvices:y,bottomAdvices:b}=f(this.thrustAdvices,this.thrustSetpoint),x=a`<g transform="translate(44, 0)">
      ${p(174,Math.max(this.thrust,0),{box:r.boxColor,container:``},{hideContainer:!0,hideTicks:r.hideTicks,flipAdicePattern:!1,narrow:!1,off:this.state===u.off},y)}</g>`,S=a`<g transform="rotate(180) scale(-1,1) translate(44)">
     ${p(174,Math.max(-this.thrust,0),{box:r.boxColor,container:``},{hideContainer:!0,hideTicks:r.hideTicks,flipAdicePattern:!1,narrow:!1,off:this.state===u.off},b)}</g>`,C=this.thrustSetpoint===void 0?i:a`<g transform="translate(44, 0)">${m(174,this.thrustSetpoint,{state:this.state,priority:this.priority,atSetpoint:n,touching:this.thrustTouching,setpointAtZeroDeadband:this.thrustSetpointAtZeroDeadband,singleSided:!0,narrow:!1,id:this._thrustSetpointId})}</g>`,w=352*(this.speed/100)+2,T=176-w,E=this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`,D=a`<rect x="-56" y=${T} width="48" height=${w} fill=${E} stroke=${E} vector-effect="non-scaling-stroke">`,O=a`<rect x="-56" y=${T-2} width="48" height="4" rx="2" fill=${s.boxColor} stroke=${s.boxColor}/>
`,k=this.speedSetpoint===void 0?i:a`<g transform="scale(-1 1) translate(44, 176)">${m(350,this.speedSetpoint,{state:this.state,priority:this.priority,atSetpoint:o,touching:this.speedTouching,setpointAtZeroDeadband:this.speedSetpointAtZeroDeadband,singleSided:!0,narrow:!1,id:this._speedSetpointId})}</g>`;return e`
      <div class="container">
        <svg viewbox="-100 -200 200 400">
          ${c} ${g} ${_} ${v} ${x}
          ${S} ${D} ${O} ${l} ${C}
          ${k}
        </svg>
      </div>
    `}static{this.styles=s(g)}};c([r({type:Number})],_.prototype,`thrust`,void 0),c([r({type:Number})],_.prototype,`thrustSetpoint`,void 0),c([r({type:Boolean})],_.prototype,`thrustTouching`,void 0),c([r({type:Boolean})],_.prototype,`atThrustSetpoint`,void 0),c([r({type:Number})],_.prototype,`speed`,void 0),c([r({type:Number})],_.prototype,`speedSetpoint`,void 0),c([r({type:Boolean})],_.prototype,`speedTouching`,void 0),c([r({type:Boolean})],_.prototype,`atSpeedSetpoint`,void 0),c([r({type:Boolean,attribute:!1})],_.prototype,`autoAtThrustSetpoint`,void 0),c([r({type:Boolean,attribute:!1})],_.prototype,`autoAtSpeedSetpoint`,void 0),c([r({type:Number})],_.prototype,`autoAtThrustSetpointDeadband`,void 0),c([r({type:Number})],_.prototype,`autoAtSpeedSetpointDeadband`,void 0),c([r({type:Number})],_.prototype,`thrustSetpointAtZeroDeadband`,void 0),c([r({type:Number})],_.prototype,`speedSetpointAtZeroDeadband`,void 0),c([r({type:String})],_.prototype,`state`,void 0),c([r({type:String})],_.prototype,`priority`,void 0),c([r({type:Array})],_.prototype,`thrustAdvices`,void 0),_=c([o(`obc-main-engine`)],_);export{_ as ObcMainEngine};