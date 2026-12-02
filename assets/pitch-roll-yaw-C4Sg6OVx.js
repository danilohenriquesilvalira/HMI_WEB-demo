import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,ei as o,gr as s,ii as c,ri as l,ti as u,xt as d}from"./index-BM83JqvP.js";import{a as f,i as p,n as m,r as h}from"./radial-frame-CqVRMn1c.js";import{i as g,n as _,t as v}from"./vessel-BRLWmltu.js";import{l as y}from"./watch-DEVsfGMK.js";import{concentricGrid as b}from"./concentric-grid-TBGiuOWB.js";var x=function(e){return e.level=`level`,e.actualMotion=`actual-motion`,e.historicalMotion=`historical-motion`,e}({}),S=160,C=4,w=172,T=8,E=24,D=3,O=[`0`,`90`,`180`,`-90`],k=class extends n{constructor(...e){super(...e),this.type=`level`,this.pitch=0,this.roll=0,this.yaw=0,this.minAvgYaw=0,this.maxAvgYaw=0,this.range=20,this.motionRadius=0,this.motionHistory=[],this.vesselImage=v.psvTop,this.priority=t.regular,this.showLabels=!1,this._resizeController=new r(this,{})}firstUpdated(e){super.firstUpdated(e),f(this._resizeController,this.renderRoot)}get isEnhanced(){return this.priority===t.enhanced}get secondaryColor(){return this.isEnhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}get tertiaryColor(){return this.isEnhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}get safeRange(){return Number.isFinite(this.range)&&this.range>0?this.range:1}attitudePoint(e,t){let n=S/this.safeRange,r=t*n,i=-e*n,a=Math.hypot(r,i);return a>S&&(r*=S/a,i*=S/a),{x:r,y:i}}scalePoint(e){let t=s(e);return{x:w*Math.sin(t),y:-172*Math.cos(t)}}renderGrid(){return b({radius:S,divisions:C,hasOuterRing:!1})}renderMotionEnvelope(){if(this.type!==`actual-motion`||this.motionRadius<=0)return a;let e=Math.min(this.motionRadius/this.safeRange*S,S);return o`
      <circle
        cx="0"
        cy="0"
        r=${e}
        fill=${this.tertiaryColor}
        stroke="var(--instrument-frame-primary-color)"
        vector-effect="non-scaling-stroke"
      />
    `}renderTrail(){if(this.type!==`historical-motion`)return a;let e=Array.isArray(this.motionHistory)?this.motionHistory:[],t=e.length;return e.map((e,n)=>{let{x:r,y:i}=this.attitudePoint(e.pitch,e.roll),a=t>1?.15+.7*n/(t-1):.85;return o`
        <circle
          cx=${r}
          cy=${i}
          r=${D}
          fill=${this.tertiaryColor}
          opacity=${a}
        />
      `})}renderYawBand(){if(this.type===`actual-motion`)return a;let e=this.maxAvgYaw-this.minAvgYaw;if(e<0&&(e+=360),e===0)return a;let t=this.scalePoint(this.minAvgYaw),n=this.scalePoint(this.minAvgYaw+Math.min(e,359.9)),r=+(e>180);return o`
      <path
        d="M ${t.x} ${t.y} A ${w} ${w} 0 ${r} 1 ${n.x} ${n.y}"
        fill="none"
        stroke=${this.tertiaryColor}
        stroke-width=${16}
        stroke-linecap="round"
      />
    `}renderYawDot(){if(this.type===`actual-motion`)return a;let{x:e,y:t}=this.scalePoint(this.yaw);return o`
      <circle
        cx=${e}
        cy=${t}
        r=${T}
        fill=${this.secondaryColor}
        stroke="var(--instrument-frame-primary-color)"
        stroke-width="2"
      />
    `}renderActualYawBar(){if(this.type!==`actual-motion`)return a;let{x:e,y:t}=this.scalePoint(this.yaw),n=o`
      <circle cx=${e} cy=${t} r=${T} fill=${this.secondaryColor} />
    `;if(Math.abs(this.yaw)<.5)return n;let r=this.scalePoint(Math.min(0,this.yaw)),i=this.scalePoint(Math.max(0,this.yaw)),s=+(Math.abs(this.yaw)>180);return o`
      <path
        d="M ${r.x} ${r.y} A ${w} ${w} 0 ${s} 1 ${i.x} ${i.y}"
        fill="none"
        stroke=${this.tertiaryColor}
        stroke-width=${16}
        stroke-linecap="butt"
      />
      ${n}
    `}renderAttitudeDot(){let{x:e,y:t}=this.attitudePoint(this.pitch,this.roll),n=o`
      <circle
        cx=${e}
        cy=${t}
        r=${T}
        fill=${this.secondaryColor}
        stroke="var(--instrument-frame-primary-color)"
        stroke-width="2"
      />
    `;return this.type===`level`?o`
        <circle cx=${e} cy=${t} r=${E} fill=${this.tertiaryColor} />
        ${n}
      `:n}render(){let t=m({basePadding:24,labelWidthPx:this.showLabels?h(O):0,containerPx:p(this)}),n=this.showLabels&&!t.labelsHidden,r=[0,90,180,270].map((e,t)=>({angle:e,type:d.main,text:n?O[t]:void 0})),i=this.type===`level`?[]:[{size:_.medium,...g(this.vesselImage,this.vesselImageSrc),transform:``}];return e`
      <div class="container">
        <svg viewBox=${t.viewBox}>
          ${this.renderGrid()} ${this.renderTrail()}
          ${this.renderMotionEnvelope()}
        </svg>
        <obc-watch
          .arcFrame=${t}
          .watchCircleType=${y.single}
          .tickmarks=${r}
          .vessels=${i}
          .priority=${this.priority}
        ></obc-watch>
        <svg viewBox=${t.viewBox}>
          ${this.renderYawBand()} ${this.renderActualYawBar()}
          ${this.renderYawDot()} ${this.renderAttitudeDot()}
        </svg>
      </div>
    `}static{this.styles=u`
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
  `}};l([i({type:String})],k.prototype,`type`,void 0),l([i({type:Number})],k.prototype,`pitch`,void 0),l([i({type:Number})],k.prototype,`roll`,void 0),l([i({type:Number})],k.prototype,`yaw`,void 0),l([i({type:Number})],k.prototype,`minAvgYaw`,void 0),l([i({type:Number})],k.prototype,`maxAvgYaw`,void 0),l([i({type:Number})],k.prototype,`range`,void 0),l([i({type:Number})],k.prototype,`motionRadius`,void 0),l([i({type:Array,attribute:!1})],k.prototype,`motionHistory`,void 0),l([i({type:String})],k.prototype,`vesselImage`,void 0),l([i({type:Object,attribute:!1})],k.prototype,`vesselImageSrc`,void 0),l([i({type:String})],k.prototype,`priority`,void 0),l([i({type:Boolean})],k.prototype,`showLabels`,void 0),k=l([c(`obc-pitch-roll-yaw`)],k);export{k as ObcPitchRollYaw,x as PitchRollYawType};