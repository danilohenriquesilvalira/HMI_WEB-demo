import{$r as e,Bn as t,Xr as n,Yr as r,Zr as i,ii as a,mr as o,ni as s,ri as c,ti as l,xt as u}from"./index-CmsU_36H.js";import{a as d,i as f,n as p}from"./rot-renderer-BePU-eAE.js";import{l as m}from"./watch-CP9pGBhk.js";import{r as h}from"./readout-CzMhygLb.js";import{a as g,r as _}from"./center-readout-DoWhjQKX.js";import{t as v}from"./instrument-readout.css-BGRWpsW_.js";var y=class extends n{constructor(...e){super(...e),this.rotDotAnimationFactor=18,this.rotationsPerMinute=0,this.rotType=d.dots,this.rotPosition=f.scale,this.priority=t.regular,this.barStartAngle=0,this.barEndAngle=30,this.watchCircleType=m.single,this.rotPortStarboard=!1,this.rotAtZeroDeadband=p,this.hasTrackBar=!1,this.rotMaxValue=60,this.rotArcExtent=60,this.hasReadout=!1,this.label=`ROT`,this.unit=`DEG/min`,this.fractionDigits=0}get trackBarAngle(){let e=this.rotMaxValue||1,t=this.rateOfTurnDegreesPerMinute??0;return o(t/e,-1,1)*this.rotArcExtent}get trackBarColor(){if(this.rotPortStarboard){let e=this.rateOfTurnDegreesPerMinute??0;if(e>0)return`var(--instrument-starboard-secondary-color)`;if(e<0)return`var(--instrument-port-secondary-color)`}return this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}get trackNeedleColor(){if(this.rotPortStarboard){let e=this.rateOfTurnDegreesPerMinute??0;return e>0?`var(--instrument-starboard-primary-color)`:e<0?`var(--instrument-port-primary-color)`:`var(--instrument-regular-secondary-color)`}return this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}get trackTickmarks(){let e=[{angle:0,type:u.main}];for(let t=30;t<=this.rotArcExtent;t+=30)e.push({angle:t,type:u.primary}),e.push({angle:-t,type:u.primary});return e}static{this.styles=[s(v),_,l`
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

      .center-readout-overlay {
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
      }
    `]}render(){return e`<div class="container">
      <obc-watch
        .watchCircleType=${this.watchCircleType}
        .priority=${this.priority}
        .tickmarks=${this.hasTrackBar?this.trackTickmarks:[]}
        .barAreas=${this.hasTrackBar?[{startAngle:0,endAngle:this.trackBarAngle,fillColor:this.trackBarColor}]:[]}
        .needles=${this.hasTrackBar?[{angle:this.trackBarAngle,fillColor:this.trackNeedleColor,strokeColor:`var(--border-silhouette-color)`}]:[]}
        .rotType=${this.rotType}
        .rotPosition=${this.rotPosition}
        .rotStartAngle=${this.barStartAngle}
        .rotEndAngle=${this.barEndAngle}
        .rateOfTurnDegreesPerMinute=${this.rateOfTurnDegreesPerMinute}
        .rotDotAnimationFactor=${this.rotDotAnimationFactor}
        .rotationsPerMinute=${this.rotationsPerMinute}
        .rotPortStarboard=${this.rotPortStarboard}
        .rotAtZeroDeadband=${this.rotAtZeroDeadband}
      ></obc-watch>
      ${this.hasReadout?e`<div class="center-readout-overlay">
              ${g([{value:this.rateOfTurnDegreesPerMinute??null,label:this.label,unit:this.unit,fractionDigits:this.fractionDigits,size:h.large,priority:this.priority,centerValue:!0,centerMeta:!0}])}
            </div>`:i}
    </div>`}};c([r({type:Number})],y.prototype,`rateOfTurnDegreesPerMinute`,void 0),c([r({type:Number})],y.prototype,`rotDotAnimationFactor`,void 0),c([r({type:Number})],y.prototype,`rotationsPerMinute`,void 0),c([r({type:String})],y.prototype,`rotType`,void 0),c([r({type:String})],y.prototype,`rotPosition`,void 0),c([r({type:String})],y.prototype,`priority`,void 0),c([r({type:Number})],y.prototype,`barStartAngle`,void 0),c([r({type:Number})],y.prototype,`barEndAngle`,void 0),c([r({type:String})],y.prototype,`watchCircleType`,void 0),c([r({type:Boolean})],y.prototype,`rotPortStarboard`,void 0),c([r({type:Number})],y.prototype,`rotAtZeroDeadband`,void 0),c([r({type:Boolean})],y.prototype,`hasTrackBar`,void 0),c([r({type:Number})],y.prototype,`rotMaxValue`,void 0),c([r({type:Number})],y.prototype,`rotArcExtent`,void 0),c([r({type:Boolean})],y.prototype,`hasReadout`,void 0),c([r({type:String})],y.prototype,`label`,void 0),c([r({type:String})],y.prototype,`unit`,void 0),c([r({type:Number})],y.prototype,`fractionDigits`,void 0),y=c([a(`obc-rate-of-turn`)],y);export{y as ObcRateOfTurn,f as RotPosition,d as RotType};