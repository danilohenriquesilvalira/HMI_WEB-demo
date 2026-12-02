import{$r as e,Bn as t,Xr as n,Yr as r,bt as i,ei as a,gt as o,ii as s,ni as c,ri as l,ti as u,xt as d,zn as f}from"./index-CmsU_36H.js";import{t as p}from"./setpoint-bundle-EhUHwv7g.js";import{l as m}from"./watch-CP9pGBhk.js";import{SailType as h,sailTypeImages as g}from"./sail-type-DDHIQWp8.js";import{renderForceBar as _}from"./force-bar-PAIcwsE1.js";var v=u`* {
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
`;function y(e){let t=e%360;return t>=0?t:t+360}var b=function(e){return e.sail=`sail`,e.forceBar=`forceBar`,e.wind=`wind`,e}({}),x=class extends n{constructor(...e){super(...e),this.forceAngle=0,this.sailAngle=0,this.atSailAngleSetpoint=!1,this.autoAtSailAngleSetpoint=!0,this.autoAtSailAngleSetpointDeadband=2,this.sailAngleSetpointAtZeroDeadband=.5,this.sailAngleSetpointOverride=!1,this.animateSetpoint=!1,this.touching=!1,this.force=0,this.maxForce=100,this.sailType=h.rotorSail,this.state=f.active,this.priority=t.regular,this.priorityElements=[`sail`],this.showLabels=!1,this.tickmarksInside=!1,this.tickmarkStyle=i.regular,this.currentWindSpeedKnots=null,this.currentWindFromDirection=null,this.sailAngleAdvices=[],this._forceBarMaskId=`wp-fb-${Math.random().toString(36).slice(2,9)}`,this._sailAngleSp=new p({angularWraparound:!0,onAnimationEnd:()=>this.requestUpdate()})}willUpdate(e){super.willUpdate(e),this._sailAngleSp.sync({setpoint:this.sailAngleSetpoint,newSetpoint:this.newSailAngleSetpoint,atSetpoint:this.atSailAngleSetpoint,touching:this.touching,autoAtSetpoint:this.autoAtSailAngleSetpoint,autoAtSetpointDeadband:this.autoAtSailAngleSetpointDeadband,setpointAtZeroDeadband:this.sailAngleSetpointAtZeroDeadband,setpointOverride:this.sailAngleSetpointOverride,animateSetpoint:this.animateSetpoint})}disconnectedCallback(){super.disconnectedCallback(),this._sailAngleSp.dispose()}priorityFor(e){return(Array.isArray(this.priorityElements)?this.priorityElements:[]).includes(e)?this.priority:t.regular}colorFor(e){return this.priorityFor(e)===t.enhanced?`var(--instrument-enhanced-secondary-color)`:void 0}getPadding(){return this.currentWindSpeedKnots!=null&&this.currentWindFromDirection!=null?72:this.showLabels&&!this.tickmarksInside?60:24}get angleAdviceRaw(){return this.sailAngleAdvices.map(e=>{let t=this.sailAngleSetpoint!==void 0&&y(this.sailAngleSetpoint-e.minAngle)<=y(e.maxAngle-e.minAngle),n;return n=t?o.triggered:e.hinted?o.hinted:o.regular,{minAngle:e.minAngle,maxAngle:e.maxAngle,type:e.type,state:n}})}getTickmarks(){let e=[],t=e=>{if(this.showLabels)return e<=180?`${e}`:`${e-360}`};e.push({angle:0,type:d.zeroLine,text:this.showLabels?`0`:void 0});for(let n of[90,180,270])e.push({angle:n,type:d.primary,text:t(n)});return e}renderSailImage(){let e=g[this.sailType];if(!e)return a``;let n=this.priorityFor(`sail`)===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`,r=e.cx??e.width/2,i=e.cy??e.height/2;return a`
      <g style="transform: rotate(${this.sailAngle}deg)">
        <g style="transform: scale(${.95}) translate(${-r}px, ${-i}px)">
          ${e.svg}
        </g>
        <path transform="translate(-15 ${-155})"
          d="M0.707007 14.2929L14.9999 0L29.2928 14.2929C29.9228 14.9229 29.4766 16 28.5857 16H1.41412C0.523211 16 0.0770419 14.9229 0.707007 14.2929Z"
          fill="${n}" vector-effect="non-scaling-stroke"/>
      </g>
    `}render(){let t=this.getTickmarks(),n=this.getPadding(),r=(176+n)*2,i=`-${r/2} -${r/2} ${r} ${r}`;return e`
      <div class="container">
        <obc-watch
          .touching=${this.touching}
          .padding=${n}
          .tickmarks=${t}
          .state=${this.state}
          .priority=${this.priority}
          .angleSetpoint=${this.sailAngleSetpoint}
          .newAngleSetpoint=${this.newSailAngleSetpoint}
          .atAngleSetpoint=${this._sailAngleSp.computeAtSetpoint(this.sailAngle)}
          .angleSetpointAtZeroDeadband=${this.sailAngleSetpointAtZeroDeadband}
          .setpointOverride=${this.sailAngleSetpointOverride}
          .animateSetpoint=${this.animateSetpoint}
          .tickmarksInside=${this.tickmarksInside}
          .tickmarkStyle=${this.tickmarkStyle}
          .watchCircleType=${m.single}
          .advices=${this.angleAdviceRaw}
          .windKnots=${this.currentWindSpeedKnots}
          .windFromDirectionDeg=${this.currentWindFromDirection}
          .windColor=${this.colorFor(`wind`)}
        ></obc-watch>
        <svg viewBox="${i}" xmlns="http://www.w3.org/2000/svg">
          ${this.renderSailImage()}
        </svg>
        <svg viewBox="${i}" xmlns="http://www.w3.org/2000/svg">
          <g style="transform: rotate(${this.forceAngle}deg) scale(0.965)">
            <g transform="translate(-256, -256)">
              ${_(this.force,this.maxForce,this.state,this.priorityFor(`forceBar`),this._forceBarMaskId)}
            </g>
          </g>
        </svg>
      </div>
    `}static{this.styles=c(v)}};l([r({type:Number})],x.prototype,`forceAngle`,void 0),l([r({type:Number})],x.prototype,`sailAngle`,void 0),l([r({type:Number})],x.prototype,`sailAngleSetpoint`,void 0),l([r({type:Number})],x.prototype,`newSailAngleSetpoint`,void 0),l([r({type:Boolean})],x.prototype,`atSailAngleSetpoint`,void 0),l([r({type:Boolean,attribute:!1})],x.prototype,`autoAtSailAngleSetpoint`,void 0),l([r({type:Number})],x.prototype,`autoAtSailAngleSetpointDeadband`,void 0),l([r({type:Number})],x.prototype,`sailAngleSetpointAtZeroDeadband`,void 0),l([r({type:Boolean})],x.prototype,`sailAngleSetpointOverride`,void 0),l([r({type:Boolean})],x.prototype,`animateSetpoint`,void 0),l([r({type:Boolean})],x.prototype,`touching`,void 0),l([r({type:Number})],x.prototype,`force`,void 0),l([r({type:Number})],x.prototype,`maxForce`,void 0),l([r({type:String})],x.prototype,`sailType`,void 0),l([r({type:String})],x.prototype,`state`,void 0),l([r({type:String})],x.prototype,`priority`,void 0),l([r({type:Array,attribute:!1})],x.prototype,`priorityElements`,void 0),l([r({type:Boolean})],x.prototype,`showLabels`,void 0),l([r({type:Boolean})],x.prototype,`tickmarksInside`,void 0),l([r({type:String})],x.prototype,`tickmarkStyle`,void 0),l([r({type:Number})],x.prototype,`currentWindSpeedKnots`,void 0),l([r({type:Number})],x.prototype,`currentWindFromDirection`,void 0),l([r({type:Array,attribute:!1})],x.prototype,`sailAngleAdvices`,void 0),x=l([s(`obc-wind-propulsion`)],x);export{x as ObcWindPropulsion,b as WindPropulsionPriorityElement};