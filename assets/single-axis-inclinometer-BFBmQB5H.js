import{$r as e,Bn as t,H as n,St as r,Xr as i,Yr as a,Zr as o,_t as s,ei as c,gt as l,ri as u,ti as d,xt as f}from"./index-BM83JqvP.js";import{a as p,i as m,r as h}from"./arc-frame-DhPjZST-.js";import{l as g,u as _}from"./watch-DEVsfGMK.js";import{n as v}from"./instrument-readout-CEWd9imB.js";var y=184,b=200,x=class extends i{constructor(...e){super(...e),this.zoomToFitArc=!1,this.hasReadout=!1,this.priority=t.regular,this.arcAngle=45,this.palette=new n(this),this.label=``,this.unit=``,this.fractionDigits=0}get centerAngle(){throw Error(`centerAngle must be implemented in a subclass`)}get value(){throw Error(`value must be implemented in a subclass`)}get avgMin(){throw Error(`avgMin must be implemented in a subclass`)}get avgMax(){throw Error(`avgMax must be implemented in a subclass`)}get maxAdvice(){throw Error(`maxAdvice must be implemented in a subclass`)}get triggerAdvice(){throw Error(`triggerAdvice must be implemented in a subclass`)}get defaultAdviceOuter(){throw Error(`defaultAdviceOuter must be implemented in a subclass`)}get isDualScale(){throw Error(`isDualScale must be implemented in a subclass`)}get scaleVessels(){throw Error(`scaleVessels must be implemented in a subclass`)}renderIndicator(e){throw Error(`renderIndicator() must be implemented in a subclass`)}renderVesselOverlay(e){throw Error(`renderVesselOverlay() must be implemented in a subclass`)}renderComplement(e){throw Error(`renderComplement() must be implemented in a subclass`)}get scaleFillColor(){return this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}get indicatorColor(){return this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}render(){let t=m(this.arcAngle,45),n=this.centerAngle,r=[{startAngle:n-t,endAngle:n+t,roundOutsideCut:!0,roundInsideCut:!0}];if(this.zoomToFitArc){let e=h({areas:r,outerRadius:184,innerRadius:_(g.double),extension:48,targetSize:448});this._arcFrame=p(e,184+e.radiusOffset,184,200)}else this._arcFrame=void 0;let i=`rotate(${this.value} 0 0)`;return e`
      <div class="container">
        <svg viewBox="${`-200 -200 400 400`}">
          ${this.hasReadout?o:c`
                <line
                  x1="-${184}"
                  y1="0"
                  x2="${184}"
                  y2="0"
                  stroke="var(--instrument-frame-tertiary-color)"
                />
                ${this.renderIndicator(i)}
                ${this.renderVesselOverlay(1.4)}
              `}
          ${this.zoomToFitArc?o:this.renderComplement(t)}
        </svg>
        ${this.renderScale(r,!1)}
        ${this.isDualScale?this.renderScale(r,!0):o}
        ${this.hasReadout?e`<div class="readout">
                ${v({value:this.value,priority:this.priority,label:this.label,unit:this.unit,fractionDigits:this.fractionDigits})}
              </div>`:o}
      </div>
    `}renderScale(t,n){let i=this.centerAngle,a=m(this.arcAngle,45);return e`
      <obc-watch
        class=${n?`scale-opposite`:o}
        .priority=${this.priority}
        .watchCircleType=${g.double}
        .zoomToFitArc=${this.zoomToFitArc}
        .arcFrame=${this._arcFrame}
        tickmarksInside
        .areas=${t}
        .barAreas=${[{startAngle:i+this.avgMin,endAngle:i+this.avgMax,fillColor:this.scaleFillColor}]}
        .needles=${[{angle:i+this.value,fillColor:this.indicatorColor,strokeColor:`var(--border-silhouette-color)`}]}
        .vessels=${n||this.zoomToFitArc||this.hasReadout?[]:this.scaleVessels}
        .tickmarks=${[{angle:i,type:f.main},...r(i,a)]}
        .advices=${this.advices}
      ></obc-watch>
    `}get advices(){let e=this.maxAdvice;if(e===void 0)return[];let t=m(this.arcAngle,45),n=Math.min(t,this.defaultAdviceOuter),r=Math.min(e,n),i=this.triggerAdvice?l.triggered:l.regular,a=this.centerAngle;return[{minAngle:a-n,maxAngle:a-r,type:s.caution,state:i,hideMinTickmark:!0},{minAngle:a+r,maxAngle:a+n,type:s.caution,state:i,hideMaxTickmark:!0}]}static{this.styles=d`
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

    .readout {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .scale-opposite {
      transform: rotate(180deg);
    }
  `}};u([a({type:Boolean})],x.prototype,`zoomToFitArc`,void 0),u([a({type:Boolean})],x.prototype,`hasReadout`,void 0),u([a({type:String})],x.prototype,`priority`,void 0),u([a({type:Number})],x.prototype,`arcAngle`,void 0);export{b as INCLINOMETER_CENTRE_HALF,y as INCLINOMETER_WATCH_RADIUS,x as SingleAxisInclinometer};