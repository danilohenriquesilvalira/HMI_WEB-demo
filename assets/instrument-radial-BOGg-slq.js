import{$r as e,Bn as t,Ct as n,Xr as r,Y as i,Yr as a,Zr as o,_r as s,bt as c,ei as l,gt as u,ii as d,jt as f,mr as p,ri as m,ti as h,zn as g}from"./index-CmsU_36H.js";import{a as _,i as v,n as y,r as b,t as x}from"./radial-frame-LW_6tWKg.js";import{l as S,u as C}from"./watch-CP9pGBhk.js";var w=function(e){return e.filled=`filled`,e.bar=`bar`,e.needle=`needle`,e}({}),T=8,E=16;function D(e){return Number.isFinite(e)?p(e,0,100):0}function O(e){let t=D(e.top),n=D(e.bottom),r=D(e.left),i=D(e.right);return t+n>=100&&(t=0,n=0),r+i>=100&&(r=0,i=0),{top:t,bottom:n,left:r,right:i}}function k(e,t,n){let r=n-t;return!Number.isFinite(r)||r<=0?-135:(e-t)/r*270-135}var A=class extends f(r){constructor(...e){super(...e),this.state=g.active,this.priority=t.regular,this.value=0,this.maxValue=100,this.minValue=0,this.showLabels=!1,this.primaryTickmarkInterval=50,this.secondaryTickmarkInterval=10,this.tertiaryTickmarkInterval=void 0,this.type=`filled`,this.needleType=`filled`,this.tickmarksInside=!1,this.tickmarkStyle=c.regular,this.advices=[],this.clipTop=0,this.clipBottom=0,this.clipLeft=0,this.clipRight=0,this.endLabelsMaxMin=!1,this.zoomToFitArc=!1,this._radiusOffset=0,this._lastFrameKey=``,this._resizeController=new i(this,{}),this._hostSizePinned=!1}firstUpdated(e){super.firstUpdated(e),_(this._resizeController,this.renderRoot)}get frame(){return this._frame}updated(e){super.updated(e),this._hostSizePinned=x(this,this._frame,this._hostSizePinned);let t=this._frame;if(!t)return;let n=`${t.viewBox}|${t.labelsHidden}|${t.hostWidthPx??``}|${t.hostHeightPx??``}`;n!==this._lastFrameKey&&(this._lastFrameKey=n,this.dispatchEvent(new CustomEvent(`frame-changed`,{detail:t})))}get clampedValue(){let e=Math.min(this.minValue,this.maxValue),t=Math.max(this.minValue,this.maxValue);return p(this.value,e,t)}get minAngle(){return this.mapAngle(this.minValue)}get maxAngle(){return this.mapAngle(this.maxValue)}mapAngle(e){let t=this.getAngle,n=typeof t==`function`?t(e):k(e,this.minValue,this.maxValue);return Number.isFinite(n)?n:0}get safeClips(){return O({top:this.clipTop,bottom:this.clipBottom,left:this.clipLeft,right:this.clipRight})}get _derivedNeedleColor(){return this.state===g.loading||this.state===g.off?`transparent`:this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}get _derivedBarColor(){return this.state===g.loading||this.state===g.off?`transparent`:this.type===`filled`?this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`:this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}render(){let t=this.barColor??this._derivedBarColor,n=p(0,this.minValue,Math.max(this.minValue,this.maxValue)),r=this.clampedValue,i=this.setpoint===void 0?void 0:this.mapAngle(this.setpoint),a=this.newSetpoint===void 0?void 0:this.mapAngle(this.newSetpoint),o=this.type===`needle`?[]:[{startAngle:this.mapAngle(n),endAngle:this.mapAngle(r),fillColor:t}],c=[{startAngle:this.minAngle,endAngle:this.maxAngle,roundInsideCut:!0,roundOutsideCut:!0}],l=this.type===`needle`?S.single:S.double,u=this.tickmarks,d=u.some(e=>{if(e.text===void 0)return!1;let t=s(e.angle);return Math.abs(t-90)<1||Math.abs(t-270)<1}),f=y({basePadding:48,labelWidthPx:this.tickmarksInside?0:b(u.map(e=>e.text)),labelDropPx:this.tickmarksInside||!d?0:this.endLabelsMaxMin?21:13,clips:this.zoomToFitArc?void 0:this.safeClips,containerPx:v(this),faceDiameter:this.faceDiameter,zoomToFitArc:this.zoomToFitArc,areas:c,innerRadius:C(l)});this._radiusOffset=f.radiusOffset,this._frame=f;let m=f.labelsHidden?u.map(e=>({...e,text:void 0})):u;return e`
      <div class="container">
        <obc-watch
          .state=${this.state}
          .priority=${this.priority}
          .angleSetpoint=${i}
          .newAngleSetpoint=${a}
          .atAngleSetpoint=${this.computeAtSetpoint(r)}
          .angleSetpointAtZeroDeadband=${this.setpointAtZeroDeadband}
          .setpointOverride=${this.setpointOverride}
          .animateSetpoint=${this.animateSetpoint}
          .tickmarks=${m}
          .tickmarksInside=${this.tickmarksInside}
          .tickmarkStyle=${this.tickmarkStyle}
          .advices=${this._advices}
          .areas=${c}
          .watchCircleType=${l}
          .barAreas=${o}
          .endLabelsMaxMin=${this.endLabelsMaxMin}
          .arcFrame=${f}
        ></obc-watch>
        <svg class="gauge-radial" viewBox=${f.viewBox}>${this._needle}</svg>
      </div>
    `}get _needle(){if(this.type===`filled`)return o;let e=this.needleColor??this._derivedNeedleColor,t=this._radiusOffset,n=this.clampedValue;if(this.type===`needle`){let r=101-t;return l`<g transform="rotate(${this.mapAngle(n)}) translate(-256, -256)">
      <rect x="${256-T/2}" y="${r}" width="${T}" height="${256-r}" rx="${T/2}" fill=${e} stroke=${e}/>
      <circle cx="256" cy="256" r="${E}" fill=${e}/>
      </g>
`}return l`<g transform="rotate(${this.mapAngle(n)}) translate(-256, -256)">
<rect x="252" y="${96-t}" width="8" height="48" rx="4" fill=${e} stroke="var(--border-silhouette-color)"/>
</g>
      `}get tickmarks(){return n({minValue:this.minValue,maxValue:this.maxValue,mapAngle:e=>this.mapAngle(e),primaryInterval:this.primaryTickmarkInterval,secondaryInterval:this.secondaryTickmarkInterval,tertiaryInterval:this.tertiaryTickmarkInterval,showLabels:this.showLabels,zeroTick:!0})}get _advices(){let e=this.clampedValue;return this.advices.map(t=>{let n=this.mapAngle(t.minValue),r=this.mapAngle(t.maxValue),i=t.hinted?u.hinted:u.regular;return e>=t.minValue&&e<=t.maxValue&&(i=u.triggered),{minAngle:n,maxAngle:r,type:t.type,state:i,hideMinTickmark:t.minValue===this.minValue,hideMaxTickmark:t.maxValue===this.maxValue}})}static{this.styles=h`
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

    obc-watch {
      anchor-name: --watch;
    }

    .speed-gauge-value {
      position: absolute;
      top: clamp(
        70%,
        calc(80% - (anchor-size(--watch height) - 200px) * 0.2),
        80%
      );
      left: 50%;
      transform: translateX(-50%);
      width: fit-content;
      height: fit-content;
    }
  `}};m([a({type:String})],A.prototype,`state`,void 0),m([a({type:String})],A.prototype,`priority`,void 0),m([a({type:Number})],A.prototype,`value`,void 0),m([a({type:Number})],A.prototype,`maxValue`,void 0),m([a({type:Number})],A.prototype,`minValue`,void 0),m([a({attribute:!1})],A.prototype,`getAngle`,void 0),m([a({type:String})],A.prototype,`needleColor`,void 0),m([a({type:String})],A.prototype,`barColor`,void 0),m([a({type:Boolean})],A.prototype,`showLabels`,void 0),m([a({type:Number})],A.prototype,`primaryTickmarkInterval`,void 0),m([a({type:Number})],A.prototype,`secondaryTickmarkInterval`,void 0),m([a({type:Number})],A.prototype,`tertiaryTickmarkInterval`,void 0),m([a({type:String})],A.prototype,`type`,void 0),m([a({type:String})],A.prototype,`needleType`,void 0),m([a({type:Boolean})],A.prototype,`tickmarksInside`,void 0),m([a({type:String})],A.prototype,`tickmarkStyle`,void 0),m([a({type:Array,attribute:!1})],A.prototype,`advices`,void 0),m([a({type:Number})],A.prototype,`clipTop`,void 0),m([a({type:Number})],A.prototype,`clipBottom`,void 0),m([a({type:Number})],A.prototype,`clipLeft`,void 0),m([a({type:Number})],A.prototype,`clipRight`,void 0),m([a({type:Boolean})],A.prototype,`endLabelsMaxMin`,void 0),m([a({type:Boolean})],A.prototype,`zoomToFitArc`,void 0),m([a({type:Number,attribute:`face-diameter`})],A.prototype,`faceDiameter`,void 0),A=m([d(`obc-instrument-radial`)],A);export{w as ObcGaugeRadialType,A as ObcInstrumentRadial};