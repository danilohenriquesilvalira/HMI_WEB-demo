import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,bt as o,ei as s,gt as c,ii as l,jt as u,ri as d,ti as f,xt as p}from"./index-CmsU_36H.js";import{a as m,i as h,n as g,r as _,t as v}from"./radial-frame-LW_6tWKg.js";import{l as y}from"./watch-CP9pGBhk.js";import{n as b}from"./readout-CzMhygLb.js";import{n as x}from"./instrument-readout-DiT8dzPR.js";var S=function(e){return e.full=`full`,e.bar=`bar`,e}({}),C=class extends u(n){constructor(...e){super(...e),this.speed=0,this.maxSpeed=100,this.minSpeed=0,this.showLabels=!1,this.tickmarksInside=!1,this.tickmarkInterval=20,this.priority=t.regular,this.needleType=`full`,this.speedAdvices=[],this.tickmarkStyle=o.regular,this.hasReadout=!1,this.label=`STW`,this.unit=`KN`,this.fractionDigits=1,this._hostSizePinned=!1,this._resizeController=new r(this,{}),this.maxAngle=135}firstUpdated(e){super.firstUpdated(e),m(this._resizeController,this.renderRoot)}updated(e){super.updated(e),this._hostSizePinned=v(this,this._frame,this._hostSizePinned)}getAngle(e){return e/this.maxSpeed*225-90}get minAngle(){return this.getAngle(this.minSpeed)-360}render(){let n=this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`,r=this.setpoint===void 0?void 0:this.getAngle(this.setpoint),i=this.tickmarks,o=g({basePadding:48,labelWidthPx:this.tickmarksInside?0:_(i.map(e=>e.text)),containerPx:h(this),faceDiameter:this.faceDiameter});this._frame=o;let s=o.labelsHidden?i.map(e=>({...e,text:void 0})):i;return e`
      <div class="container">
        <obc-watch
          .touching=${this.touching}
          .angleSetpoint=${r}
          .newAngleSetpoint=${this.newSetpoint===void 0?void 0:this.getAngle(this.newSetpoint)}
          .atAngleSetpoint=${this.computeAtSetpoint(this.speed)}
          .angleSetpointAtZeroDeadband=${this.setpointAtZeroDeadband}
          .setpointOverride=${this.setpointOverride}
          .animateSetpoint=${this.animateSetpoint}
          .arcFrame=${o}
          .tickmarks=${s}
          .tickmarksInside=${this.tickmarksInside}
          .tickmarkStyle=${this.tickmarkStyle}
          .advices=${this._advices}
          .areas=${[{startAngle:this.minAngle,endAngle:this.maxAngle,roundInsideCut:!0,roundOutsideCut:!0}]}
          .watchCircleType=${y.double}
          .barAreas=${[{startAngle:this.getAngle(0),endAngle:this.getAngle(this.speed),fillColor:n}]}
        ></obc-watch>
        <svg class="rudder" viewBox=${o.viewBox}>${this.needle}</svg>
        ${this.hasReadout?e`
                ${x({className:`speed-gauge-value`,direction:b.horizontal,value:this.speed,label:this.label,unit:this.unit,fractionDigits:this.fractionDigits,maxDigits:1,priority:this.priority})}
              `:a}
      </div>
    `}get needle(){let e=this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`;return this.needleType===`full`?s`<g transform="rotate(${this.getAngle(this.speed)}) translate(-256, -256)">
      <circle cx="256" cy="256" r="14" fill=${e}/>
      <rect x="250" y="96" width="12" height="192" rx="6" fill=${e}/>
      <rect x="252" y="98" width="8" height="188" rx="4" stroke=${e} fill=${e} stroke-width="4"/>
      </svg> 
`:s`<g transform="rotate(${this.getAngle(this.speed)}) translate(-256, -256)">
<rect x="252" y="96" width="8" height="48" rx="4" fill=${e} stroke="var(--border-silhouette-color)"/>
</svg>
      `}get tickmarks(){let e=[],t=this.tickmarkInterval;if(t!==void 0&&t>0&&Number.isFinite(t)){for(let n=t;n<this.maxSpeed;n+=t)e.push({angle:this.getAngle(n),type:p.primary,text:this.showLabels?n.toString():void 0});this.showLabels&&this.maxSpeed%t===0&&e.push({angle:this.getAngle(this.maxSpeed),type:p.textOnly,text:this.showLabels?this.maxSpeed.toString():void 0});for(let n=-t;n>this.minSpeed;n-=t)e.push({angle:this.getAngle(n),type:p.main,text:this.showLabels?n.toString():void 0});this.showLabels&&this.minSpeed%t===0&&e.push({angle:this.getAngle(this.minSpeed),type:p.textOnly,text:this.showLabels?this.minSpeed.toString():void 0})}return e.push({angle:this.getAngle(0),type:this.minSpeed<0?p.main:p.textOnly,text:this.showLabels?`0`:void 0}),e}get _advices(){return this.speedAdvices.map(e=>{let t=this.getAngle(e.minSpeed),n=this.getAngle(e.maxSpeed),r=e.hinted?c.hinted:c.regular;return this.speed>=e.minSpeed&&this.speed<=e.maxSpeed&&(r=c.triggered),{minAngle:t,maxAngle:n,type:e.type,state:r,hideMinTickmark:e.minSpeed===this.minSpeed,hideMaxTickmark:e.maxSpeed===this.maxSpeed}})}static{this.styles=f`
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
  `}};d([i({type:Number})],C.prototype,`speed`,void 0),d([i({type:Number})],C.prototype,`maxSpeed`,void 0),d([i({type:Number})],C.prototype,`minSpeed`,void 0),d([i({type:Boolean})],C.prototype,`showLabels`,void 0),d([i({type:Boolean})],C.prototype,`tickmarksInside`,void 0),d([i({type:Number})],C.prototype,`tickmarkInterval`,void 0),d([i({type:String})],C.prototype,`priority`,void 0),d([i({type:String})],C.prototype,`needleType`,void 0),d([i({type:Array,attribute:!1})],C.prototype,`speedAdvices`,void 0),d([i({type:String})],C.prototype,`tickmarkStyle`,void 0),d([i({type:Boolean})],C.prototype,`hasReadout`,void 0),d([i({type:String})],C.prototype,`label`,void 0),d([i({type:String})],C.prototype,`unit`,void 0),d([i({type:Number})],C.prototype,`fractionDigits`,void 0),d([i({type:Number,attribute:`face-diameter`})],C.prototype,`faceDiameter`,void 0),C=d([l(`obc-speed-gauge`)],C);export{C as ObcSpeedGauge,S as ObcSpeedGaugeNeedleType};