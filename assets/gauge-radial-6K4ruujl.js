import{$r as e,Bn as t,Tr as n,Xr as r,Yr as i,Zr as a,bt as o,ii as s,jt as c,ni as l,qr as u,ri as d,ti as f,zn as p}from"./index-ChT0uVmO.js";import{i as m,t as h}from"./readout-DveVU13M.js";import{n as g}from"./instrument-readout-Cpc1q9xP.js";import"./instrument-radial-CAAJ-nz-.js";var _=f`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
  height: 100%;
}

/* With a pinned face the host shrink-wraps the fixed-size dial, so rows of
   pinned instruments can sit side by side in flex layouts. */
:host([face-diameter]) {
  width: fit-content;
  height: fit-content;
}

.gauge-radial-root {
  /* Readout vertical placement per layout (% of the cropped box), tuned to the
     watch geometry — re-check if the ring radii or the 448 box change. Which
     layout uses which is in renderReadouts(). */
  --readout-meta-top: 72%;
  --readout-meta-top-needle: 63%;
  --readout-meta-top-180: 60%;

  position: relative;

  /* The host always fills its container, so the gauge can be positioned within
     the leftover space via the alignment classes below. */
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  /* --gauge-radial-aspect is set from TS only when the frame lowered a crop
     for the label drop (frame.clipsAdjusted); otherwise the static sector
     aspect below applies. */
  aspect-ratio: var(--gauge-radial-aspect, 1);

  /* Defaults (centered both ways); overridden by the halign-* / valign-*
     classes. Horizontal alignment uses auto margins (which reference the host
     width); vertical alignment uses a relative \`top\` offset (which references
     the definite host height) plus a self-sized \`translateY\`. */
  margin-left: auto;
  margin-right: auto;
  top: 50%;
  transform: translateY(-50%);

  /* 448 / 251 = the 180° crop's aspect (448 wide × 448·(1 − 44%) tall); keep in
     sync with \`sectorClips\` bottom=44 in gauge-radial.ts. */
}

.gauge-radial-root.sector-180 {
    aspect-ratio: var(--gauge-radial-aspect, 448 / 251);
  }

.gauge-radial-root.halign-left {
    margin-left: 0;
    margin-right: auto;
  }

.gauge-radial-root.halign-center {
    margin-left: auto;
    margin-right: auto;
  }

.gauge-radial-root.halign-right {
    margin-left: auto;
    margin-right: 0;
  }

.gauge-radial-root.valign-top {
    top: 0;
    transform: translateY(0);
  }

.gauge-radial-root.valign-center {
    top: 50%;
    transform: translateY(-50%);
  }

.gauge-radial-root.valign-bottom {
    top: 100%;
    transform: translateY(-100%);
  }

/* faceDiameter pins the dial to a fixed intrinsic size: the inner
     instrument sets its own px box and the root shrink-wraps it. The host
     shrink-wraps too, so there is no slack to align within — neutralize the
     alignment offsets (declared after the valign rules to win the cascade;
     \`top: 50%\` would resolve to 0 in the auto-height host anyway while the
     translateY still applied, shifting the dial up by half its height). */

.gauge-radial-root.face-pinned {
    width: fit-content;
    height: fit-content;
    max-width: none;
    max-height: none;
    aspect-ratio: auto;
    top: 0;
    transform: none;
  }

.gauge-radial-root.face-pinned.sector-180 {
      aspect-ratio: auto;
    }

.gauge-radial-root .gauge-readout-value {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
  }

.gauge-radial-root .gauge-readout-meta {
    position: absolute;
    left: 50%;
    top: var(--readout-meta-top);
    transform: translateX(-50%);
    z-index: 1;
  }

.gauge-radial-root.type-needle .gauge-readout-meta {
    top: var(--readout-meta-top-needle);
  }

.gauge-radial-root.sector-180 .gauge-readout-meta {
    top: var(--readout-meta-top-180);
  }

/* Nudge the corner readout inward (up + toward center) so it sits inside the
     open quadrant rather than hugging the box corner. Symmetric for both
     orientations — only the horizontal edge differs. */

.gauge-radial-root.sector-90-left .gauge-readout-meta,.gauge-radial-root.sector-90-right .gauge-readout-meta {
    --readout-90-inset: 6%;
    bottom: var(--readout-90-inset);
    top: auto;
    transform: none;
  }

.gauge-radial-root.sector-90-left .gauge-readout-meta {
    left: auto;
    right: var(--readout-90-inset);
  }

.gauge-radial-root.sector-90-right .gauge-readout-meta {
    left: var(--readout-90-inset);
    right: auto;
  }

/* 90-right readout sits in the bottom-left corner, so left-align the value
     under the label (enhanced readouts right-align the value by default). */

.gauge-radial-root.sector-90-right .gauge-readout-meta::part(value-wrapper) {
    justify-self: start;
  }
`,v=function(e){return e.filled=`filled`,e.bar=`bar`,e.needle=`needle`,e}({}),y=function(e){return e.deg270=`270`,e.deg180=`180`,e.deg90Left=`90-left`,e.deg90Right=`90-right`,e}({}),b=function(e){return e.left=`left`,e.center=`center`,e.right=`right`,e}({}),x=function(e){return e.top=`top`,e.center=`center`,e.bottom=`bottom`,e}({}),S=98.56,C=58.24,w=-73.472,T=class extends c(r){constructor(...e){super(...e),this.value=0,this.maxValue=100,this.minValue=0,this.showLabels=!1,this.primaryTickmarkInterval=50,this.secondaryTickmarkInterval=10,this.tertiaryTickmarkInterval=void 0,this.state=p.active,this.priority=t.regular,this.type=`filled`,this.tickmarksInside=!1,this.tickmarkStyle=o.regular,this.advices=[],this.sector=`270`,this.horizontalAlignment=`center`,this.verticalAlignment=`center`,this.hasReadout=!1,this.label=``,this.unit=``,this.fractionDigits=0,this._onFrameChanged=e=>{let t=e.detail,n=this._rootEl;if(!n||!(t.height>0))return;let r=e=>`${((e-t.y)/t.height*100).toFixed(4)}%`;n.style.setProperty(`--readout-meta-top`,r(S)),n.style.setProperty(`--readout-meta-top-needle`,r(C)),n.style.setProperty(`--readout-meta-top-180`,r(w)),t.clipsAdjusted?n.style.setProperty(`--gauge-radial-aspect`,`${t.width} / ${t.height}`):n.style.removeProperty(`--gauge-radial-aspect`)},this.getAngle=e=>{let{sweep:t,start:n}=this.sectorAngles,r=this.maxValue-this.minValue;return!Number.isFinite(r)||r<=0?n:(e-this.minValue)/r*t+n}}get sectorAngles(){switch(this.sector){case`180`:return{sweep:180,start:-90};case`90-left`:return{sweep:90,start:-90};case`90-right`:return{sweep:90,start:0};default:return{sweep:270,start:-135}}}get sectorClips(){switch(this.sector){case`180`:return{top:0,bottom:44,left:0,right:0};case`90-left`:return{top:0,bottom:45,left:0,right:45};case`90-right`:return{top:0,bottom:45,left:45,right:0};default:return{top:0,bottom:0,left:0,right:0}}}get isSector90(){return this.sector===`90-left`||this.sector===`90-right`}renderReadout({className:e,stacking:t,alignment:n=h.vertical,withMeta:r=!0,withValue:i=!0}){return g({className:e,stacking:t,alignment:n,hasValue:i,value:i?this.value:void 0,priority:i?this.priority:void 0,fractionDigits:this.fractionDigits,label:r?this.label:``,unit:r?this.unit:``})}renderReadouts(){if(!this.hasReadout)return a;let t=this.type===`needle`,n=this.isSector90,r=this.sector===`180`;return t&&(r||n)?a:n?this.renderReadout({className:`gauge-readout-meta`}):t||r?this.renderReadout({className:`gauge-readout-meta`,stacking:m.stacked,alignment:h.center}):e`
      ${this.renderReadout({className:`gauge-readout-value`,withMeta:!1})}
      ${this.label||this.unit?this.renderReadout({className:`gauge-readout-meta`,stacking:m.stacked,alignment:h.center,withValue:!1}):a}
    `}render(){let t=this.sectorClips;return e`
      <div
        class=${n({"gauge-radial-root":!0,"face-pinned":this.faceDiameter!==void 0,"type-needle":this.type===`needle`,"sector-180":this.sector===`180`,"sector-90-left":this.sector===`90-left`,"sector-90-right":this.sector===`90-right`,[`halign-${this.horizontalAlignment}`]:!0,[`valign-${this.verticalAlignment}`]:!0})}
      >
        <obc-instrument-radial
          .value=${this.value}
          .state=${this.state}
          .priority=${this.priority}
          .setpoint=${this.setpoint}
          .newSetpoint=${this.newSetpoint}
          .setpointAtZeroDeadband=${this.setpointAtZeroDeadband}
          .setpointOverride=${this.setpointOverride}
          .touching=${this.touching}
          .autoAtSetpoint=${this.autoAtSetpoint}
          .autoAtSetpointDeadband=${this.autoAtSetpointDeadband}
          .animateSetpoint=${this.animateSetpoint}
          .maxValue=${this.maxValue}
          .minValue=${this.minValue}
          .getAngle=${this.getAngle}
          .showLabels=${this.showLabels}
          .primaryTickmarkInterval=${this.primaryTickmarkInterval}
          .secondaryTickmarkInterval=${this.secondaryTickmarkInterval}
          .tertiaryTickmarkInterval=${this.tertiaryTickmarkInterval}
          .type=${this.type}
          .needleType=${this.type}
          .tickmarksInside=${this.tickmarksInside}
          .tickmarkStyle=${this.tickmarkStyle}
          .advices=${this.isSector90?[]:this.advices}
          .clipTop=${t.top}
          .clipBottom=${t.bottom}
          .clipLeft=${t.left}
          .clipRight=${t.right}
          .endLabelsMaxMin=${this.sector===`180`}
          .faceDiameter=${this.faceDiameter}
          @frame-changed=${this._onFrameChanged}
        >
        </obc-instrument-radial>
        ${this.renderReadouts()}
      </div>
    `}static{this.styles=l(_)}};d([i({type:Number})],T.prototype,`value`,void 0),d([i({type:Number})],T.prototype,`maxValue`,void 0),d([i({type:Number})],T.prototype,`minValue`,void 0),d([i({type:Boolean})],T.prototype,`showLabels`,void 0),d([i({type:Number})],T.prototype,`primaryTickmarkInterval`,void 0),d([i({type:Number})],T.prototype,`secondaryTickmarkInterval`,void 0),d([i({type:Number})],T.prototype,`tertiaryTickmarkInterval`,void 0),d([i({type:String})],T.prototype,`state`,void 0),d([i({type:String})],T.prototype,`priority`,void 0),d([i({type:String})],T.prototype,`type`,void 0),d([i({type:Boolean})],T.prototype,`tickmarksInside`,void 0),d([i({type:String})],T.prototype,`tickmarkStyle`,void 0),d([i({type:Array,attribute:!1})],T.prototype,`advices`,void 0),d([i({type:String,reflect:!0})],T.prototype,`sector`,void 0),d([i({type:String})],T.prototype,`horizontalAlignment`,void 0),d([i({type:String})],T.prototype,`verticalAlignment`,void 0),d([i({type:Boolean})],T.prototype,`hasReadout`,void 0),d([i({type:String})],T.prototype,`label`,void 0),d([i({type:String})],T.prototype,`unit`,void 0),d([i({type:Number})],T.prototype,`fractionDigits`,void 0),d([i({type:Number,attribute:`face-diameter`,reflect:!0})],T.prototype,`faceDiameter`,void 0),d([u(`.gauge-radial-root`)],T.prototype,`_rootEl`,void 0),T=d([s(`obc-gauge-radial`)],T);export{b as GaugeRadialHorizontalAlignment,y as GaugeRadialSector,x as GaugeRadialVerticalAlignment,T as ObcGaugeRadial,v as ObcGaugeRadialType};