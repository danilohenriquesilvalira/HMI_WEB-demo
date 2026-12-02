import{$r as e,Bn as t,Xr as n,Yr as r,Zr as i,ii as a,mr as o,ni as s,ri as c,ti as l}from"./index-h7jRc6dQ.js";import{i as u,n as d,t as f}from"./vessel-DneUaK5M.js";import{l as p,u as m}from"./watch-C9TrxvM1.js";import{renderCurrentForcePattern as h}from"./force-pattern-BrMyzbAo.js";var g=l`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  width: 100%;
  height: 100%;
}

.wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.wrapper > * {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
`,_=function(e){return e.vessel=`vessel`,e.direction=`direction`,e}({}),v=1.39,y=2,b=m(p.double),x=7;function S(e){return e==null||!Number.isFinite(e)?null:o(Math.round(e),0,4)}var C=class extends n{constructor(...e){super(...e),this.type=`vessel`,this.currentSpeed=null,this.currentFromDirection=null,this.priority=t.regular,this.hasPattern=!0,this.waveLength=1,this.waveHeight=1,this.waveSpeed=0,this.vesselImage=f.genericTop,this.vesselHeadingDeg=0}get isVesselType(){return this.type!==`direction`}get enhanced(){return this.priority===t.enhanced}render(){let t=this.isVesselType,n=t?p.double:p.single,r=t?[{size:d.medium,transform:`rotate(${this.vesselHeadingDeg}deg)`,...u(this.vesselImage,this.vesselImageSrc)}]:[];return e`
      <div class="wrapper">
        ${this.renderForcePattern(n)}
        <obc-watch
          .watchCircleType=${n}
          .priority=${this.priority}
          .vessels=${r}
          .current=${S(this.currentSpeed)}
          .currentFromDirectionDeg=${this.currentFromDirection}
          .currentSymbolRadius=${b}
          .currentIconCentered=${!t}
          .scaleCurrentIcon=${t?1:x}
          .currentColor=${this.enhanced?`var(--instrument-enhanced-secondary-color)`:void 0}
          .showLabels=${!0}
          .insideLabelsFlush=${!0}
          crosshairEnabled
          northArrow
          tickmarksInside
        ></obc-watch>
      </div>
    `}renderForcePattern(t){return!this.hasPattern||this.currentFromDirection==null?i:e`
      <svg width="100%" height="100%" viewBox="-200 -200 400 400">
        ${h({fromDirectionDeg:this.currentFromDirection,radius:m(t),patternScale:this.isVesselType?v:y,color:this.enhanced?`var(--instrument-enhanced-tertiary-color)`:void 0,waveLength:this.waveLength,waveHeight:this.waveHeight,waveSpeed:this.waveSpeed})}
      </svg>
    `}static{this.styles=s(g)}};c([r({type:String})],C.prototype,`type`,void 0),c([r({type:Number})],C.prototype,`currentSpeed`,void 0),c([r({type:Number})],C.prototype,`currentFromDirection`,void 0),c([r({type:String})],C.prototype,`priority`,void 0),c([r({type:Boolean,attribute:!1})],C.prototype,`hasPattern`,void 0),c([r({type:Number})],C.prototype,`waveLength`,void 0),c([r({type:Number})],C.prototype,`waveHeight`,void 0),c([r({type:Number})],C.prototype,`waveSpeed`,void 0),c([r({type:String})],C.prototype,`vesselImage`,void 0),c([r({type:Object,attribute:!1})],C.prototype,`vesselImageSrc`,void 0),c([r({type:Number})],C.prototype,`vesselHeadingDeg`,void 0),C=c([a(`obc-current`)],C);export{_ as CurrentType,C as ObcCurrent,S as clampCurrentSpeed};