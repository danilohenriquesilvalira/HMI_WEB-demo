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

.frame {
  fill: var(--instrument-frame-primary-color);
  stroke: var(--instrument-frame-tertiary-color);
}

.icon-wrapper {
  position: absolute;
  inset: 12px;
  color: var(--element-neutral-color);
}

:host([value="enhanced"]) .icon-wrapper {
  color: var(--element-neutral-enhanced-color);
}

:host([value="medium"]) .icon-wrapper {
  color: var(--base-teal-500);
}

.icon-wrapper ::slotted(*),
.icon-wrapper obi-tank {
  display: block;
  width: 100%;
  height: 100%;
}
`,p=function(e){return e.bar=`bar`,e.trend=`trend`,e}({}),m=function(e){return e.regular=`regular`,e.enhanced=`enhanced`,e.medium=`medium`,e}({}),h={x:8,y:11,width:32,height:26},g={x:11,y:8,width:26,height:32},_={x:8,y:10,width:32,height:28},v={x:10,y:8,width:28,height:32},y=`M20.5 32.5L4.21259 32.5C3.70663 32.5 3.45364 32.5 3.09178 32.3531C2.84817 32.2542 2.44102 31.9492 2.27758 31.7433C2.0348 31.4373 1.98325 31.2615 1.88017 30.9098C1.29286 28.906 0.5 24.6852 0.5 16.5C0.5 8.31487 1.29286 4.09402 1.88016 2.09025C1.98325 1.73854 2.0348 1.56268 2.27758 1.25676C2.44102 1.0508 2.84817 0.745859 3.09178 0.646944C3.45364 0.500011 3.70662 0.500011 4.21259 0.500011L20.5 0.50001L36.7874 0.500011C37.2934 0.500011 37.5464 0.500011 37.9082 0.646943C38.1518 0.745859 38.559 1.0508 38.7224 1.25675C38.9652 1.56268 39.0167 1.73854 39.1198 2.09025C39.7071 4.09402 40.5 8.31487 40.5 16.5C40.5 24.6851 39.7071 28.906 39.1198 30.9098C39.0167 31.2615 38.9652 31.4373 38.7224 31.7433C38.559 31.9492 38.1518 32.2542 37.9082 32.3531C37.5464 32.5 37.2934 32.5 36.7874 32.5H20.5Z`,b=class extends t{constructor(...e){super(...e),this.direction=c.vertical,this.variant=`bar`,this.value=`regular`,this.level=0,this.data=[],this.hasIcon=!1}get scheme(){switch(this.value){case`enhanced`:return l.enhanced;case`medium`:return l.categorical;default:return l.regular}}render(){let t=this.direction===c.horizontal,n=this.variant===`trend`,i=t?n?_:h:n?v:g,a=t?`translate(3.5 7.5)`:`rotate(90 24 24) translate(3.5 7.5)`,o=this.hasIcon&&this.variant===`bar`;return e`
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <g transform=${a}>
          <path class="frame" d=${y} />
        </g>
        ${this.variant===`trend`?d(i,this.data,this.level,this.scheme,`tank`):u(i,this.level,this.scheme,`tank`)}
      </svg>
      ${o?e`<div class="icon-wrapper">
              <slot name="icon"><obi-tank usecsscolor></obi-tank></slot>
            </div>`:r}
    `}static{this.styles=a(f)}};o([n({type:String,reflect:!0})],b.prototype,`direction`,void 0),o([n({type:String,reflect:!0})],b.prototype,`variant`,void 0),o([n({type:String,reflect:!0})],b.prototype,`value`,void 0),o([n({type:Number})],b.prototype,`level`,void 0),o([n({type:Array})],b.prototype,`data`,void 0),o([n({type:Boolean})],b.prototype,`hasIcon`,void 0),b=o([i(`obc-indicator-tank-atmospheric`)],b);export{m as IndicatorTankAtmosphericValue,p as IndicatorTankAtmosphericVariant,b as ObcIndicatorTankAtmospheric};