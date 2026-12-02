import{$r as e,H as t,Xr as n,Y as r,Yr as i,Zr as a,ei as o,ii as s,ni as c,ri as l,xt as u}from"./index-h7jRc6dQ.js";import{i as d,n as f}from"./radial-frame-DR7_HDPS.js";import{t as p}from"./rectangular-C3i2NHl0.js";import{i as m,r as h,t as g}from"./vessel-DneUaK5M.js";import{l as _,u as v}from"./watch-C9TrxvM1.js";import{FLAT_VIEWBOX as y,SpeedDirectionsFrameStyle as b,SpeedDirectionsType as x,barLengthUnits as S,chevronCell as C,chordHalfLength as w,speedSteps as T}from"./speed-directions-geometry-D0EP5jbd.js";import{renderAxisLine as E,renderSpeedBar as D,renderSpeedChevrons as O}from"./speed-directions-art-DbtYH4VV.js";var k=`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
  height: 100%;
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
`,A=[45,135,225,315].map(e=>({angle:e,type:u.main})),j=class extends n{constructor(...e){super(...e),this._resizeController=new r(this,{}),this.type=x.alongAthwartArrows,this.frameStyle=b.standalone,this.speedAlongKnots=void 0,this.speedAthwartBowKnots=void 0,this.speedAthwartSternKnots=void 0,this.speedAthwartKnots=void 0,this.alongSpeedStepKnots=3,this.athwartSpeedStepKnots=1,this.alongMaxSpeedKnots=9,this.athwartMaxSpeedKnots=3,this.tintedArrows=!1,this.vesselImage=g.psvTop,this._palette=new t(this)}get isLongLat(){return this.type===x.longLatArrows}axisSpeed(e){switch(e){case`along`:return this.speedAlongKnots;case`athwartBow`:return this.speedAthwartBowKnots;case`athwartStern`:return this.speedAthwartSternKnots;case`athwartMid`:return this.speedAthwartKnots}}get axes(){return this.isLongLat?[`along`,`athwartMid`]:[`along`,`athwartBow`,`athwartStern`]}stepKnots(e){return e===`along`?this.alongSpeedStepKnots:this.athwartSpeedStepKnots}renderChevronIndicators(){return this.axes.map(e=>{let t=this.axisSpeed(e);if(t===void 0)return a;let n=T(t,this.stepKnots(e)),r=C(this.type,this.frameStyle,e,t>=0);return O(r,n,this.tintedArrows)})}renderVessel(){let e=this.frameStyle===b.standalone,t=this.type===x.alongAthwartBars;return o`<g transform="translate(0 ${2}) scale(${e&&!t?2:1}) translate(-80 -80)">${h(m(this.vesselImage,this.vesselImageSrc),this._palette.current)}</g>`}renderContent(){return this.type===x.alongAthwartBars?o`${this.renderBarIndicators()}${this.renderVessel()}`:o`${this.renderVessel()}${this.renderChevronIndicators()}`}renderBarIndicators(){let e=e=>e===`along`?this.alongMaxSpeedKnots:this.athwartMaxSpeedKnots;return this.axes.map(t=>{let n=this.axisSpeed(t);if(n===void 0)return a;let r=S(n,e(t)),i=T(n,this.stepKnots(t));return D(0,t===`athwartBow`?-48:t===`athwartStern`?48:0,t===`along`?n>=0?0:180:n>=0?90:270,r,i)})}renderFrame(){return this.frameStyle===b.framed?p(`speed-directions-frame`,{width:336,height:336,strokeWidth:1,strokeColor:`var(--instrument-frame-tertiary-color)`,fillColor:`var(--instrument-frame-primary-color)`,borderRadius:8,strokePosition:`inside`}):a}renderAxisLines(e){if(this.frameStyle===b.standalone)return a;let t=[E(`v`,0,e(0))];return this.isLongLat?t.push(E(`h`,0,e(0))):(t.push(E(`h`,-48,e(-48))),t.push(E(`h`,48,e(48)))),t}renderCompass(){let t=f({basePadding:72,labelWidthPx:16,containerPx:d(this)}),n=v(_.single);return e`<div class="container">
      <obc-watch
        .arcFrame=${t}
        .watchCircleType=${_.single}
        .tickmarks=${A}
        .showLabels=${!1}
        .northArrow=${!t.labelsHidden}
      ></obc-watch>
      <svg
        viewBox=${t.viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          r=${n}
          fill="var(--instrument-frame-secondary-color)"
        ></circle>
        ${this.renderAxisLines(e=>w(n,e))}
        ${this.renderContent()}
      </svg>
    </div>`}render(){return this.frameStyle===b.compass?this.renderCompass():e`<div class="container">
      <svg
        viewBox=${y}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        ${this.renderFrame()} ${this.renderAxisLines(()=>168)}
        ${this.renderContent()}
      </svg>
    </div>`}static{this.styles=c(k)}};l([i({type:String})],j.prototype,`type`,void 0),l([i({type:String})],j.prototype,`frameStyle`,void 0),l([i({type:Number})],j.prototype,`speedAlongKnots`,void 0),l([i({type:Number})],j.prototype,`speedAthwartBowKnots`,void 0),l([i({type:Number})],j.prototype,`speedAthwartSternKnots`,void 0),l([i({type:Number})],j.prototype,`speedAthwartKnots`,void 0),l([i({type:Number})],j.prototype,`alongSpeedStepKnots`,void 0),l([i({type:Number})],j.prototype,`athwartSpeedStepKnots`,void 0),l([i({type:Number})],j.prototype,`alongMaxSpeedKnots`,void 0),l([i({type:Number})],j.prototype,`athwartMaxSpeedKnots`,void 0),l([i({type:Boolean})],j.prototype,`tintedArrows`,void 0),l([i({type:String})],j.prototype,`vesselImage`,void 0),l([i({type:Object,attribute:!1})],j.prototype,`vesselImageSrc`,void 0),j=l([s(`obc-speed-directions`)],j);export{j as ObcSpeedDirections,b as SpeedDirectionsFrameStyle,x as SpeedDirectionsType};