import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,ei as o,gr as s,ii as c,mr as l,ni as u,ri as d,ti as f,xt as p}from"./index-BEPnIv44.js";import{a as m,i as h,n as g,r as _,t as v}from"./radial-frame-ut3Fiqk-.js";import{l as y}from"./watch-CQ_BHhvJ.js";import{concentricGrid as b}from"./concentric-grid-BPDujA3G.js";var x=f`* {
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

.container > obc-watch,
.container > svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

/* Marker hues. The \`.obc-categorical-color-*\` classes in palettes/manual.css
   are global, so they cannot reach into this shadow root — and one plot needs
   a different hue per marker anyway. Same four shades, bound per hue here. */
.hue-regular,
.legend-swatch:not([class*="hue-"]) {
  --sat-strong: var(--base-gray-500);
  --sat-strong-contrast: var(--base-gray-050);
  --sat-tint: var(--base-gray-100);
  --sat-tint-border: var(--base-gray-300);
}

.hue-enhanced,
.hue-gps {
  --sat-strong: var(--base-blue-500);
  --sat-strong-contrast: var(--base-blue-050);
  --sat-tint: var(--base-blue-100);
  --sat-tint-border: var(--base-blue-300);
}

.hue-glonass {
  --sat-strong: var(--base-orange-500);
  --sat-strong-contrast: var(--base-orange-050);
  --sat-tint: var(--base-orange-100);
  --sat-tint-border: var(--base-orange-300);
}

.hue-beidou {
  --sat-strong: var(--base-teal-500);
  --sat-strong-contrast: var(--base-teal-050);
  --sat-tint: var(--base-teal-100);
  --sat-tint-border: var(--base-teal-300);
}

/* TODO(designer): Galileo is absent from the BETA mock, which colours GPS,
   GLONASS and BeiDou only. Mint is the next unused categorical mode. */
.hue-galileo {
  --sat-strong: var(--base-mint-500);
  --sat-strong-contrast: var(--base-mint-050);
  --sat-tint: var(--base-mint-100);
  --sat-tint-border: var(--base-mint-300);
}

.marker-halo {
  fill: none;
  stroke: var(--border-silhouette-color);
}

.marker-disc {
  fill: var(--sat-tint);
  stroke: var(--sat-tint-border);
}

.marker.tracked .marker-disc {
  fill: var(--sat-strong);
  stroke: var(--sat-strong);
}

.marker-id {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-general-xs-font-weight-semibold);
  font-size: var(--global-typography-general-xs-font-size);
  line-height: var(--global-typography-general-xs-line-height);
  letter-spacing: var(--global-typography-general-xs-letter-spacing);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  /* The number holds its on-screen size as the instrument scales, like a tick
     label — but only while three digits still fit the disc. Past that it
     shrinks with the marker instead of spilling over it. */
  font-size: min(
    calc(var(--global-typography-general-xs-font-size) / var(--scale, 1)),
    13px
  );
  /* Lining, tabular figures keep two- and three-digit numbers centred alike. */
  font-feature-settings:
    "lnum" 1,
    "tnum" 1;
  fill: var(--sat-strong);
  dominant-baseline: central;
  text-anchor: middle;
}

.marker.tracked .marker-id {
  fill: var(--sat-strong-contrast);
}

.legend {
  position: absolute;
  bottom: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  pointer-events: none;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.legend-swatch {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: var(--sat-strong);
}

.legend-label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-general-xs-font-weight-regular);
  font-size: var(--global-typography-general-xs-font-size);
  line-height: var(--global-typography-general-xs-line-height);
  letter-spacing: var(--global-typography-general-xs-letter-spacing);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
}
`,S=function(e){return e.gps=`gps`,e.glonass=`glonass`,e.galileo=`galileo`,e.beidou=`beidou`,e}({}),C=160,w=4,T=[`000`,`045`,`090`,`135`,`180`,`225`,`270`,`315`],E={gps:`GPS`,glonass:`GLONASS`,galileo:`Galileo`,beidou:`BeiDou`},D=class extends n{constructor(...e){super(...e),this.satellites=[],this.priority=t.regular,this.colorByConstellation=!1,this.showLegend=!1,this.showLabels=!0,this._resizeController=new r(this,{}),this._hostSizePinned=!1}firstUpdated(e){super.firstUpdated(e),m(this._resizeController,this.renderRoot)}updated(e){super.updated(e),this._hostSizePinned=v(this,this._frame,this._hostSizePinned)}radiusFor(e){return C*(90-(Number.isFinite(e)?l(e,0,90):0))/90}hueFor(e){return this.colorByConstellation&&e.constellation?`hue-${e.constellation}`:this.priority===t.enhanced?`hue-enhanced`:`hue-regular`}get legendEntries(){let e=new Set(this.satellites.map(e=>e.constellation).filter(e=>e!==void 0));return Object.values(S).filter(t=>e.has(t))}renderSatellites(){return this.satellites.map(e=>{let t=this.radiusFor(e.elevation),n=s(e.azimuth),r=t*Math.sin(n),i=-t*Math.cos(n),a=`marker ${this.hueFor(e)} ${e.tracked?`tracked`:``}`;return o`
        <g class=${a} transform="translate(${r} ${i})">
          <circle
            r=${12.5}
            class="marker-halo"
            vector-effect="non-scaling-stroke"
          />
          <circle
            r=${11.5}
            class="marker-disc"
            vector-effect="non-scaling-stroke"
          />
          <text class="marker-id">${e.id}</text>
        </g>
      `})}renderLegend(){let t=this.legendEntries;return!this.showLegend||!this.colorByConstellation||t.length===0?a:e`
      <div class="legend">
        ${t.map(t=>e`
            <div class="legend-item">
              <span class="legend-swatch hue-${t}"></span>
              <span class="legend-label"
                >${E[t]}</span
              >
            </div>
          `)}
      </div>
    `}render(){let t=g({basePadding:24,labelWidthPx:this.showLabels?_(T):0,containerPx:h(this),faceDiameter:this.faceDiameter});this._frame=t;let n=this.showLabels&&!t.labelsHidden,r=T.map((e,t)=>({angle:t*45,type:p.main,text:n?e:void 0}));return e`
      <div class="container">
        <obc-watch
          .arcFrame=${t}
          .watchCircleType=${y.single}
          .tickmarks=${r}
          .priority=${this.priority}
        ></obc-watch>
        <svg viewBox=${t.viewBox} style="--scale: ${t.scale}">
          ${b({radius:C,divisions:w,spokes:T.length,hasOuterRing:!1})}
          ${this.renderSatellites()}
        </svg>
        ${this.renderLegend()}
      </div>
    `}static{this.styles=u(x)}};d([i({type:Array,attribute:!1})],D.prototype,`satellites`,void 0),d([i({type:String})],D.prototype,`priority`,void 0),d([i({type:Boolean})],D.prototype,`colorByConstellation`,void 0),d([i({type:Boolean})],D.prototype,`showLegend`,void 0),d([i({type:Boolean,attribute:!1})],D.prototype,`showLabels`,void 0),d([i({type:Number,attribute:`face-diameter`})],D.prototype,`faceDiameter`,void 0),D=d([c(`obc-gnss-skyplot`)],D);export{D as ObcGnssSkyplot,S as SatelliteConstellation};