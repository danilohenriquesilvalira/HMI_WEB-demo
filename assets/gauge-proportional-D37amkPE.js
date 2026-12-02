import{$r as e,Bn as t,Ct as n,Tr as r,Xr as i,Y as a,Yr as o,Zr as s,Zt as ee,_r as c,bt as l,ei as u,gt as d,ii as f,jt as p,mr as m,ni as h,ri as g,ti as _,zn as v}from"./index-CmsU_36H.js";import{a as y,i as b,n as x,r as S,t as C}from"./radial-frame-LW_6tWKg.js";import{t as w}from"./roundedArch-C8jHWhiQ.js";import{l as T}from"./watch-CP9pGBhk.js";import{n as E}from"./secondary-lane-Bn7273lX.js";import{r as D}from"./readout-CzMhygLb.js";import{a as O,r as k,t as A}from"./center-readout-DoWhjQKX.js";var j=_`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
  height: 100%;
}

/* With a pinned face the host is sized to the fixed dial box via inline px
   styles (applyPinnedHostSize), so rows of pinned instruments can sit side by
   side in flex layouts — no host CSS rule needed here. */

.gauge-root {
  position: relative;

  /* The dial is the largest square that fits inside both the available width
     and height of the host (no sector crops here, so the frame is always
     square); leftover host space centers it. */
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  aspect-ratio: 1;
  margin-left: auto;
  margin-right: auto;
  top: 50%;
  transform: translateY(-50%);

  /* The pinned host box is already the exact frame size, so the root fills
     it; fit-content would collapse to 0 here because every descendant is
     absolute/percentage-sized and provides no intrinsic content. */
}

.gauge-root.face-pinned {
    width: 100%;
    height: 100%;
    aspect-ratio: auto;
    top: 0;
    transform: none;
  }

/* Medium priority: re-point the enhanced palette at the category/medium
     color pair, so the band, needle, setpoint and readout all follow. */

.gauge-root.priority-medium {
    --instrument-enhanced-primary-color: var(--base-teal-500);
    --instrument-enhanced-secondary-color: var(--base-teal-500);
    --instrument-enhanced-tertiary-color: var(--base-teal-200);
    --obc-readout-value-enhanced-color: var(--base-teal-500);
  }

.container {
  position: relative;
  width: 100%;
  height: 100%;
}

.container > .layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

/* Device-symbol slot: a 72/512 fraction of the face (the design's icon box),
   so the icon scales with the dial like the rest of the watch-face graphics.
   The percentage width resolves against .container. */
.icon-anchor {
  position: absolute;
  left: 50%;
  top: var(--icon-top, 36%);
  width: var(--icon-size, 14%);
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.icon-anchor slot {
  display: contents;
}

/* Sizes both slotted icons and the device subclasses' slot-fallback icons. */
.icon-anchor ::slotted(*),
.icon-anchor slot > * {
  display: block;
  width: 100%;
  height: 100%;
}

/* Positioning wrapper only — the readout pair itself is the shared
   center-readout \`row\` arrangement (see readout/center-readout.ts). */
.readout-row {
  position: absolute;
  left: 50%;
  top: var(--readout-top, 55%);
  transform: translate(-50%, -50%);
  z-index: 1;
}

/* Secondary-scale max-min labels: same treatment as the watch tick labels
   (constant on-screen size via counter-scaling; --scale is set by the host). */
.secondary-scale-label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  font-size: calc(12px / var(--scale, 1));
  fill: var(--element-neutral-color);
  dominant-baseline: central;
}

.gauge-name {
  position: absolute;
  left: 50%;
  top: var(--name-top, 67%);
  transform: translate(-50%, -50%);
  /* UI/Overline-new: the plugin-generated mixin carries only family/weight;
     size, line-height and letter-spacing are literal in the design (11.5/16/1)
     and added locally, like obc-card's title does. */
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  font-size: 11.5px;
  line-height: 16px;
  letter-spacing: 1px;
  color: var(--element-neutral-color);
  white-space: nowrap;
  z-index: 1;
}

/* ---------- Compact variant ----------
 * Width-driven flex column: square face on top, readout stack below (design
 * gap 8px). The dial is no longer height-fitted, so the square-fit rules of
 * the large layout are reset. */
.gauge-root.compact {
  width: 100%;
  max-height: none;
  aspect-ratio: auto;
  top: 0;
  transform: none;
}

.compact-column {
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  width: 100%;
}

/* Secondary-row stack icon: the stack sizes the holder div; the projected
   icon (host-slotted or subclass fallback) fills that box. */
.secondary-icon-holder slot {
  display: contents;
}

.secondary-icon-holder slot > *,
.secondary-icon-holder ::slotted(*) {
  display: block;
  width: 100%;
  height: 100%;
}

.compact-column .container {
  width: 100%;
  aspect-ratio: 1;
}
`,M=function(e){return e.deg360=`360`,e.deg270=`270`,e.deg270PosNeg=`270-pos-neg`,e}({}),N=function(e){return e.outside=`outside`,e.inside=`inside`,e.maxMin=`max-min`,e}({}),P=function(e){return e.regular=`regular`,e.enhanced=`enhanced`,e.medium=`medium`,e.off=`off`,e}({}),F=9,I=184.5,L=111.5,R=-50,z=72,B=0,V=144,H=26,U=88,W=120,G=78.5,K=92,q=184,J=12,Y=99,X=121.5,Z=240,Q=.05,$=class extends p(i){constructor(...e){super(...e),this.value=0,this.maxValue=100,this.minValue=0,this.state=v.active,this.sector=`270`,this.alignment=`outside`,this.priority=`regular`,this.showLabels=!1,this.primaryTickmarkInterval=50,this.secondaryTickmarkInterval=10,this.tickmarkStyle=l.regular,this.advices=[],this.hasReadout=!1,this.label=``,this.unit=``,this.secondaryLabel=``,this.secondaryUnit=``,this.fractionDigits=0,this.name=``,this.large=!1,this.hasLabelStack=!0,this.tag=``,this._hostSizePinned=!1,this._resizeController=new a(this,{})}firstUpdated(e){super.firstUpdated(e),y(this._resizeController,this.renderRoot)}updated(e){super.updated(e),this._hostSizePinned=C(this,this.large?this._frame:void 0,this._hostSizePinned)}get sectorAngles(){return this.sector===`360`?{sweep:360,start:0}:{sweep:270,start:-135}}get isFullCircle(){return this.sector===`360`}get effectiveAlignment(){return this.large?this.alignment:`max-min`}get compactStackAllowancePx(){return this.hasLabelStack?8+(this.setpoint===void 0?0:16)+this.labelStackReadouts.filter(e=>e.type===`value`).length*24+(this.tag?16:0):0}get compactContainerPx(){let{width:e,height:t}=b(this),n=t-this.compactStackAllowancePx,r=t>0?m(n,0,e):e,i=Math.min(r,Z);return{width:i,height:i}}get isOff(){return this.priority===`off`}get isValueGraphicsHidden(){return this.isOff||this.state===v.off||this.state===v.loading}mapAngle(e){let{sweep:t,start:n}=this.sectorAngles,r=this.maxValue-this.minValue;return!Number.isFinite(r)||r<=0?n:(e-this.minValue)/r*t+n}clamp(e){let t=Math.min(this.minValue,this.maxValue),n=Math.max(this.minValue,this.maxValue);return m(e,t,n)}get clampedValue(){return this.clamp(this.value)}get fillOriginValue(){return this.sector===`270-pos-neg`?this.minValue<0&&this.maxValue>0?0:(this.minValue+this.maxValue)/2:this.minValue}get watchPriority(){return this.priority===`enhanced`||this.priority===`medium`?t.enhanced:t.regular}get bandColor(){return this.watchPriority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}get accentColor(){return this.watchPriority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}arcEndAngle(e){let t=this.mapAngle(this.fillOriginValue),n=this.mapAngle(this.clamp(e));return n-t>=359.95&&(n=t+360-Q),n}get areas(){return this.isFullCircle?[]:[{startAngle:this.mapAngle(this.minValue),endAngle:this.mapAngle(this.maxValue),roundInsideCut:!0,roundOutsideCut:!0}]}get isSplit(){return this.secondaryValue!==void 0}get barAreas(){if(this.isValueGraphicsHidden)return[];let e=this.mapAngle(this.fillOriginValue),t=this.arcEndAngle(this.clampedValue);return this.isSplit?Math.abs(t-e)<.5?[]:[{startAngle:e,endAngle:t,fillColor:this.bandColor,innerRadius:128}]:[{startAngle:e,endAngle:t,fillColor:this.bandColor}]}get tickmarks(){let e=this.effectiveAlignment===`max-min`&&!this.isFullCircle||this.effectiveAlignment===`inside`&&this.isFullCircle;return n({minValue:this.minValue,maxValue:this.maxValue,mapAngle:e=>this.mapAngle(e),primaryInterval:this.primaryTickmarkInterval,secondaryInterval:this.secondaryTickmarkInterval,showLabels:this.showLabels,suppressIntervalLabels:e,suppressMaxEndLabel:this.isFullCircle})}get _advices(){let e=this.clampedValue;return this.advices.map(t=>{let n=this.mapAngle(t.minValue),r=this.mapAngle(t.maxValue),i=t.hinted?d.hinted:d.regular;return e>=t.minValue&&e<=t.maxValue&&(i=d.triggered),{minAngle:n,maxAngle:r,type:t.type,state:i,hideMinTickmark:t.minValue===this.minValue,hideMaxTickmark:t.maxValue===this.maxValue}})}renderZeroLine(){if(!(this.isFullCircle||this.sector===`270-pos-neg`)||this.isValueGraphicsHidden)return s;let e=this.isSplit?127.5:L;return u`
      <rect
        transform="rotate(${this.mapAngle(this.fillOriginValue)})"
        x="${-4.5}" y="${-I}"
        width="${F}"
        height="${I-e}"
        fill=${this.bandColor}
      />
    `}get secondaryLaneArch(){return w({startAngle:this.mapAngle(this.minValue),endAngle:this.mapAngle(this.maxValue),R:120,r:112,roundOutsideCut:!0,roundInsideCut:!0,roundRadius:4})}renderSecondaryOriginNub(){return!this.isSplit||this.isValueGraphicsHidden||!this.isFullCircle&&this.sector!==`270-pos-neg`?s:u`<rect
      transform="rotate(${this.mapAngle(this.fillOriginValue)})"
      x="${-4}"
      y="${-120}"
      width="${8}"
      height="${8}"
      fill=${this.accentColor}
    ></rect>`}get needles(){return this.isValueGraphicsHidden?[]:[{angle:this.mapAngle(this.clampedValue),fillColor:this.accentColor,strokeColor:this.bandColor,...this.isSplit?{length:32}:{}}]}renderSecondaryArc(){if(this.secondaryValue===void 0||this.isValueGraphicsHidden)return s;let e=this.mapAngle(this.fillOriginValue),t=this.arcEndAngle(this.secondaryValue);if(this.isFullCircle)return E({originAngle:e,endAngle:t,color:this.accentColor});let n=this.sector===`270`?e-4:e;return u`
      <clipPath id="split-secondary-lane-clip">
        <path d=${this.secondaryLaneArch}></path>
      </clipPath>
      <g clip-path="url(#split-secondary-lane-clip)">
        ${E({originAngle:n,endAngle:t,color:this.accentColor})}
      </g>
    `}renderCompactMaxMinLabels(){return this.large||!this.showLabels||this.isFullCircle?s:u`
      <text
        class="secondary-scale-label"
        x=${-99}
        y=${X}
        text-anchor="start"
      >${this.minValue}</text>
      <text
        class="secondary-scale-label"
        x=${Y}
        y=${X}
        text-anchor="end"
      >${this.maxValue}</text>
    `}renderSecondaryMaxMinLabels(){return!this.isSplit||!this.showLabels||this.effectiveAlignment!==`max-min`||this.isFullCircle?s:u`
      <text
        class="secondary-scale-label"
        x=${-78.5}
        y=${K}
        text-anchor="start"
      >${this.minValue}</text>
      <text
        class="secondary-scale-label"
        x=${G}
        y=${K}
        text-anchor="end"
      >${this.maxValue}</text>
    `}get icon(){return e`<slot name="icon"></slot>`}get secondaryIconFallback(){return s}get hasSecondaryStackIcon(){return this.secondaryIconFallback!==s||this.querySelector(`[slot="secondary-icon"]`)!==null}get secondaryStackIcon(){return this.hasSecondaryStackIcon?e`<div slot="secondary-icon" class="secondary-icon-holder">
      <slot name="secondary-icon">${this.secondaryIconFallback}</slot>
    </div>`:s}get labelStackReadouts(){let e=[];return this.setpoint!==void 0&&e.push({type:`setpoint`,value:this.clamp(this.setpoint),nDigits:3}),e.push({type:`value`,value:this.clampedValue,nDigits:3,unit:this.unit,direction:`right`,icon:`chevron`}),this.secondaryValue!==void 0&&e.push({type:`value`,value:this.clamp(this.secondaryValue),nDigits:3,unit:this.secondaryUnit,direction:`right`,icon:this.hasSecondaryStackIcon?`slot`:`none`,slotName:`secondary-icon`}),e}renderCenterContent(){let t=this.watchPriority,n=[{value:this.clampedValue,label:this.label,unit:this.unit,fractionDigits:this.fractionDigits,priority:t,size:D.large}];return this.isSplit&&n.push({value:this.secondaryValue===void 0?null:this.clamp(this.secondaryValue),label:this.secondaryLabel,unit:this.secondaryUnit,fractionDigits:this.fractionDigits,priority:t,size:D.large}),e`
      <div class="icon-anchor">${this.icon}</div>
      ${this.large&&this.hasReadout?e`
              <div class="readout-row">
                ${O(n,A.row)}
              </div>
            `:s}
      ${this.large&&this.name?e`<div class="gauge-name">${this.name}</div>`:s}
    `}render(){let t=this.tickmarks,n=this.large?void 0:this.compactContainerPx,i=this.effectiveAlignment===`inside`,a=this.effectiveAlignment===`max-min`,o=this.areas,l=t.some(e=>{if(e.text===void 0)return!1;let t=c(e.angle);return Math.abs(t-90)<1||Math.abs(t-270)<1}),u=x({basePadding:this.large?48:J,labelWidthPx:!this.large||i?0:S(t.map(e=>e.text)),labelDropPx:!this.large||i||!l?0:a?21:13,clips:{top:0,bottom:0,left:0,right:0},containerPx:this.large?b(this):n,faceDiameter:this.faceDiameter,zoomToFitArc:!1,areas:o,innerRadius:112});this._frame=u;let d=u.labelsHidden||!this.large?t.map(e=>({...e,text:void 0})):t,f=this.clampedValue,p=this.setpoint===void 0?void 0:this.mapAngle(this.setpoint),m=this.newSetpoint===void 0?void 0:this.mapAngle(this.newSetpoint),h=this.priority===`off`?v.off:this.state,g=e=>`${((e-u.y)/u.height*100).toFixed(4)}%`,_=this.large&&this.hasReadout?R:B,y=this.large&&this.hasReadout?z:V,C=this.isFullCircle?U:W,w=`${(y/u.width*100).toFixed(4)}%`,E=`--icon-top: ${g(_)}; --icon-size: ${w}; --readout-top: ${g(H)}; --name-top: ${g(C)}; --scale: ${u.scale};`,D=u.hostWidthPx??(n&&n.width>0?u.scale*u.width:void 0),O=!this.large&&D!==void 0?`width: ${D}px; height: ${D}px;`:s,k=e`
      <div class="container" style=${O}>
        ${this.isOff?e`<svg class="layer" viewBox=${u.viewBox}>
                <circle
                  r=${q}
                  fill="var(--instrument-frame-secondary-color)"
                  stroke="var(--instrument-frame-tertiary-color)"
                  stroke-width="1"
                  vector-effect="non-scaling-stroke"
                ></circle>
              </svg>`:s}
        <obc-watch
          class="layer"
          .state=${h}
          .priority=${this.watchPriority}
          .angleSetpoint=${p}
          .newAngleSetpoint=${m}
          .atAngleSetpoint=${this.computeAtSetpoint(f)}
          .angleSetpointAtZeroDeadband=${this.setpointAtZeroDeadband}
          .setpointOverride=${this.setpointOverride||this.isOff}
          .animateSetpoint=${this.animateSetpoint}
          .tickmarks=${d}
          .tickmarksInside=${i}
          .tickmarkStyle=${this.tickmarkStyle}
          .advices=${this._advices}
          .areas=${o}
          .watchCircleType=${T.double}
          .hasBackgroundCircle=${!0}
          .roundBandCuts=${!this.isSplit}
          .splitBand=${this.isSplit&&!this.isValueGraphicsHidden}
          .barAreas=${this.barAreas}
          .needles=${this.needles}
          .endLabelsMaxMin=${this.large&&a}
          .arcFrame=${u}
        ></obc-watch>
        <svg class="layer" viewBox=${u.viewBox}>
          ${this.renderZeroLine()} ${this.renderSecondaryOriginNub()}
          ${this.renderSecondaryArc()} ${this.renderCompactMaxMinLabels()}
          ${u.labelsHidden?s:this.renderSecondaryMaxMinLabels()}
        </svg>
        ${this.renderCenterContent()}
      </div>
    `;return e`
      <div
        class=${r({"gauge-root":!0,compact:!this.large,"face-pinned":this.large&&this.faceDiameter!==void 0,"priority-medium":this.priority===`medium`})}
        style=${E}
      >
        ${this.large?k:e`
                <div class="compact-column">
                  ${k}
                  ${this.hasLabelStack?e`
                          <obc-automation-button-readout-stack
                            class="label-stack"
                            .readouts=${this.labelStackReadouts}
                            .tag=${this.tag||null}
                            .idTagOrientation=${ee.bottom}
                            >${this.secondaryStackIcon}</obc-automation-button-readout-stack
                          >
                        `:s}
                </div>
              `}
      </div>
    `}static{this.styles=[h(j),k]}};g([o({type:Number})],$.prototype,`value`,void 0),g([o({type:Number})],$.prototype,`maxValue`,void 0),g([o({type:Number})],$.prototype,`minValue`,void 0),g([o({type:Number})],$.prototype,`secondaryValue`,void 0),g([o({type:String})],$.prototype,`state`,void 0),g([o({type:String})],$.prototype,`sector`,void 0),g([o({type:String})],$.prototype,`alignment`,void 0),g([o({type:String})],$.prototype,`priority`,void 0),g([o({type:Boolean})],$.prototype,`showLabels`,void 0),g([o({type:Number})],$.prototype,`primaryTickmarkInterval`,void 0),g([o({type:Number})],$.prototype,`secondaryTickmarkInterval`,void 0),g([o({type:String})],$.prototype,`tickmarkStyle`,void 0),g([o({type:Array,attribute:!1})],$.prototype,`advices`,void 0),g([o({type:Boolean})],$.prototype,`hasReadout`,void 0),g([o({type:String})],$.prototype,`label`,void 0),g([o({type:String})],$.prototype,`unit`,void 0),g([o({type:String})],$.prototype,`secondaryLabel`,void 0),g([o({type:String})],$.prototype,`secondaryUnit`,void 0),g([o({type:Number})],$.prototype,`fractionDigits`,void 0),g([o({type:String})],$.prototype,`name`,void 0),g([o({type:Number,attribute:`face-diameter`,reflect:!0})],$.prototype,`faceDiameter`,void 0),g([o({type:Boolean})],$.prototype,`large`,void 0),g([o({type:Boolean,attribute:!1})],$.prototype,`hasLabelStack`,void 0),g([o({type:String})],$.prototype,`tag`,void 0),$=g([f(`obc-gauge-proportional`)],$);export{N as GaugeProportionalAlignment,P as GaugeProportionalPriority,M as GaugeProportionalSector,$ as ObcGaugeProportional};