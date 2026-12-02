import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,bt as a,gt as o,ii as s,ni as c,ri as l,ti as u,xt as d,zn as f}from"./index-BM83JqvP.js";import{t as p}from"./setpoint-bundle-DFQVIfq1.js";import{a as m,i as h,n as g,r as _,t as v}from"./radial-frame-CqVRMn1c.js";import"./watch-DEVsfGMK.js";import{t as y}from"./propeller-B6u70C4m.js";import{i as b}from"./thruster-Br8FdYLU.js";var x=u`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.container {
  display: block;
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
`;function S(e){let t=e%360;return t>=0?t:t+360}var C=class extends n{constructor(...e){super(...e),this._thrustSetpointId=`azimuth-thrust-sp-${Math.random().toString(36).slice(2,9)}`,this.angle=0,this.atAngleSetpoint=!1,this.angleSetpointAtZeroDeadband=.5,this.angleSetpointOverride=!1,this.touching=!1,this.autoAtAngleSetpoint=!0,this.autoAtAngleSetpointDeadband=2,this.animateSetpoint=!1,this.primaryTickmarkInterval=90,this.secondaryTickmarkInterval=void 0,this.tertiaryTickmarkInterval=void 0,this.showLabels=!1,this.tickmarksInside=!1,this.thrust=0,this.atThrustSetpoint=!1,this.thrustSetpointAtZeroDeadband=.1,this.thrustSetpointOverride=!1,this.autoAtThrustSetpoint=!0,this.autoAtThrustSetpointDeadband=1,this.state=f.active,this.priority=t.regular,this._angleSp=new p({angularWraparound:!0,onAnimationEnd:()=>this.requestUpdate()}),this._thrustSp=new p({defaultDeadband:1,defaultZeroDeadband:.1,onAnimationEnd:()=>this.requestUpdate()}),this.loading=0,this.hasLabelSpacer=!0,this.angleAdvices=[],this.thrustAdvices=[],this.singleDirection=!1,this.topPropeller=y.none,this.bottomPropeller=y.none,this.tickmarkStyle=a.regular,this.starboardPortIndicator=!1,this._hostSizePinned=!1,this._resizeController=new r(this,{})}willUpdate(e){super.willUpdate(e),this._angleSp.sync({setpoint:this.angleSetpoint,newSetpoint:this.newAngleSetpoint,atSetpoint:this.atAngleSetpoint,touching:this.touching,autoAtSetpoint:this.autoAtAngleSetpoint,autoAtSetpointDeadband:this.autoAtAngleSetpointDeadband,setpointAtZeroDeadband:this.angleSetpointAtZeroDeadband,setpointOverride:this.angleSetpointOverride,animateSetpoint:this.animateSetpoint}),this._thrustSp.sync({setpoint:this.thrustSetpoint,newSetpoint:this.newThrustSetpoint,touching:this.touching,atSetpoint:this.atThrustSetpoint,autoAtSetpoint:this.autoAtThrustSetpoint,autoAtSetpointDeadband:this.autoAtThrustSetpointDeadband,setpointAtZeroDeadband:this.thrustSetpointAtZeroDeadband,setpointOverride:this.thrustSetpointOverride,animateSetpoint:this.animateSetpoint})}firstUpdated(e){super.firstUpdated(e),m(this._resizeController,this.renderRoot)}updated(e){super.updated(e),this._hostSizePinned=v(this,this._frame,this._hostSizePinned)}get angleAdviceRaw(){return this.angleAdvices.map(e=>{let t=this.angleSetpoint!==void 0&&S(this.angleSetpoint-e.minAngle)<180&&S(this.angleSetpoint-e.maxAngle)>180,n;return n=t?o.triggered:e.hinted?o.hinted:o.regular,{minAngle:e.minAngle,maxAngle:e.maxAngle,type:e.type,state:n}})}getTickmarks(){let e=[],t=[],n=e=>{if(this.showLabels)return e<=180?`${e}`:`${e-360}`};e.push({angle:0,type:d.zeroLine,text:this.showLabels?`0`:void 0}),t.push(0);let r=this.primaryTickmarkInterval;if(r!==void 0&&r>0&&Number.isFinite(r))for(let i=r;i<360;i+=r)t.includes(i)||(e.push({angle:i,type:d.primary,text:n(i)}),t.push(i));let i=this.secondaryTickmarkInterval;if(i!==void 0&&i>0&&Number.isFinite(i))for(let n=0;n<360;n+=i)t.includes(n)||(e.push({angle:n,type:d.secondary}),t.push(n));let a=this.tertiaryTickmarkInterval;if(a!==void 0&&a>0&&Number.isFinite(a))for(let n=0;n<360;n+=a)t.includes(n)||(e.push({angle:n,type:d.tertiary}),t.push(n));return e}render(){let t=this.angle,n=this.getTickmarks(),r=g({basePadding:this.hasLabelSpacer?24:16,labelWidthPx:this.hasLabelSpacer&&!this.tickmarksInside?_(n.map(e=>e.text)):0,containerPx:h(this),faceDiameter:this.faceDiameter});this._frame=r;let i=r.labelsHidden?n.map(e=>({...e,text:void 0})):n,a=r.viewBox;return e`
      <div class="container">
        <obc-watch
          .touching=${this.touching}
          .arcFrame=${r}
          .tickmarks=${i}
          .state=${this.state}
          .priority=${this.priority}
          .angleSetpoint=${this.angleSetpoint}
          .newAngleSetpoint=${this.newAngleSetpoint}
          .atAngleSetpoint=${this._angleSp.computeAtSetpoint(this.angle)}
          .angleSetpointAtZeroDeadband=${this.angleSetpointAtZeroDeadband}
          .setpointOverride=${this.angleSetpointOverride}
          .animateSetpoint=${this.animateSetpoint}
          .tickmarksInside=${this.tickmarksInside}
          .tickmarkStyle=${this.tickmarkStyle}
          .advices=${this.angleAdviceRaw}
          .starboardPortIndicator=${this.starboardPortIndicator}
        ></obc-watch>
        <svg viewBox=${a} xmlns="http://www.w3.org/2000/svg">
          <g transform="rotate(${t})">
            ${b(this.thrust,this.thrustSetpoint,this.state,this.priority,{atSetpoint:this.atThrustSetpoint,singleSided:!0,singleDirection:!1,singleDirectionHalfSize:this.singleDirection,tunnel:!1,autoAtSetpoint:this.autoAtThrustSetpoint,autoAtSetpointDeadband:this.autoAtThrustSetpointDeadband,setpointAtZeroDeadband:this.thrustSetpointAtZeroDeadband,touching:this.touching,advices:this.thrustAdvices,topPropeller:this.topPropeller,bottomPropeller:this.bottomPropeller,narrow:!0,newSetpoint:this.newThrustSetpoint,setpointId:this._thrustSetpointId,animateSetpoint:this.animateSetpoint,departingNewSetpoint:this._thrustSp.departingNewSetpoint,setpointOverride:this.thrustSetpointOverride})}
          </g>
        </svg>
      </div>
    `}static{this.styles=c(x)}disconnectedCallback(){super.disconnectedCallback(),this._angleSp.dispose(),this._thrustSp.dispose()}};l([i({type:Number})],C.prototype,`angle`,void 0),l([i({type:Number})],C.prototype,`angleSetpoint`,void 0),l([i({type:Number})],C.prototype,`newAngleSetpoint`,void 0),l([i({type:Boolean})],C.prototype,`atAngleSetpoint`,void 0),l([i({type:Number})],C.prototype,`angleSetpointAtZeroDeadband`,void 0),l([i({type:Boolean})],C.prototype,`angleSetpointOverride`,void 0),l([i({type:Boolean})],C.prototype,`touching`,void 0),l([i({type:Boolean,attribute:!1})],C.prototype,`autoAtAngleSetpoint`,void 0),l([i({type:Number})],C.prototype,`autoAtAngleSetpointDeadband`,void 0),l([i({type:Boolean})],C.prototype,`animateSetpoint`,void 0),l([i({type:Number})],C.prototype,`primaryTickmarkInterval`,void 0),l([i({type:Number})],C.prototype,`secondaryTickmarkInterval`,void 0),l([i({type:Number})],C.prototype,`tertiaryTickmarkInterval`,void 0),l([i({type:Boolean})],C.prototype,`showLabels`,void 0),l([i({type:Boolean})],C.prototype,`tickmarksInside`,void 0),l([i({type:Number})],C.prototype,`thrust`,void 0),l([i({type:Number})],C.prototype,`thrustSetpoint`,void 0),l([i({type:Number})],C.prototype,`newThrustSetpoint`,void 0),l([i({type:Boolean})],C.prototype,`atThrustSetpoint`,void 0),l([i({type:Number})],C.prototype,`thrustSetpointAtZeroDeadband`,void 0),l([i({type:Boolean})],C.prototype,`thrustSetpointOverride`,void 0),l([i({type:Boolean,attribute:!1})],C.prototype,`autoAtThrustSetpoint`,void 0),l([i({type:Number})],C.prototype,`autoAtThrustSetpointDeadband`,void 0),l([i({type:String})],C.prototype,`state`,void 0),l([i({type:String})],C.prototype,`priority`,void 0),l([i({type:Number})],C.prototype,`loading`,void 0),l([i({type:Boolean,attribute:!1})],C.prototype,`hasLabelSpacer`,void 0),l([i({type:Array,attribute:!1})],C.prototype,`angleAdvices`,void 0),l([i({type:Array,attribute:!1})],C.prototype,`thrustAdvices`,void 0),l([i({type:Boolean})],C.prototype,`singleDirection`,void 0),l([i({type:String})],C.prototype,`topPropeller`,void 0),l([i({type:String})],C.prototype,`bottomPropeller`,void 0),l([i({type:String})],C.prototype,`tickmarkStyle`,void 0),l([i({type:Boolean})],C.prototype,`starboardPortIndicator`,void 0),l([i({type:Number,attribute:`face-diameter`})],C.prototype,`faceDiameter`,void 0),C=l([s(`obc-azimuth-thruster`)],C);export{C as ObcAzimuthThruster};