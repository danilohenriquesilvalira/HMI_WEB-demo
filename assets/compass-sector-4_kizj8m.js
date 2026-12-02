import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,_r as o,bt as s,ei as c,gr as l,gt as u,ii as d,ni as f,ri as p,ti as m,xt as h,zn as g}from"./index-BEPnIv44.js";import{t as _}from"./setpoint-bundle-BL3v7039.js";import{a as v,i as y,n as b,r as x}from"./radial-frame-ut3Fiqk-.js";import{a as S,i as C,n as w}from"./rot-renderer-4PI5NkSX.js";import{l as T,u as E}from"./watch-CQ_BHhvJ.js";import{r as D}from"./readout-DuKTzMcD.js";import{a as O,r as k}from"./center-readout-Cizhzl5m.js";import{ArrowStyle as A,arrow as j}from"./arrow-zahau8nD.js";import{t as M}from"./instrument-readout.css-UhpuHwaJ.js";var N=m`* {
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

.container > svg {
  /* The arc is drawn where it points and rotated into the window, so it paints
     outside the cropped viewBox; \`transform-origin\` (set inline) keeps that
     rotation on the compass centre. */
  overflow: visible;
}

.container > .readout {
  left: 50%;
  width: auto;
  height: auto;
  transform: translate(-50%, -50%);
}

:host {
  display: block;
  /* The element is the cropped canvas, not a square holding one, so the
     aspect comes from the frame each render — the crop and the label reserve
     both move it. 448 / 217 is the default crop's box (448 wide × 448·(1 −
     51.5%) tall); keep in sync with \`SECTOR_CLIP_BOTTOM\` in
     compass-sector.ts. */
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  aspect-ratio: var(--obc-compass-sector-aspect, 448 / 217);

  /* Both layers paint past their viewBox so the rotation can carry the arc in;
     this is the edge that bounds the component. */
  overflow: hidden;
}
`,P=function(e){return e.hdg=`hdg`,e.cog=`cog`,e.rot=`rot`,e}({}),F=48,I=51.5,L=50.4,R=47.3,z=44,B=0,V=T.triple,H=E(V),U=60,W=E(T.single);function G(e){return e<=30?{mainInterval:10,primaryInterval:5,secondaryInterval:1}:e<=60?{mainInterval:10,primaryInterval:5,secondaryInterval:void 0}:e<=120?{mainInterval:30,primaryInterval:10,secondaryInterval:5}:{mainInterval:90,primaryInterval:30,secondaryInterval:10}}var K=class extends n{constructor(...e){super(...e),this.heading=0,this.courseOverGround=0,this.headingSetpoint=null,this.atHeadingSetpoint=!1,this.headingSetpointAtZeroDeadband=.5,this.headingSetpointOverride=!1,this.autoAtHeadingSetpoint=!0,this.autoAtHeadingSetpointDeadband=2,this.animateSetpoint=!1,this.touching=!1,this.headingAdvices=[],this.minFOV=30,this.rotPosition=C.innerCircle,this.rotDotAnimationFactor=18,this.rotationsPerMinute=0,this.rotMaxValue=60,this.rotPortStarboard=!1,this.rotAtZeroDeadband=w,this.state=g.active,this.priority=t.regular,this.priorityElements=[`hdg`],this.tickmarksInside=!1,this.zoomToFitArc=!1,this.hasReadout=!1,this.label=`HDG`,this.unit=`DEG`,this.fractionDigits=0,this._headingSp=new _({angularWraparound:!0,onAnimationEnd:()=>this.requestUpdate()}),this._halfFOV=30,this._arcHalfExtent=U,this._scale=1,this._cachedAreas=[],this._cachedTickmarks=[],this._cachedAdvices=[],this._resizeController=new r(this,{}),this._aspectWidth=448,this._aspectHeight=217.28}firstUpdated(e){super.firstUpdated(e),v(this._resizeController,this.renderRoot)}willUpdate(e){super.willUpdate(e),this._headingSp.sync({setpoint:this.headingSetpoint??void 0,newSetpoint:this.newHeadingSetpoint,atSetpoint:this.atHeadingSetpoint,touching:this.touching,autoAtSetpoint:this.autoAtHeadingSetpoint,autoAtSetpointDeadband:this.autoAtHeadingSetpointDeadband,setpointAtZeroDeadband:this.headingSetpointAtZeroDeadband,setpointOverride:this.headingSetpointOverride,animateSetpoint:this.animateSetpoint});let t=e.has(`heading`)||e.has(`courseOverGround`)||e.has(`minFOV`)||e.has(`zoomToFitArc`);if(t){let e=this.courseOverGround-this.heading;e>180?e-=360:e<-180&&(e+=360);let t=Math.max(1,this.minFOV);if(this.zoomToFitArc){let n=Math.max(t,Math.abs(e)+15);n<=U?(this._halfFOV=n,this._arcHalfExtent=n,this._scale=1):(this._halfFOV=n,this._arcHalfExtent=U,this._scale=U/n)}else this._halfFOV=Math.max(t,Math.abs(e)),this._arcHalfExtent=U,this._scale=U/this._halfFOV;this._cachedAreas=[{startAngle:this.heading-this._arcHalfExtent,endAngle:this.heading+this._arcHalfExtent,roundInsideCut:!0,roundOutsideCut:!0}],this._cachedTickmarks=this._buildTickmarks()}(t||e.has(`headingAdvices`))&&(this._cachedAdvices=this._buildAdvices())}updated(e){super.updated(e),this.style.setProperty(`--obc-compass-sector-aspect`,`${this._aspectWidth} / ${this._aspectHeight}`)}disconnectedCallback(){super.disconnectedCallback(),this._headingSp.dispose()}_mapAngle(e){let t=e-this.heading;return t>180?t-=360:t<-180&&(t+=360),this.heading+t*this._scale}_buildTickmarks(){let{mainInterval:e,primaryInterval:t,secondaryInterval:n}=G(this._halfFOV*2),r=this._halfFOV,i=this.heading-r,a=this.heading+r,s=[],c=new Set,l=(e,t,n)=>{let r=Math.round(e*1e3);c.has(r)||(c.add(r),s.push({angle:e,type:t,text:n}))},u=n??t,d=Math.ceil(i/u)*u;for(let n=d;n<=a;n+=u){let r=o(n),i=this._mapAngle(n),a=r%e===0,s=r%t===0;a?l(i,h.main,Math.round(r).toString()):s?l(i,h.primary):l(i,h.secondary)}return s}_clipBottom(){let e=[I];return this.rotType!==void 0&&this.rotPosition===C.innerCircle&&e.push(L),this.tickmarksInside&&e.push(R),this.hasReadout&&e.push(z),Math.min(...e)}_buildFrame(){let e=b({basePadding:F,labelWidthPx:this.tickmarksInside?0:x(this._cachedTickmarks.map(e=>e.text)),clips:{top:0,bottom:this._clipBottom(),left:0,right:0},containerPx:y(this)});if(!this.zoomToFitArc)return e;let t=e.width/2-B,n=Math.sin(l(this._arcHalfExtent)),r=Math.max(0,t/n-184),i=e.y-r;return{...e,y:i,radiusOffset:r,viewBox:`${e.x} ${i} ${e.width} ${e.height}`}}_renderNorthArrow(e){let t=-this.heading;if(t>180?t-=360:t<-180&&(t+=360),Math.abs(t)>this._halfFOV)return a;let n=this._mapAngle(0),r=184+e;return c`
      <g transform="rotate(${n}) translate(0, ${-r})">
        <path fill-rule="evenodd" clip-rule="evenodd"
          d="M-17.8457 24.984 0 0 17.8458 24.984C11.9868 24.3338 6.0324 24 0 24-6.0323 24-11.9867 24.3338-17.8457 24.984Z"
          fill="var(--instrument-frame-tertiary-color)"/>
      </g>
    `}_angleInRange(e,t,n){let r=o(e),i=o(t),a=o(n);return i<=a?r>=i&&r<=a:r>=i||r<=a}_buildAdvices(){return this.headingAdvices.map(({minAngle:e,maxAngle:t,hinted:n,type:r})=>{let i=this._angleInRange(this.heading,e,t)?u.triggered:n?u.hinted:u.regular;return{minAngle:this._mapAngle(e),maxAngle:this._mapAngle(t),type:r,state:i}})}get _effectiveRotDegPerMin(){return this.rateOfTurnDegreesPerMinute??this.rotationsPerMinute}get _rotEndAngle(){let e=this.rotMaxValue||1,t=this._effectiveRotDegPerMin/e*U;return this._mapAngle(this.heading+t)}priorityFor(e){return(Array.isArray(this.priorityElements)?this.priorityElements:[]).includes(e)?this.priority:t.regular}_readoutTopPercent(e){if(!e.height)return 50;let t=-H*.5-e.radiusOffset;return Math.round((t-e.y)/e.height*1e3)/10}render(){let t=-this.heading,n=this._buildFrame(),r=n.viewBox,i=n.radiusOffset,o=-n.x/n.width*100,c=-n.y/n.height*100;this._aspectWidth=n.width,this._aspectHeight=n.height;let l=n.labelsHidden?this._cachedTickmarks.map(e=>({...e,text:void 0})):this._cachedTickmarks,u=this._mapAngle(this.courseOverGround),d=this.headingSetpoint==null?void 0:this._mapAngle(this.headingSetpoint),f=this.newHeadingSetpoint==null?void 0:this._mapAngle(this.newHeadingSetpoint);return e`
      <div class="container">
        <obc-watch
          .touching=${this.touching}
          .advices=${this._cachedAdvices}
          .tickmarks=${l}
          .tickmarkStyle=${s.regular}
          .tickmarksInside=${this.tickmarksInside}
          .state=${this.state}
          .watchCircleType=${V}
          .northArrow=${!1}
          .areas=${this._cachedAreas}
          .arcFrame=${n}
          .tickFadeAngle=${this._arcHalfExtent*.2}
          .rotation=${t}
          .angleSetpoint=${d}
          .newAngleSetpoint=${f}
          .atAngleSetpoint=${this._headingSp.computeAtSetpoint(this.heading)}
          .angleSetpointAtZeroDeadband=${this.headingSetpointAtZeroDeadband}
          .setpointOverride=${this.headingSetpointOverride}
          .priority=${this.priority}
          .animateSetpoint=${this.animateSetpoint}
          .rotType=${this.rotType}
          .rotPosition=${this.rotPosition}
          .rotStartAngle=${this.heading}
          .rotEndAngle=${this._rotEndAngle}
          .rotPriority=${this.priorityFor(`rot`)}
          .rotPortStarboard=${this.rotPortStarboard}
          .rotAtZeroDeadband=${this.rotAtZeroDeadband}
          .rateOfTurnDegreesPerMinute=${this.rateOfTurnDegreesPerMinute}
          .rotDotAnimationFactor=${this.rotDotAnimationFactor}
          .rotationsPerMinute=${this.rotationsPerMinute}
        >
        </obc-watch>
        <svg
          viewBox="${r}"
          transform="rotate(${t})"
          style="transform-origin: ${o}% ${c}%"
        >
          <g transform="rotate(${this.heading})">
            <line
              x1="0"
              y1="${-(W+i)}"
              x2="0"
              y2="${-(H+i)}"
              stroke="var(--instrument-frame-tertiary-color)"
              stroke-width="1"
              vector-effect="non-scaling-stroke"
            />
          </g>
          ${this._renderNorthArrow(i)}
          ${j(A.HDG,this.heading,this.priorityFor(`hdg`),i)}
          ${j(A.COG,u,this.priorityFor(`cog`),i)}
        </svg>
        ${this.hasReadout?e`<div
                class="readout"
                style="top: ${this._readoutTopPercent(n)}%"
              >
                ${O([{value:this.heading,label:this.label,unit:this.unit,fractionDigits:this.fractionDigits,size:D.large,priority:this.priorityFor(`hdg`),centerValue:!0,centerMeta:!0}])}
              </div>`:a}
      </div>
    `}static{this.styles=[f(M),k,f(N)]}};p([i({type:Number})],K.prototype,`heading`,void 0),p([i({type:Number})],K.prototype,`courseOverGround`,void 0),p([i({type:Number})],K.prototype,`headingSetpoint`,void 0),p([i({type:Number})],K.prototype,`newHeadingSetpoint`,void 0),p([i({type:Boolean})],K.prototype,`atHeadingSetpoint`,void 0),p([i({type:Number})],K.prototype,`headingSetpointAtZeroDeadband`,void 0),p([i({type:Boolean})],K.prototype,`headingSetpointOverride`,void 0),p([i({type:Boolean,attribute:!1})],K.prototype,`autoAtHeadingSetpoint`,void 0),p([i({type:Number})],K.prototype,`autoAtHeadingSetpointDeadband`,void 0),p([i({type:Boolean})],K.prototype,`animateSetpoint`,void 0),p([i({type:Boolean})],K.prototype,`touching`,void 0),p([i({type:Array,attribute:!1})],K.prototype,`headingAdvices`,void 0),p([i({type:Number})],K.prototype,`minFOV`,void 0),p([i({type:String})],K.prototype,`rotType`,void 0),p([i({type:String})],K.prototype,`rotPosition`,void 0),p([i({type:Number})],K.prototype,`rateOfTurnDegreesPerMinute`,void 0),p([i({type:Number})],K.prototype,`rotDotAnimationFactor`,void 0),p([i({type:Number})],K.prototype,`rotationsPerMinute`,void 0),p([i({type:Number})],K.prototype,`rotMaxValue`,void 0),p([i({type:Boolean})],K.prototype,`rotPortStarboard`,void 0),p([i({type:Number})],K.prototype,`rotAtZeroDeadband`,void 0),p([i({type:String})],K.prototype,`state`,void 0),p([i({type:String})],K.prototype,`priority`,void 0),p([i({type:Array,attribute:!1})],K.prototype,`priorityElements`,void 0),p([i({type:Boolean})],K.prototype,`tickmarksInside`,void 0),p([i({type:Boolean})],K.prototype,`zoomToFitArc`,void 0),p([i({type:Boolean})],K.prototype,`hasReadout`,void 0),p([i({type:String})],K.prototype,`label`,void 0),p([i({type:String})],K.prototype,`unit`,void 0),p([i({type:Number})],K.prototype,`fractionDigits`,void 0),K=p([d(`obc-compass-sector`)],K);export{P as CompassSectorPriorityElement,K as ObcCompassSector,C as RotPosition,S as RotType};