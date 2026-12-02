import{$r as e,Xr as t,Yr as n,Zr as r,ei as i,ii as a,ni as o,ri as s,ti as c}from"./index-thUkKZhw.js";import{BAR_OUTLINE_RADIUS as l,BAR_SILHOUETTE_RADIUS as u,BUTTON_SILHOUETTE_RADIUS as d,DISC_RADIUS as f,DOUBLE_BAR_OUTLINE_RADIUS as p,FILLED_DISC_RADIUS as m,arcPath as h,progressSweep as g}from"./indicator-generator-geometry-DrEAGhiI.js";var _=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  position: relative;
  width: 48px;
  height: 48px;
}

:host([variant="double-bar"]) {
  width: 56px;
  height: 56px;
}

svg {
  display: block;
  width: 100%;
  height: 100%;
}

.silhouette {
  fill: var(--instrument-frame-primary-color);
  stroke: var(--border-silhouette-color);
}

.silhouette-ring {
  fill: none;
  stroke: var(--border-silhouette-color);
}

.disc {
  fill: var(--instrument-frame-primary-color);
  stroke: var(--instrument-frame-tertiary-color);
}

:host([value="off"]) .disc {
  fill: var(--automation-button-off-background-color);
  stroke: var(--automation-button-off-border-color);
}

:host([value="filled"]) .disc {
  stroke: var(--element-neutral-color);
}

:host([value="filled"][variant="double-bar"]) .disc {
  fill: var(--element-neutral-color);
  stroke: var(--element-neutral-color);
}

:host([value="enhanced"]) .disc {
  fill: var(--element-neutral-enhanced-color);
  stroke: var(--base-blue-600);
}

:host([value="categorical"]) .disc {
  fill: var(--base-teal-400);
  stroke: var(--base-teal-500);
}

.outline {
  fill: none;
  stroke: var(--border-silhouette-color);
}

.ring-track {
  fill: none;
  stroke: var(--border-divider-color);
}

.ring-progress {
  fill: none;
  stroke: var(--element-neutral-color);
}

:host([value="enhanced"]) .ring-progress {
  stroke: var(--element-neutral-enhanced-color);
}

:host([value="categorical"]) .ring-progress {
  stroke: var(--base-teal-400);
}

.icon-wrapper {
  position: absolute;
  inset: 12px;
  color: var(--element-neutral-color);
  pointer-events: none;
}

:host([variant="double-bar"]) .icon-wrapper {
  inset: 16px;
}

:host([value="off"]) .icon-wrapper {
  color: var(--instrument-frame-tertiary-color);
}

:host([value="filled"]) .icon-wrapper,
:host([value="enhanced"]) .icon-wrapper,
:host([value="categorical"]) .icon-wrapper {
  color: var(--instrument-frame-primary-color);
}

.icon-wrapper ::slotted(*),
.default-icon {
  display: block;
  width: 100%;
  height: 100%;
}

