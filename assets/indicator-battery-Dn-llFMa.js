import{$r as e,Xr as t,Yr as n,Zr as r,ii as i,ni as a,ri as o,ti as s}from"./index-BEPnIv44.js";import{IndicatorDirection as c,LinearIndicatorScheme as l,renderLinearBar as u,renderTrendGraph as d}from"./linear-indicator-DesHv594.js";var f=s`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  position: relative;
  width: 48px;
  height: 48px;
}

svg {
  display: block;
  width: 100%;
  height: 100%;
}

.shell {
  fill: var(--instrument-frame-primary-color);
  stroke: var(--instrument-frame-tertiary-color);
}

.tip {
  fill: var(--instrument-frame-tertiary-color);
}

.icon-wrapper {
  position: absolute;
  inset: 12px;
  color: var(--element-neutral-color);
}

:host([value="enhanced"]) .icon-wrapper {
  color: var(--element-neutral-enhanced-color);
}

:host([value="categorical"]) .icon-wrapper {
  color: var(--base-teal-500);
}

.icon-wrapper ::slotted(*),
.icon-wrapper obi-energy-battery {
  display: block;
  width: 100%;
  height: 100%;
}
`,p=function(e){return e.bar=`bar`,e.trend=`trend`,e}({}),m=function(e){return e.regular=`regular`,e.enhanced=`enhanced`,e.categorical=`categorical`,e}({}),h={x:6,y:8,width:36,height:32},g={x:8,y:6,width:32,height:36},_={x:9,y:11,width:30,height:26},v={x:11,y:9,width:26,height:30},y={x:8,y:10,width:32,height:28},b={x:10,y:8,width:28,height:32},x=`M42 18 H44 A2 2 0 0 1 46 20 V28 A2 2 0 0 1 44 30 H42 Z`,S=`M18 6 V4 A2 2 0 0 1 20 2 H28 A2 2 0 0 1 30 4 V6 Z`,C=class extends t{constructor(...e){super(...e),this.direction=c.vertical,this.variant=`bar`,this.value=`regular`,this.level=0,this.data=[],this.hasIcon=!1}get scheme(){switch(this.value){case`enhanced`:return l.enhanced;case`categorical`:return l.categorical;default:return l.regular}}render(){let t=this.direction===c.horizontal,n=this.variant===`trend`,i=t?h:g,a=t?n?y:_:n?b:v,o=this.hasIcon&&this.variant===`bar`;return e`
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          class="tip"
          d=${t?x:S}
        />
        <rect
          class="shell"
          x=${i.x}
          y=${i.y}
          width=${i.width}
          height=${i.height}
          rx="4"
        />
        ${this.variant===`trend`?d(a,this.data,this.level,this.scheme,`battery`):u(a,this.level,this.scheme,`battery`)}
      </svg>
      ${o?e`<div class="icon-wrapper">
              <slot name="icon">
                <obi-energy-battery usecsscolor></obi-energy-battery>
              </slot>
            </div>`:r}
    `}static{this.styles=a(f)}};o([n({type:String,reflect:!0})],C.prototype,`direction`,void 0),o([n({type:String,reflect:!0})],C.prototype,`variant`,void 0),o([n({type:String,reflect:!0})],C.prototype,`value`,void 0),o([n({type:Number})],C.prototype,`level`,void 0),o([n({type:Array})],C.prototype,`data`,void 0),o([n({type:Boolean})],C.prototype,`hasIcon`,void 0),C=o([i(`obc-indicator-battery`)],C);export{m as IndicatorBatteryValue,p as IndicatorBatteryVariant,C as ObcIndicatorBattery};