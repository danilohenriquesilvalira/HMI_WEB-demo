import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,bt as o,ei as s,ii as c,mr as l,ni as u,ri as d,ti as f,xt as p,zn as m}from"./index-CmsU_36H.js";import{t as h}from"./setpoint-bundle-EhUHwv7g.js";import{a as g,i as _,n as v,r as y,t as b}from"./radial-frame-LW_6tWKg.js";import{l as x}from"./watch-CP9pGBhk.js";import{n as S,t as C}from"./secondary-lane-Bn7273lX.js";import{PropellerImage as w,propellerImages as T}from"./propeller-H0ysbmn2.js";var E=f`* {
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
`,D=function(e){return e.power=`power`,e.pitchRpm=`pitch-rpm`,e}({}),O=359.999,k=172,A=1.4;function j(e){return Number.isFinite(e)?l(e,-100,100)*1.8:0}var M=class extends n{constructor(...e){super(...e),this.type=`power`,this.power=0,this.atPowerSetpoint=!1,this.powerSetpointAtZeroDeadband=.1,this.powerSetpointOverride=!1,this.autoAtPowerSetpoint=!0,this.autoAtPowerSetpointDeadband=1,this.rpm=0,this.atRpmSetpoint=!1,this.rpmSetpointAtZeroDeadband=.1,this.rpmSetpointOverride=!1,this.autoAtRpmSetpoint=!0,this.autoAtRpmSetpointDeadband=1,this.pitch=0,this.touching=!1,this.animateSetpoint=!1,this.state=m.active,this.priority=t.regular,this.loading=0,this.primaryTickmarkInterval=90,this.secondaryTickmarkInterval=void 0,this.tertiaryTickmarkInterval=void 0,this.showLabels=!1,this.tickmarksInside=!1,this.tickmarkStyle=o.regular,this.hasLabelSpacer=!0,this.propeller=w.fourBlade,this._powerSp=new h({defaultDeadband:1,defaultZeroDeadband:.1,onAnimationEnd:()=>this.requestUpdate()}),this._rpmSp=new h({defaultDeadband:1,defaultZeroDeadband:.1,onAnimationEnd:()=>this.requestUpdate()}),this._hostSizePinned=!1,this._resizeController=new r(this,{})}firstUpdated(e){super.firstUpdated(e),g(this._resizeController,this.renderRoot)}willUpdate(e){super.willUpdate(e),this._powerSp.sync({setpoint:this.powerSetpoint,newSetpoint:this.newPowerSetpoint,atSetpoint:this.atPowerSetpoint,touching:this.touching,autoAtSetpoint:this.autoAtPowerSetpoint,autoAtSetpointDeadband:this.autoAtPowerSetpointDeadband,setpointAtZeroDeadband:this.powerSetpointAtZeroDeadband,setpointOverride:this.powerSetpointOverride,animateSetpoint:this.animateSetpoint}),this._rpmSp.sync({setpoint:this.rpmSetpoint,newSetpoint:this.newRpmSetpoint,atSetpoint:this.atRpmSetpoint,touching:this.touching,autoAtSetpoint:this.autoAtRpmSetpoint,autoAtSetpointDeadband:this.autoAtRpmSetpointDeadband,setpointAtZeroDeadband:this.rpmSetpointAtZeroDeadband,setpointOverride:this.rpmSetpointOverride,animateSetpoint:this.animateSetpoint})}get isPitchRpm(){return this.type===`pitch-rpm`}get primaryValue(){return this.isPitchRpm?this.rpm:this.power}get primarySp(){return this.isPitchRpm?this._rpmSp:this._powerSp}get primarySetpoint(){return this.isPitchRpm?this.rpmSetpoint:this.powerSetpoint}get primaryNewSetpoint(){return this.isPitchRpm?this.newRpmSetpoint:this.newPowerSetpoint}get primaryZeroDeadband(){return this.isPitchRpm?this.rpmSetpointAtZeroDeadband:this.powerSetpointAtZeroDeadband}get primarySetpointOverride(){return this.isPitchRpm?this.rpmSetpointOverride:this.powerSetpointOverride}updated(e){super.updated(e),this._hostSizePinned=b(this,this._frame,this._hostSizePinned)}disconnectedCallback(){super.disconnectedCallback(),this._powerSp.dispose(),this._rpmSp.dispose()}get isActive(){return this.state!==m.loading&&this.state!==m.off}get isEnhanced(){return this.priority===t.enhanced}getTickmarks(){let e=[],t=[],n=e=>{if(this.showLabels)return e<=180?`${e}`:`${e-360}`};e.push({angle:0,type:p.zeroLineThick,text:this.showLabels?`0`:void 0,color:this.isActive&&this.isEnhanced?`var(--instrument-enhanced-tertiary-color)`:void 0}),t.push(0);let r=(r,i,a=!1)=>{if(!(r===void 0||r<=0||!Number.isFinite(r)))for(let o=r;o<360;o+=r)t.includes(o)||(e.push({angle:o,type:i,text:a?n(o):void 0}),t.push(o))};return r(this.primaryTickmarkInterval,p.primary,!0),r(this.secondaryTickmarkInterval,p.secondary),r(this.tertiaryTickmarkInterval,p.tertiary),e}getBarAreas(){let e=[{startAngle:0,endAngle:O,fillColor:`var(--instrument-frame-secondary-color)`}],t=j(this.primaryValue);return this.isActive&&Math.abs(t)>.1&&e.push({startAngle:Math.min(0,t),endAngle:Math.max(0,t),fillColor:this.isEnhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`,innerRadius:this.isPitchRpm?128:void 0}),e}getNeedles(){let e=this.isActive?this.isEnhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`:`var(--instrument-frame-tertiary-color)`,t=this.isActive?this.isEnhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`:`var(--border-silhouette-color)`;return[{angle:j(this.primaryValue),fillColor:e,strokeColor:t,length:this.isPitchRpm?32:void 0}]}get secondaryColor(){return this.isActive?this.isEnhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`:`var(--instrument-frame-tertiary-color)`}renderSecondaryArc(){if(!this.isPitchRpm)return a;let e=s`<circle
      r=${124}
      fill="none"
      stroke="var(--instrument-frame-primary-color)"
      stroke-width=${8}
    ></circle>`,t=this.isActive?j(this.pitch):0;return s`
      ${e}
      ${S({originAngle:0,endAngle:t,color:this.secondaryColor})}
    `}renderLoadingArc(){if(this.state!==m.loading||this.loading<=0)return a;let e=j(Math.abs(this.loading))*2;return s`<path
      d=${C(k,0,Math.min(e,O))}
      fill="none"
      stroke=${this.isEnhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}
      stroke-width="8"
      stroke-linecap="round"
    ></path>`}renderInnerRingLine(){return s`<circle
      r=${112}
      fill="none"
      stroke="var(--instrument-frame-tertiary-color)"
      stroke-width="1"
      vector-effect="non-scaling-stroke"
    ></circle>`}renderPropeller(){return s`<g transform="scale(${A}) translate(-80 -80)">${T[this.propeller]}</g>`}render(){let t=this.getTickmarks(),n=v({basePadding:this.hasLabelSpacer?24:16,labelWidthPx:this.hasLabelSpacer&&!this.tickmarksInside?y(t.map(e=>e.text)):0,containerPx:_(this),faceDiameter:this.faceDiameter});this._frame=n;let r=n.labelsHidden?t.map(e=>({...e,text:void 0})):t,i=this.primarySetpoint===void 0?void 0:j(this.primarySetpoint),a=this.primaryNewSetpoint===void 0?void 0:j(this.primaryNewSetpoint);return e`
      <div class="container">
        <obc-watch
          .touching=${this.touching}
          .arcFrame=${n}
          .watchCircleType=${x.double}
          .tickmarks=${r}
          .state=${this.state}
          .priority=${this.priority}
          .barAreas=${this.getBarAreas()}
          .needles=${this.getNeedles()}
          .angleSetpoint=${i}
          .newAngleSetpoint=${a}
          .atAngleSetpoint=${this.primarySp.computeAtSetpoint(this.primaryValue)}
          .angleSetpointAtZeroDeadband=${this.primaryZeroDeadband*1.8}
          .setpointOverride=${this.primarySetpointOverride}
          .animateSetpoint=${this.animateSetpoint}
          .tickmarksInside=${this.tickmarksInside}
          .tickmarkStyle=${this.tickmarkStyle}
        ></obc-watch>
        <svg viewBox=${n.viewBox} xmlns="http://www.w3.org/2000/svg">
          ${this.renderInnerRingLine()} ${this.renderLoadingArc()}
          ${this.renderSecondaryArc()} ${this.renderPropeller()}
        </svg>
      </div>
    `}static{this.styles=u(E)}};d([i({type:String})],M.prototype,`type`,void 0),d([i({type:Number})],M.prototype,`power`,void 0),d([i({type:Number})],M.prototype,`powerSetpoint`,void 0),d([i({type:Number})],M.prototype,`newPowerSetpoint`,void 0),d([i({type:Boolean})],M.prototype,`atPowerSetpoint`,void 0),d([i({type:Number})],M.prototype,`powerSetpointAtZeroDeadband`,void 0),d([i({type:Boolean})],M.prototype,`powerSetpointOverride`,void 0),d([i({type:Boolean,attribute:!1})],M.prototype,`autoAtPowerSetpoint`,void 0),d([i({type:Number})],M.prototype,`autoAtPowerSetpointDeadband`,void 0),d([i({type:Number})],M.prototype,`rpm`,void 0),d([i({type:Number})],M.prototype,`rpmSetpoint`,void 0),d([i({type:Number})],M.prototype,`newRpmSetpoint`,void 0),d([i({type:Boolean})],M.prototype,`atRpmSetpoint`,void 0),d([i({type:Number})],M.prototype,`rpmSetpointAtZeroDeadband`,void 0),d([i({type:Boolean})],M.prototype,`rpmSetpointOverride`,void 0),d([i({type:Boolean,attribute:!1})],M.prototype,`autoAtRpmSetpoint`,void 0),d([i({type:Number})],M.prototype,`autoAtRpmSetpointDeadband`,void 0),d([i({type:Number})],M.prototype,`pitch`,void 0),d([i({type:Boolean})],M.prototype,`touching`,void 0),d([i({type:Boolean})],M.prototype,`animateSetpoint`,void 0),d([i({type:String})],M.prototype,`state`,void 0),d([i({type:String})],M.prototype,`priority`,void 0),d([i({type:Number})],M.prototype,`loading`,void 0),d([i({type:Number})],M.prototype,`primaryTickmarkInterval`,void 0),d([i({type:Number})],M.prototype,`secondaryTickmarkInterval`,void 0),d([i({type:Number})],M.prototype,`tertiaryTickmarkInterval`,void 0),d([i({type:Boolean})],M.prototype,`showLabels`,void 0),d([i({type:Boolean})],M.prototype,`tickmarksInside`,void 0),d([i({type:String})],M.prototype,`tickmarkStyle`,void 0),d([i({type:Boolean,attribute:!1})],M.prototype,`hasLabelSpacer`,void 0),d([i({type:String})],M.prototype,`propeller`,void 0),d([i({type:Number,attribute:`face-diameter`})],M.prototype,`faceDiameter`,void 0),M=d([c(`obc-top-view-propulsion`)],M);export{M as ObcTopViewPropulsion,D as TopViewPropulsionType};