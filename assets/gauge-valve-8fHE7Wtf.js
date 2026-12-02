import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Z as a,Zr as o,Zt as s,hr as c,ii as l,jt as u,ni as d,ri as f,ti as p,xt as m,zn as h}from"./index-CmsU_36H.js";import{n as g}from"./events-DKWDfb0M.js";import{a as _,i as v,n as y,r as b}from"./radial-frame-LW_6tWKg.js";import{l as x}from"./watch-CP9pGBhk.js";import{r as S}from"./readout-CzMhygLb.js";import{n as C}from"./instrument-readout-DiT8dzPR.js";import{GaugeValveScalePosition as w,SCALE_ROTATION_DEG as T,TRACK_HALF_SPANS as E,inletPercent as D,scaleAngle as O,valveAreas as k,valvePorts as A}from"./gauge-valve-geometry-B3ef2hIU.js";var j=p`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
  height: 100%;
}

/* ---------- Priority / style colour model ----------
 * Each priority owns a (strong, tint) colour pair; barStyle picks which of
 * the two paints the bar and whether the cap pills invert to light. The
 * defaults reproduce the regular/tint variant exactly. The vars inherit into
 * the obc-watch bars/needles that draw with them. */
.root {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 100%;
  --gauge-valve-strong-color: var(--instrument-regular-secondary-color);
  --gauge-valve-tint-color: var(--instrument-frame-tertiary-color);
  --gauge-valve-bar-color: var(--gauge-valve-tint-color);
  --gauge-valve-cap-fill-color: var(--gauge-valve-strong-color);
  --gauge-valve-cap-border-color: var(--gauge-valve-tint-color);
}

.root.priority-enhanced {
  --gauge-valve-strong-color: var(--instrument-enhanced-secondary-color);
  --gauge-valve-tint-color: var(--instrument-enhanced-tertiary-color);
}

.root.priority-medium {
  --gauge-valve-strong-color: var(--base-teal-500);
  --gauge-valve-tint-color: var(--base-teal-200);
}

/* Fill style paints the bar in the strong colour; cap pills are not rendered
 * (matching the fill mode of bar-vertical and gauge-radial). */
.root.style-fill {
  --gauge-valve-bar-color: var(--gauge-valve-strong-color);
}

/* ---------- Contain-fit sizing shell ----------
 * Same model as gauge-proportional: the face is the largest square that fits
 * inside both axes of the space left by the (compact) label stack; leftover
 * space centers it. With \`faceDiameter\` the face-box gets an exact inline
 * pixel size instead (\`.face-pinned\`). */
.face-area {
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  position: relative;
}

/* With a pinned face the area shrink-wraps the fixed box instead of flexing,
 * so the compact label stack stays clustered under the face; the root then
 * centers the face+stack group in the leftover host space. */
.root.pinned {
  justify-content: center;
}

.root.pinned .face-area {
  flex: 0 0 auto;
}

.face-box {
  position: relative;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  aspect-ratio: 1;
  margin-left: auto;
  margin-right: auto;
  top: 50%;
  transform: translateY(-50%);
}

.face-box.face-pinned {
  max-width: none;
  max-height: none;
  aspect-ratio: auto;
  top: 0;
  transform: none;
}

.face-box > .layer {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

/* The icon box is a fixed fraction of the frame (96 SVG units), so it scales
 * with the face like the rest of the watch-face graphics; the host sets
 * --icon-size per frame. */
.icon {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: var(--icon-size, 18.75%);
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Off state keeps the actuator icon dark-on-gray (near-black glyph with a
 * light halo, per the Figma Off master) instead of the default inverted grays
 * that closed/off \`obi-*\` icon variants ship with. */
.root.priority-off .icon {
  --automation-symbol-off-background-color: var(--element-active-color);
  --automation-symbol-off-border-color: var(--instrument-frame-tertiary-color);
}

.icon ::slotted(*) {
  width: 100%;
  height: 100%;
}

/* ---------- Readout side anchoring ----------
 * --readout-edge is the near-edge % offset of the readout box from the
 * scale-side frame edge (set by the host); the frame is symmetric, so the
 * same offset anchors all four scale positions. */
.gauge-valve-readout {
  position: absolute;
}

.scale-top .gauge-valve-readout {
  left: 50%;
  top: var(--readout-edge, 21.88%);
  transform: translateX(-50%);
}

.scale-bottom .gauge-valve-readout {
  left: 50%;
  bottom: var(--readout-edge, 21.88%);
  transform: translateX(-50%);
}

.scale-right .gauge-valve-readout {
  top: 50%;
  right: var(--readout-edge, 21.88%);
  transform: translateY(-50%);
}

.scale-left .gauge-valve-readout {
  top: 50%;
  left: var(--readout-edge, 21.88%);
  transform: translateY(-50%);
}

.label-stack {
  margin-top: 4px;
}
`,M=5,N=25,P=96,F={twoWay:144,threeWay:136},I={large:80,compact:9},L=[0,50,100],R=function(e){return e.twoWay=`two-way`,e.threeWay=`three-way`,e}({}),z=function(e){return e.regular=`regular`,e.enhanced=`enhanced`,e.medium=`medium`,e.off=`off`,e}({}),B=function(e){return e.fill=`fill`,e.tint=`tint`,e}({}),V=class extends u(n){constructor(...e){super(...e),this.type=`two-way`,this.priority=`regular`,this.barStyle=`tint`,this.scalePosition=w.top,this.value=0,this.bottomValue=0,this.large=!1,this.label=``,this.unit=``,this.tag=``,this.hasLabelStack=!0,this._resizeController=new r(this,{})}firstUpdated(e){super.firstUpdated(e),_(this._resizeController,this.renderRoot)}get isThreeWay(){return this.type===`three-way`}get isOff(){return this.priority===`off`}get rotation(){return T[this.scalePosition]}get sharedPriority(){return this.priority===`enhanced`?t.enhanced:t.regular}fillPercentFor(e){return e===`through`?c(this.value):e===`bottom`?c(this.bottomValue):this.isThreeWay?D(this.value,this.bottomValue):c(this.value)}get halfSpan(){return this.isThreeWay?E.threeWay:E.twoWay}get barAreas(){return this.isOff?[]:A(this.isThreeWay,this.rotation).flatMap(e=>{let t=this.halfSpan*this.fillPercentFor(e.role)/100;return t<=0?[]:[{startAngle:e.centerAngle-t,endAngle:e.centerAngle+t,fillColor:`var(--gauge-valve-bar-color)`}]})}get capNeedles(){return this.isOff||this.barStyle!==`tint`?[]:A(this.isThreeWay,this.rotation).flatMap(e=>{let t=this.halfSpan*this.fillPercentFor(e.role)/100;return t<=0?[]:[e.centerAngle-t,e.centerAngle+t].map(e=>({angle:e,fillColor:`var(--gauge-valve-cap-fill-color)`,strokeColor:`var(--gauge-valve-cap-border-color)`}))})}scaleTickmarks(){if(!this.large)return[];let e=[];for(let t=0;t<=100;t+=M){let n=t%N===0;e.push({angle:O(t,this.rotation),type:n?m.primary:m.secondary,text:L.includes(t)?String(t):void 0})}return e}get labelStackReadouts(){if(this.isOff)return[{type:`state-off`,value:`Off`,hasIcon:!0}];let e=[];return this.setpoint!==void 0&&e.push({type:`setpoint`,value:c(this.setpoint),nDigits:3}),e.push({type:`value`,value:c(this.value),nDigits:3,unit:`%`,direction:`right`,icon:`arrow`}),this.isThreeWay&&e.push({type:`value`,value:c(this.bottomValue),nDigits:3,unit:`%`,direction:`down`,icon:`arrow`}),e}renderLabelStack(){return e`<obc-automation-button-readout-stack
      class="label-stack"
      .readouts=${this.labelStackReadouts}
      .tag=${this.tag||null}
      .idTagOrientation=${s.bottom}
    ></obc-automation-button-readout-stack>`}renderReadout(){return this.isOff?e`
        <obc-readout
          class="gauge-valve-readout"
          @source-change=${g}
          @source-flyout-click=${g}
          .size=${S.large}
          .hasSetpoint=${!1}
          .hasAdvice=${!1}
          .off=${!0}
          .offText=${`Off`}
          .label=${this.label}
          .unit=${this.unit}
        ></obc-readout>
      `:C({className:`gauge-valve-readout`,value:c(this.value),label:this.label,unit:this.unit,fractionDigits:0,priority:this.sharedPriority})}render(){let t=y({basePadding:this.large?I.large:I.compact,labelWidthPx:this.large?b(L.map(String)):0,clips:{top:0,bottom:0,left:0,right:0},containerPx:v(this),faceDiameter:this.faceDiameter}),n=368*t.scale>=a.MIN_HEIGHT_WITH_LABELS,r=t.labelsHidden?this.scaleTickmarks().map(e=>({...e,text:void 0})):this.scaleTickmarks(),i=this.large&&this.setpoint!==void 0?O(this.setpoint,this.rotation):void 0,s=this.large&&this.newSetpoint!==void 0?O(this.newSetpoint,this.rotation):void 0,l=((-(this.isThreeWay?F.threeWay:F.twoWay)-t.y)/t.height*100).toFixed(4),u=`--scale: ${t.scale}; --icon-size: ${(P/t.width*100).toFixed(4)}%; --readout-edge: ${l}%;`,d=t.hostWidthPx===void 0?o:`width: ${t.hostWidthPx}px; height: ${t.hostHeightPx}px;`;return e`
      <div
        class="root ${this.large?`large`:`small`} ${this.isThreeWay?`three-way`:`two-way`} priority-${this.priority} style-${this.barStyle} scale-${this.scalePosition} ${this.faceDiameter===void 0?``:`pinned`}"
        style=${u}
      >
        <div class="face-area">
          <div
            class="face-box ${this.faceDiameter===void 0?``:`face-pinned`}"
            style=${d}
          >
            ${this.isOff?e`<svg class="layer" viewBox=${t.viewBox}>
                    <circle
                      r=${184}
                      fill="var(--instrument-frame-secondary-color)"
                    />
                  </svg>`:o}
            <obc-watch
              class="layer"
              .state=${this.isOff?h.off:h.active}
              .priority=${this.sharedPriority}
              .watchCircleType=${x.double}
              .hasBackgroundCircle=${!this.isOff}
              .areas=${this.isOff?[]:k(this.isThreeWay,this.rotation)}
              .roundBandCuts=${!0}
              .barAreas=${this.barAreas}
              .needles=${this.capNeedles}
              .tickmarks=${r}
              .angleSetpoint=${i}
              .newAngleSetpoint=${s}
              .atAngleSetpoint=${this.computeAtSetpoint(c(this.value))}
              .angleSetpointAtZeroDeadband=${this.setpointAtZeroDeadband}
              .setpointOverride=${this.setpointOverride}
              .touching=${this.touching}
              .animateSetpoint=${this.animateSetpoint}
              .arcFrame=${t}
            ></obc-watch>
            <div class="icon"><slot name="icon"></slot></div>
            ${this.large&&n?this.renderReadout():o}
          </div>
        </div>
        ${!this.large&&this.hasLabelStack?this.renderLabelStack():o}
      </div>
    `}static{this.styles=d(j)}};f([i({type:String})],V.prototype,`type`,void 0),f([i({type:String})],V.prototype,`priority`,void 0),f([i({type:String})],V.prototype,`barStyle`,void 0),f([i({type:String})],V.prototype,`scalePosition`,void 0),f([i({type:Number})],V.prototype,`value`,void 0),f([i({type:Number})],V.prototype,`bottomValue`,void 0),f([i({type:Boolean})],V.prototype,`large`,void 0),f([i({type:String})],V.prototype,`label`,void 0),f([i({type:String})],V.prototype,`unit`,void 0),f([i({type:String})],V.prototype,`tag`,void 0),f([i({type:Boolean,attribute:!1})],V.prototype,`hasLabelStack`,void 0),f([i({type:Number,attribute:`face-diameter`,reflect:!0})],V.prototype,`faceDiameter`,void 0),V=f([l(`obc-gauge-valve`)],V);export{z as GaugeValvePriority,B as GaugeValveStyle,R as GaugeValveType,V as ObcGaugeValve};