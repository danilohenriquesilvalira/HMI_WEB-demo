import{$r as e,Xr as t,Yr as n,ei as r,ii as i,ni as a,ri as o,ti as s}from"./index-ChT0uVmO.js";import{IndicatorDirection as c}from"./linear-indicator-C2htG9t8.js";var l=s`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 48px;
  height: 48px;
}

svg {
  display: block;
  width: 100%;
  height: 100%;
}

.frame {
  fill: var(--instrument-frame-primary-color);
  stroke: var(--instrument-frame-tertiary-color);
}

.rail {
  fill: var(--instrument-frame-tertiary-color);
}

.cylinder {
  fill: var(--instrument-frame-tertiary-color);
  stroke: var(--instrument-frame-tertiary-color);
}

:host([value="regular"]) .cylinder {
  fill: var(--automation-symbol-static-background-color);
  stroke: var(--element-neutral-color);
}

:host([value="enhanced"]) .cylinder {
  fill: var(--base-blue-300);
  stroke: var(--element-neutral-enhanced-color);
}
`,u=function(e){return e.static=`static`,e.regular=`regular`,e.enhanced=`enhanced`,e}({}),d=3,f=[12,20,28,36],p=[12,20,28,36],m=class extends t{constructor(...e){super(...e),this.value=`static`,this.direction=c.vertical}renderHorizontal(){return r`
      <rect class="rail" x="6" y="38" width="36" height="4" rx="2" />
      <rect class="frame" x="6" y="12" width="36" height="24" rx="4" />
      <rect class="rail" x="9" y="24" width="30" height="1" rx="0.5" />
      ${f.map(e=>r`<circle class="cylinder" cx=${e} cy="18" r=${d} />`)}
    `}renderVertical(){return r`
      <rect class="frame" x="12" y="6" width="24" height="36" rx="4" />
      <rect class="rail" x="16" y="10" width="1" height="28" rx="0.5" />
      <rect class="rail" x="31" y="10" width="1" height="28" rx="0.5" />
      ${p.map(e=>r`<circle class="cylinder" cx="24" cy=${e} r=${d} />`)}
    `}render(){return e`
      <svg viewBox="0 0 48 48" aria-hidden="true">
        ${this.direction===c.horizontal?this.renderHorizontal():this.renderVertical()}
      </svg>
    `}static{this.styles=a(l)}};o([n({type:String,reflect:!0})],m.prototype,`value`,void 0),o([n({type:String,reflect:!0})],m.prototype,`direction`,void 0),m=o([i(`obc-indicator-engine`)],m);export{u as IndicatorEngineValue,m as ObcIndicatorEngine};