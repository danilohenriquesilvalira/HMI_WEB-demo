import{Yr as e,Zr as t,ei as n,gr as r,ii as i,ri as a}from"./index-BM83JqvP.js";import{i as o,n as s,r as c,t as l}from"./vessel-BRLWmltu.js";import"./watch-DEVsfGMK.js";import{SingleAxisInclinometer as u}from"./single-axis-inclinometer-BFBmQB5H.js";var d=184,f=function(e){return e.singleScale=`single-scale`,e.dualScale=`dual-scale`,e}({}),p=class extends u{constructor(...e){super(...e),this.pitch=0,this.minAvgPitch=0,this.maxAvgPitch=0,this.vesselImageSide=l.psvSide,this.maxPitchAdvice=void 0,this.triggerPitchAdvice=!1,this.label=`Pitch`,this.unit=`DEG`,this.fractionDigits=0,this.type=`single-scale`}get centerAngle(){return 90}get value(){return this.pitch}get avgMin(){return this.minAvgPitch}get avgMax(){return this.maxAvgPitch}get maxAdvice(){return this.maxPitchAdvice}get triggerAdvice(){return this.triggerPitchAdvice}get defaultAdviceOuter(){return 30}get isDualScale(){return this.type===`dual-scale`}get scaleVessels(){return[{size:s.large,...o(this.vesselImageSide,this.vesselImageSideSrc),transform:`rotate(${this.pitch}deg)`}]}renderIndicator(e){return n`
      <line
        x1="0"
        y1="0"
        x2="${d-10}"
        y2="0"
        stroke="${this.indicatorColor}"
        transform="${e}"
      />
    `}renderVesselOverlay(e){return n`
      <g
        style="transform: rotate(${this.pitch}deg) scale(${e}) translate(-80px, -80px);"
      >
        ${this.zoomToFitArc?c(o(this.vesselImageSide,this.vesselImageSideSrc),this.palette.current):t}
      </g>
    `}renderComplement(e){let t=d*Math.cos(r(e)),i=d*Math.sin(r(e));return this.type===`dual-scale`?n`
        <path
          d="M ${t} ${-i} A ${d} ${d} 0 0 0 ${-t} ${-i}"
          fill="none"
          stroke="var(--instrument-frame-tertiary-color)"
        />
        <path
          d="M ${t} ${i} A ${d} ${d} 0 0 1 ${-t} ${i}"
          fill="none"
          stroke="var(--instrument-frame-tertiary-color)"
        />
      `:n`
      <path
        d="M ${t} ${i} A ${d} ${d} 0 1 1 ${t} ${-i}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
      />
    `}};a([e({type:Number})],p.prototype,`pitch`,void 0),a([e({type:Number})],p.prototype,`minAvgPitch`,void 0),a([e({type:Number})],p.prototype,`maxAvgPitch`,void 0),a([e({type:String})],p.prototype,`vesselImageSide`,void 0),a([e({type:Object,attribute:!1})],p.prototype,`vesselImageSideSrc`,void 0),a([e({type:Number})],p.prototype,`maxPitchAdvice`,void 0),a([e({type:Boolean})],p.prototype,`triggerPitchAdvice`,void 0),a([e({type:String})],p.prototype,`label`,void 0),a([e({type:String})],p.prototype,`unit`,void 0),a([e({type:Number})],p.prototype,`fractionDigits`,void 0),a([e({type:String})],p.prototype,`type`,void 0),p=a([i(`obc-pitch`)],p);export{p as ObcPitch,f as ObcPitchType};