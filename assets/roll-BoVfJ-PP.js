import{Yr as e,Zr as t,ei as n,gr as r,ii as i,mr as a,ri as o}from"./index-thUkKZhw.js";import{i as s,n as c,r as l,t as u}from"./vessel-DzIJbdLQ.js";import"./watch-DxpSvAYu.js";import{SingleAxisInclinometer as d}from"./single-axis-inclinometer-DjupGHP9.js";var f=184,p=function(e){return e.singleScale=`single-scale`,e.dualScale=`dual-scale`,e}({}),m=class extends d{constructor(...e){super(...e),this.roll=0,this.minAvgRoll=0,this.maxAvgRoll=0,this.vesselImageFore=u.psvFore,this.scaleForeImage=1,this.maxRollAdvice=void 0,this.triggerRollAdvice=!1,this.label=`Roll`,this.unit=`DEG`,this.fractionDigits=0,this.type=`single-scale`}get normalizedScaleForeImage(){return Number.isFinite(this.scaleForeImage)?a(this.scaleForeImage,0,2):1}get centerAngle(){return 180}get value(){return this.roll}get avgMin(){return this.minAvgRoll}get avgMax(){return this.maxAvgRoll}get maxAdvice(){return this.maxRollAdvice}get triggerAdvice(){return this.triggerRollAdvice}get defaultAdviceOuter(){return 45}get isDualScale(){return this.type===`dual-scale`}get scaleVessels(){return[{size:c.large,...s(this.vesselImageFore,this.vesselImageForeSrc),transform:`rotate(${this.roll}deg) scale(${this.normalizedScaleForeImage})`}]}renderIndicator(e){return n`
      <line
        x1="0"
        y1="0"
        y2="${f-10}"
        x2="0"
        stroke="${this.indicatorColor}"
        transform="${e}"
      />
    `}renderVesselOverlay(e){return n`
      <g
        style="transform: rotate(${this.roll}deg) scale(${e*this.normalizedScaleForeImage}) translate(-80px, -80px);"
      >
        ${this.zoomToFitArc?l(s(this.vesselImageFore,this.vesselImageForeSrc),this.palette.current):t}
      </g>
    `}renderComplement(e){let t=f*Math.sin(r(e)),i=f*Math.cos(r(e));return n`
      <path
        d="M ${-t} ${i} A ${f} ${f} 0 1 1 ${t} ${i}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
      />
    `}};o([e({type:Number})],m.prototype,`roll`,void 0),o([e({type:Number})],m.prototype,`minAvgRoll`,void 0),o([e({type:Number})],m.prototype,`maxAvgRoll`,void 0),o([e({type:String})],m.prototype,`vesselImageFore`,void 0),o([e({type:Object,attribute:!1})],m.prototype,`vesselImageForeSrc`,void 0),o([e({type:Number})],m.prototype,`scaleForeImage`,void 0),o([e({type:Number})],m.prototype,`maxRollAdvice`,void 0),o([e({type:Boolean})],m.prototype,`triggerRollAdvice`,void 0),o([e({type:String})],m.prototype,`label`,void 0),o([e({type:String})],m.prototype,`unit`,void 0),o([e({type:Number})],m.prototype,`fractionDigits`,void 0),o([e({type:String})],m.prototype,`type`,void 0),m=o([i(`obc-roll`)],m);export{m as ObcRoll,p as ObcRollType};