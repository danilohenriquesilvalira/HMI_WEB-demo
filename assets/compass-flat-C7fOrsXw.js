import{$r as e,Bn as t,Jr as n,Xr as r,Yr as i,ei as a,ii as o,ni as s,ri as c,ti as l}from"./index-h7jRc6dQ.js";import{a as u,n as d}from"./rot-renderer-Coky8IY5.js";import{r as f}from"./readout-BVNVjnzw.js";import{a as p,r as m}from"./center-readout-C1PEBBMY.js";import{t as h}from"./instrument-readout.css-BnhfVJ14.js";import{TickmarkType as g}from"./tickmark-flat-Sv0WAH-z.js";import"./watch-flat-DssihDEC.js";var _=l`* {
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
`,v,y=function(e){return e.hdg=`hdg`,e.cog=`cog`,e.rot=`rot`,e}({}),b=function(e){return e[e.top=-45]=`top`,e[e.bottom=50]=`bottom`,e}({}),x=function(e){return e.regular=`var(--instrument-tick-mark-secondary-color)`,e}({}),S=class extends r{static{v=this}constructor(...e){super(...e),this.FOVIndicator=!1,this.heading=0,this.courseOverGround=0,this.tickInterval=5,this.FOV=45,this.minFOV=45,this.maxFOV=180,this.priority=t.regular,this.priorityElements=[`hdg`],this.rotDotAnimationFactor=18,this.rotationsPerMinute=0,this.rotMaxValue=60,this.rotArcExtent=60,this.rotPortStarboard=!1,this.rotAtZeroDeadband=d,this.hasReadout=!1,this.label=`HDG`,this.unit=`DEG`,this.fractionDigits=0,this.hostWidth=0,this.hostHeight=0,this.resizeObserver=new ResizeObserver(e=>{for(let t of e)this.hostWidth=t.contentRect.width,this.hostHeight=t.contentRect.height})}static{this.READOUT_RESERVE_PX=56}get stripHeight(){return this.hostHeight-(this.hasReadout?v.READOUT_RESERVE_PX:0)}get maxContainerWidth(){return-125.36+3.79*this.stripHeight}get containerWidth(){return Math.min(this.hostWidth,this.maxContainerWidth)}connectedCallback(){super.connectedCallback(),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.unobserve(this)}generateLabels(){return this.containerWidth<192?[]:this.containerWidth<=300?[{x:-180,y:-45,text:`S`},{x:-90,y:-45,text:`W`},{x:0,y:-45,text:`N`},{x:90,y:-45,text:`E`},{x:180,y:-45,text:`S`},{x:270,y:-45,text:`W`},{x:360,y:-45,text:`N`},{x:450,y:-45,text:`E`},{x:540,y:-45,text:`S`}]:[{x:-180,y:-45,text:`S`},{x:-135,y:-45,text:`SW`},{x:-90,y:-45,text:`W`},{x:-45,y:-45,text:`NW`},{x:0,y:-45,text:`N`},{x:45,y:-45,text:`NE`},{x:90,y:-45,text:`E`},{x:135,y:-45,text:`SE`},{x:180,y:-45,text:`S`},{x:225,y:-45,text:`SW`},{x:270,y:-45,text:`W`},{x:315,y:-45,text:`NW`},{x:360,y:-45,text:`N`},{x:405,y:-45,text:`NE`},{x:450,y:-45,text:`E`},{x:495,y:-45,text:`SE`},{x:540,y:-45,text:`S`}]}generateIntervalTickmarks(e){let t=[],n=90;if(this.containerWidth>300?n=45:this.containerWidth<192&&(n=0),!this.tickInterval||this.tickInterval<=0||!Number.isFinite(this.tickInterval))return t;for(let r=-180;r<this.maxFOV*3;r+=this.tickInterval)(n===0||r%n!==0)&&t.push({angle:r*e,type:g.secondary});return t}generateCardinalTickmarks(e,t){let n=[];for(let r of t)n.push({angle:r.x*e,type:g.main});return n}generateTickmarks(e,t){return[...this.generateCardinalTickmarks(e,t),...this.generateIntervalTickmarks(e)]}renderFOVIndicator(){let e=[],t=0;this.containerWidth<512&&(t=(512-this.containerWidth)/212*10);let n=50+t+(this.rotType?12:0);return e.push(a`
          <text x="-175" y=${n} class="label left" fill=${`var(--instrument-tick-mark-secondary-color)`}>
            ${-this.FOV}\u00B0
          </text>`),e.push(a`
          <text x="0" y=${n} class="label" fill=${`var(--instrument-tick-mark-secondary-color)`}>
            ${this.heading}\u00B0
          </text>`),e.push(a`
          <text x="175" y=${n} class="label right" fill=${`var(--instrument-tick-mark-secondary-color)`}>
            ${this.FOV}\u00B0
          </text>`),e}priorityFor(e){return(Array.isArray(this.priorityElements)?this.priorityElements:[]).includes(e)?this.priority:t.regular}get _effectiveRotDegPerMin(){return this.rateOfTurnDegreesPerMinute??this.rotationsPerMinute}arrowColorFor(e){return this.priorityFor(e)===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}get HDGSvg(){return a`<g transform="translate(-24, -74)">
          <path d="M36.7011 44.1445L36.6898 44.1379L36.6781 44.1318L24.2301 37.6823L24.0001 37.5631L23.7701 37.6823L11.3221 44.1318L11.3104 44.1379L11.2991 44.1445C9.25497 45.3438 6.78661 43.308 7.68828 41.0919L22.6036 4.43285C23.1096 3.18905 24.8906 3.18905 25.3967 4.43284L40.3119 41.0919C41.2136 43.308 38.7452 45.3438 36.7011 44.1445Z" fill="${this.arrowColorFor(`hdg`)}" stroke="var(--border-silhouette-color)"/>
        </g>`}COGSvg(e){return a`
      <g transform="translate(${-24+e}, -74)">
        <path d="M31.9025 36.0262L33.1068 36.6502L32.5956 35.3938L24.4632 15.406L24.0001 14.2677L23.537 15.406L15.4046 35.3938L14.8935 36.6502L16.0978 36.0262L24.0001 31.9319L31.9025 36.0262ZM36.7011 44.1445L36.6898 44.1379L36.6781 44.1318L24.2301 37.6823L24.0001 37.5631L23.7701 37.6823L11.3221 44.1318L11.3104 44.1379L11.2991 44.1445C9.25497 45.3438 6.78661 43.308 7.68828 41.0919L22.6036 4.43285C23.1096 3.18905 24.8906 3.18905 25.3967 4.43284L40.3119 41.0919C41.2136 43.308 38.7452 45.3438 36.7011 44.1445Z" fill="${this.arrowColorFor(`cog`)}" stroke="var(--border-silhouette-color)"/>
      </g>
    `}render(){let t=this.courseOverGround-this.heading;t>this.maxFOV?t-=360:t<-this.maxFOV&&(t+=360),this.FOV=Math.max(this.minFOV,Math.abs(t));let n=175/this.FOV,r=t*n,i=this.generateLabels(),a=this.generateTickmarks(n,i),o=i.map(e=>({...e,x:e.x*n})),s=`-192 ${this.rotType?-115:-128} 384 128`,c=e`
      <div class="container" style="max-width:${this.maxContainerWidth}px">
        <obc-watch-flat
          .FOVIndicator=${this.FOVIndicator?this.renderFOVIndicator():[]}
          .labels=${o}
          .rotation=${this.heading}
          .tickmarks=${a}
          .tickmarkSpacing=${n}
          .bottomBar=${!!this.rotType}
          .rotType=${this.rotType}
          .rotStartX=${0}
          .rotEndX=${this._effectiveRotDegPerMin/(this.rotMaxValue||1)*this.rotArcExtent*n}
          .rotDotSpacing=${72*n}
          .rateOfTurnDegreesPerMinute=${this.rateOfTurnDegreesPerMinute}
          .rotDotAnimationFactor=${this.rotDotAnimationFactor}
          .rotationsPerMinute=${this.rotationsPerMinute}
          .rotPriority=${this.priorityFor(`rot`)}
          .rotPortStarboard=${this.rotPortStarboard}
          .rotAtZeroDeadband=${this.rotAtZeroDeadband*n}
        ></obc-watch-flat>
        <svg viewBox=${s} xmlns="http://www.w3.org/2000/svg">
          ${this.HDGSvg}${this.COGSvg(r)}
        </svg>
      </div>
    `;return this.hasReadout?e`
      <div class="with-readout">
        ${c}
        <div class="flat-readout">
          ${p([{value:this.heading,label:this.label,unit:this.unit,fractionDigits:this.fractionDigits,size:f.large,priority:this.priorityFor(`hdg`),centerValue:!0,centerMeta:!0}])}
        </div>
      </div>
    `:c}static{this.styles=[s(h),m,s(_)]}};c([i({type:Boolean})],S.prototype,`FOVIndicator`,void 0),c([i({type:Number})],S.prototype,`heading`,void 0),c([i({type:Number})],S.prototype,`courseOverGround`,void 0),c([i({type:Number})],S.prototype,`tickInterval`,void 0),c([i({type:Number})],S.prototype,`FOV`,void 0),c([i({type:Number})],S.prototype,`minFOV`,void 0),c([i({type:Number})],S.prototype,`maxFOV`,void 0),c([i({type:String})],S.prototype,`priority`,void 0),c([i({type:Array,attribute:!1})],S.prototype,`priorityElements`,void 0),c([i({type:String})],S.prototype,`rotType`,void 0),c([i({type:Number})],S.prototype,`rateOfTurnDegreesPerMinute`,void 0),c([i({type:Number})],S.prototype,`rotDotAnimationFactor`,void 0),c([i({type:Number})],S.prototype,`rotationsPerMinute`,void 0),c([i({type:Number})],S.prototype,`rotMaxValue`,void 0),c([i({type:Number})],S.prototype,`rotArcExtent`,void 0),c([i({type:Boolean})],S.prototype,`rotPortStarboard`,void 0),c([i({type:Number})],S.prototype,`rotAtZeroDeadband`,void 0),c([i({type:Boolean})],S.prototype,`hasReadout`,void 0),c([i({type:String})],S.prototype,`label`,void 0),c([i({type:String})],S.prototype,`unit`,void 0),c([i({type:Number})],S.prototype,`fractionDigits`,void 0),c([n()],S.prototype,`hostWidth`,void 0),c([n()],S.prototype,`hostHeight`,void 0),S=v=c([o(`obc-compass-flat`)],S);export{y as CompassFlatPriorityElement,b as LabelPosition,x as LabelStyle,S as ObcCompassFlat,u as RotType};