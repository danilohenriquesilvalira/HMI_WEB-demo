import{$r as e,Bn as t,Xr as n,Yr as r,ii as i,mr as a,ni as o,ri as s,ti as c}from"./index-ChT0uVmO.js";import{r as l}from"./readout-DveVU13M.js";import{a as u,r as d}from"./center-readout-Br3cJM0y.js";import{t as f}from"./instrument-readout.css-Dpee-vj5.js";import{TickmarkType as p}from"./tickmark-flat-D_9kAPZ7.js";import"./watch-flat-B2zh8Fab.js";import{LabelPosition as m}from"./compass-flat-BBJymm0w.js";var h=c`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.container {
  position: relative;
  width: 100%;
  height: 100%;
  max-width: 512px;
}

.container > * {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

:host {
  display: grid;
  place-items: center;
  grid-template-rows: 100%;
  grid-template-columns: 100%;
  width: 100%;
  height: 100%;
}

.with-readout {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 0;
}

.with-readout .container {
  flex: 0 1 auto;
  min-height: 0;
  height: auto;
  aspect-ratio: 3 / 1;
}

.flat-readout {
  flex: 0 0 auto;
}
`,g=352,_=class extends n{constructor(...e){super(...e),this.rotMaxValue=90,this.tickInterval=5,this.rotPortStarboard=!1,this.priority=t.regular,this.hasReadout=!1,this.label=`ROT`,this.unit=`DEG/min`,this.fractionDigits=0}get safeMaxValue(){return Number.isFinite(this.rotMaxValue)&&this.rotMaxValue>0?this.rotMaxValue:90}get pxPerUnit(){return g/2/this.safeMaxValue}get barEndX(){let e=this.rateOfTurnDegreesPerMinute??0;return a(e/this.safeMaxValue,-1,1)*(g/2)}get barColor(){if(this.rotPortStarboard){let e=this.rateOfTurnDegreesPerMinute??0;if(e>0)return`var(--instrument-starboard-secondary-color)`;if(e<0)return`var(--instrument-port-secondary-color)`}return this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}get needleColor(){if(this.rotPortStarboard){let e=this.rateOfTurnDegreesPerMinute??0;return e>0?`var(--instrument-starboard-primary-color)`:e<0?`var(--instrument-port-primary-color)`:`var(--instrument-regular-secondary-color)`}return this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}get scaleLabels(){let e=this.safeMaxValue;return[-e,-e/2,0,e/2,e].map(e=>({x:e*this.pxPerUnit,y:m.top,text:`${Math.round(e)}`}))}get scaleTickmarks(){let e=[],t=new Set(this.scaleLabels.map(e=>Math.round(e.x)));for(let t of this.scaleLabels)e.push({angle:t.x,type:p.main});if(!this.tickInterval||this.tickInterval<=0||!Number.isFinite(this.tickInterval))return e;for(let n=-this.safeMaxValue;n<=this.safeMaxValue;n+=this.tickInterval){let r=n*this.pxPerUnit;t.has(Math.round(r))||e.push({angle:r,type:p.secondary})}return e}render(){let t=this.rateOfTurnDegreesPerMinute!==void 0,n=e`
      <div class="container">
        <obc-watch-flat
          .labels=${this.scaleLabels}
          .tickmarks=${this.scaleTickmarks}
          .barAreas=${t?[{startX:0,endX:this.barEndX,fillColor:this.barColor}]:[]}
          .needles=${t?[{x:this.barEndX,fillColor:this.needleColor,strokeColor:`var(--border-silhouette-color)`}]:[]}
        ></obc-watch-flat>
      </div>
    `;return this.hasReadout?e`
      <div class="with-readout">
        ${n}
        <div class="flat-readout">
          ${u([{value:this.rateOfTurnDegreesPerMinute??null,label:this.label,unit:this.unit,fractionDigits:this.fractionDigits,size:l.large,priority:this.priority,centerValue:!0,centerMeta:!0}])}
        </div>
      </div>
    `:n}static{this.styles=[o(f),d,o(h)]}};s([r({type:Number})],_.prototype,`rateOfTurnDegreesPerMinute`,void 0),s([r({type:Number})],_.prototype,`rotMaxValue`,void 0),s([r({type:Number})],_.prototype,`tickInterval`,void 0),s([r({type:Boolean})],_.prototype,`rotPortStarboard`,void 0),s([r({type:String})],_.prototype,`priority`,void 0),s([r({type:Boolean})],_.prototype,`hasReadout`,void 0),s([r({type:String})],_.prototype,`label`,void 0),s([r({type:String})],_.prototype,`unit`,void 0),s([r({type:Number})],_.prototype,`fractionDigits`,void 0),_=s([i(`obc-rot-linear`)],_);export{_ as ObcRotLinear};