.default-icon path {
  fill: currentColor;
}
`,v=function(e){return e.button=`button`,e.bar=`bar`,e.doubleBar=`double-bar`,e}({}),y=function(e){return e.off=`off`,e.regular=`regular`,e.filled=`filled`,e.enhanced=`enhanced`,e.categorical=`categorical`,e}({}),b=`M6.1686 5.216H10.6326V11.088C10.0353 11.2907 9.41127 11.4507 8.7606 11.568C8.1206 11.6853 7.38993 11.744 6.5686 11.744C5.43793 11.744 4.4726 11.52 3.6726 11.072C2.88327 10.6133 2.2806 9.94667 1.8646 9.072C1.4486 8.19733 1.2406 7.12533 1.2406 5.856C1.2406 4.66133 1.46993 3.62667 1.9286 2.752C2.39793 1.87733 3.07527 1.2 3.9606 0.72C4.84593 0.24 5.9286 0 7.2086 0C7.8166 0 8.41393 0.0640001 9.0006 0.192C9.58727 0.32 10.1206 0.490667 10.6006 0.704L9.8326 2.56C9.46993 2.37867 9.05927 2.22933 8.6006 2.112C8.1526 1.99467 7.68327 1.936 7.1926 1.936C6.4566 1.936 5.82193 2.10133 5.2886 2.432C4.76593 2.752 4.35527 3.21067 4.0566 3.808C3.7686 4.39467 3.6246 5.09333 3.6246 5.904C3.6246 6.66133 3.73127 7.33867 3.9446 7.936C4.15793 8.52267 4.49393 8.98133 4.9526 9.312C5.41127 9.64267 6.01393 9.808 6.7606 9.808C7.00593 9.808 7.21927 9.80267 7.4006 9.792C7.5926 9.77067 7.76327 9.74933 7.9126 9.728C8.0726 9.696 8.22727 9.66933 8.3766 9.648V7.152H6.1686V5.216Z`,x=`M4.20117 14.0059C5.30264 14.0679 6.22793 14.5801 7.02344 15.2207C7.64824 15.7239 8.18172 15.9676 8.7041 15.9971C9.21748 16.026 9.88939 15.8574 10.8096 15.1904L11.6191 14.6035L12.793 16.2227L11.9834 16.8096C10.8203 17.6526 9.7024 18.0567 8.5918 17.9941C7.49033 17.9321 6.56504 17.4199 5.76953 16.7793C5.14473 16.2761 4.61125 16.0324 4.08887 16.0029C3.57549 15.974 2.90358 16.1426 1.9834 16.8096L1.17383 17.3965L0 15.7773L0.80957 15.1904C1.97263 14.3473 3.09057 13.9433 4.20117 14.0059Z`,S=class extends t{constructor(...e){super(...e),this.variant=`button`,this.value=`off`,this.level=0,this.secondaryLevel=0}get center(){return this.variant===`double-bar`?28:24}get discRadius(){return this.value===`filled`?m:this.variant===`button`||this.value===`off`||this.value===`regular`?f:m}get showOutline(){return this.variant===`bar`?[`filled`,`enhanced`,`categorical`].includes(this.value):this.variant===`double-bar`&&this.value!==`off`}renderRing(e,t,n){let a=this.center,o=g(n);return i`
      <circle class="ring-track" cx=${a} cy=${a} r=${e} stroke-width=${t} />
      ${o>=360?i`<circle class="ring-progress" cx=${a} cy=${a} r=${e} stroke-width=${t} />`:o>0?i`<path class="ring-progress" d=${h(a,a,e,0,o)} stroke-width=${t} />`:r}
    `}render(){let t=this.center,n=this.variant===`double-bar`,a=this.variant===`bar`,o=this.value!==`off`,s=n?56:48;return e`
      <svg viewBox="0 0 ${s} ${s}" aria-hidden="true">
        ${this.variant===`button`?i`<circle class="silhouette" cx=${t} cy=${t} r=${d} />`:r}
        ${a?i`<circle class="silhouette-ring" cx=${t} cy=${t} r=${u} stroke-width=${3} />`:r}
        <circle class="disc" cx=${t} cy=${t} r=${this.discRadius} />
        ${this.showOutline?i`<circle
              class="outline"
              cx=${t}
              cy=${t}
              r=${n?p:l}
              stroke-width=${3}
            />`:r}
        ${a&&o?this.renderRing(18,4,this.level):r}
        ${n&&o?i`
              ${this.renderRing(22,4,this.level)}
              ${this.renderRing(18,2,this.secondaryLevel)}
            `:r}
      </svg>
      <div class="icon-wrapper">
        <slot name="icon">
          <svg class="default-icon" viewBox="0 0 24 24">
            <g transform="translate(5.604 3)">
              <path d=${b} />
              <path d=${x} />
            </g>
          </svg>
        </slot>
      </div>
    `}static{this.styles=o(_)}};s([n({type:String,reflect:!0})],S.prototype,`variant`,void 0),s([n({type:String,reflect:!0})],S.prototype,`value`,void 0),s([n({type:Number})],S.prototype,`level`,void 0),s([n({type:Number})],S.prototype,`secondaryLevel`,void 0),S=s([a(`obc-indicator-generator`)],S);export{y as IndicatorGeneratorValue,v as IndicatorGeneratorVariant,S as ObcIndicatorGenerator};