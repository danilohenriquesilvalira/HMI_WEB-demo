import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,gt as o,ii as s,ri as c,ti as l,xt as u,zn as d}from"./index-h7jRc6dQ.js";import{t as f}from"./setpoint-bundle-Bj5Pr6YT.js";import{i as p,n as m,t as h}from"./radial-frame-DR7_HDPS.js";import{i as g,n as _,t as v}from"./vessel-DneUaK5M.js";import{a as y,i as b,n as x}from"./rot-renderer-Coky8IY5.js";import{l as S}from"./watch-C9TrxvM1.js";import{a as C,n as w,o as T,r as E}from"./center-readout-C1PEBBMY.js";import{a as D,n as O,r as k,t as A}from"./course-arrows-BRAu5LaA.js";var j=function(e){return e.NorthUp=`northUp`,e.HeadingUp=`headingUp`,e.CourseUp=`courseUp`,e}({}),M=function(e){return e.hdg=`hdg`,e.cog=`cog`,e.rot=`rot`,e.wind=`wind`,e.current=`current`,e}({}),N=class extends n{constructor(...e){super(...e),this.heading=0,this.courseOverGround=0,this.headingSetpoint=null,this.atHeadingSetpoint=!1,this.headingSetpointAtZeroDeadband=.5,this.headingSetpointOverride=!1,this.autoAtHeadingSetpoint=!0,this.autoAtHeadingSetpointDeadband=2,this.animateSetpoint=!1,this.touching=!1,this.headingAdvices=[],this.currentWindSpeedKnots=null,this.windFromDirection=null,this.currentSpeed=null,this.currentFromDirection=null,this.vesselImage=v.genericTop,this.centerReadouts=[],this.hdgArrowStyle=O.arrowHead,this.cogArrowStyle=A.arrowHead,this.rotDotAnimationFactor=18,this.rotationsPerMinute=0,this.rotType=y.dots,this.rotPosition=b.innerCircle,this.rotMaxValue=60,this.rotArcExtent=60,this.rotPortStarboard=!1,this.rotAtZeroDeadband=x,this.direction=`northUp`,this.state=d.active,this.priority=t.regular,this.priorityElements=[`hdg`],this.showLabels=!1,this.tickmarksInside=!1,this._headingSp=new f({angularWraparound:!0,onAnimationEnd:()=>this.requestUpdate()}),this._resizeController=new r(this,{}),this._hostSizePinned=!1}willUpdate(e){super.willUpdate(e),this._headingSp.sync({setpoint:this.headingSetpoint??void 0,newSetpoint:this.newHeadingSetpoint,atSetpoint:this.atHeadingSetpoint,touching:this.touching,autoAtSetpoint:this.autoAtHeadingSetpoint,autoAtSetpointDeadband:this.autoAtHeadingSetpointDeadband,setpointAtZeroDeadband:this.headingSetpointAtZeroDeadband,setpointOverride:this.headingSetpointOverride,animateSetpoint:this.animateSetpoint})}disconnectedCallback(){super.disconnectedCallback(),this._headingSp.dispose()}get _effectiveRotDegPerMin(){return this.rateOfTurnDegreesPerMinute??this.rotationsPerMinute}getOutsideDecorPx(){return this.tickmarksInside?0:16+(this.showLabels?16:0)}updated(e){super.updated(e),this._hostSizePinned=h(this,this._frame,this._hostSizePinned)}get angleAdviceRaw(){return this.headingAdvices.map(({minAngle:e,maxAngle:t,hinted:n,type:r})=>({minAngle:e,maxAngle:t,type:r,state:this.heading>=e&&this.heading<=t?o.triggered:n?o.hinted:o.regular}))}priorityFor(e){return(Array.isArray(this.priorityElements)?this.priorityElements:[]).includes(e)?this.priority:t.regular}colorFor(e){return this.priorityFor(e)===t.enhanced?`var(--instrument-enhanced-secondary-color)`:void 0}readoutPriorityFor(e){switch(e){case w.hdg:return this.priorityFor(`hdg`);case w.cog:return this.priorityFor(`cog`);case w.rot:return this.priorityFor(`rot`)}}get hasCenterReadouts(){return this.centerReadouts.length>0}getRotation(){if(this.direction!==`northUp`){if(this.direction===`headingUp`)return-this.heading;if(this.direction===`courseUp`)return-this.courseOverGround}}render(){let t=[{angle:0,type:u.main},{angle:90,type:u.main},{angle:180,type:u.main},{angle:270,type:u.main}],n=m({basePadding:72,labelWidthPx:this.getOutsideDecorPx(),containerPx:p(this),faceDiameter:this.faceDiameter});this._frame=n;let r=n.viewBox;return e`
      <div class="container">
        <obc-watch
          .touching=${this.touching}
          .arcFrame=${n}
          .advices=${this.angleAdviceRaw}
          .tickmarks=${t}
          .state=${this.state}
          .watchCircleType=${S.triple}
          .showLabels=${this.showLabels&&!n.labelsHidden}
          .tickmarksInside=${this.tickmarksInside}
          .crosshairEnabled=${!0}
          .crosshairCenterCutout=${this.hasCenterReadouts}
          .northArrow=${!0}
          .angleSetpoint=${this.headingSetpoint??void 0}
          .newAngleSetpoint=${this.newHeadingSetpoint}
          .atAngleSetpoint=${this._headingSp.computeAtSetpoint(this.heading)}
          .angleSetpointAtZeroDeadband=${this.headingSetpointAtZeroDeadband}
          .setpointOverride=${this.headingSetpointOverride}
          .priority=${this.priority}
          .animateSetpoint=${this.animateSetpoint}
          .vessels=${this.hasCenterReadouts?[]:[{size:_.medium,...g(this.vesselImage,this.vesselImageSrc),transform:`rotate(${this.heading}deg)`}]}
          .windKnots=${this.currentWindSpeedKnots}
          .windFromDirectionDeg=${this.windFromDirection}
          .windColor=${this.colorFor(`wind`)}
          .current=${this.currentSpeed}
          .currentFromDirectionDeg=${this.currentFromDirection}
          .currentColor=${this.colorFor(`current`)}
          .rotation=${this.getRotation()}
          .rotType=${this.rotType}
          .rotPosition=${this.rotPosition}
          .rotStartAngle=${this.heading+(this.getRotation()??0)}
          .rotEndAngle=${this.heading+this._effectiveRotDegPerMin/(this.rotMaxValue||1)*this.rotArcExtent+(this.getRotation()??0)}
          .rotPriority=${this.priorityFor(`rot`)}
          .rotPortStarboard=${this.rotPortStarboard}
          .rotAtZeroDeadband=${this.rotAtZeroDeadband}
          .rateOfTurnDegreesPerMinute=${this.rateOfTurnDegreesPerMinute}
          .rotDotAnimationFactor=${this.rotDotAnimationFactor}
          .rotationsPerMinute=${this.rotationsPerMinute}
        >
        </obc-watch>
        <svg viewBox="${r}">
          ${D(this.hdgArrowStyle,this.heading+(this.getRotation()??0),this.priorityFor(`hdg`))}
          ${k(this.cogArrowStyle,this.courseOverGround+(this.getRotation()??0),this.priorityFor(`cog`))}
        </svg>
        ${this.hasCenterReadouts?e`<div class="center-readout-overlay">
                ${C(T(this.centerReadouts,{heading:this.heading,courseOverGround:this.courseOverGround,rateOfTurnDegreesPerMinute:this.rateOfTurnDegreesPerMinute,priorityFor:e=>this.readoutPriorityFor(e)}))}
              </div>`:a}
      </div>
    `}static{this.styles=[E,l`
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

      :host {
        display: block;
        width: 100%;
        height: 100%;
      }
    `]}};c([i({type:Number})],N.prototype,`heading`,void 0),c([i({type:Number})],N.prototype,`courseOverGround`,void 0),c([i({type:Number})],N.prototype,`headingSetpoint`,void 0),c([i({type:Number})],N.prototype,`newHeadingSetpoint`,void 0),c([i({type:Boolean})],N.prototype,`atHeadingSetpoint`,void 0),c([i({type:Number})],N.prototype,`headingSetpointAtZeroDeadband`,void 0),c([i({type:Boolean})],N.prototype,`headingSetpointOverride`,void 0),c([i({type:Boolean,attribute:!1})],N.prototype,`autoAtHeadingSetpoint`,void 0),c([i({type:Number})],N.prototype,`autoAtHeadingSetpointDeadband`,void 0),c([i({type:Boolean})],N.prototype,`animateSetpoint`,void 0),c([i({type:Boolean})],N.prototype,`touching`,void 0),c([i({type:Array,attribute:!1})],N.prototype,`headingAdvices`,void 0),c([i({type:Number})],N.prototype,`currentWindSpeedKnots`,void 0),c([i({type:Number})],N.prototype,`windFromDirection`,void 0),c([i({type:Number})],N.prototype,`currentSpeed`,void 0),c([i({type:Number})],N.prototype,`currentFromDirection`,void 0),c([i({type:String})],N.prototype,`vesselImage`,void 0),c([i({type:Object,attribute:!1})],N.prototype,`vesselImageSrc`,void 0),c([i({type:Array,attribute:!1})],N.prototype,`centerReadouts`,void 0),c([i({type:String})],N.prototype,`hdgArrowStyle`,void 0),c([i({type:String})],N.prototype,`cogArrowStyle`,void 0),c([i({type:Number})],N.prototype,`rateOfTurnDegreesPerMinute`,void 0),c([i({type:Number})],N.prototype,`rotDotAnimationFactor`,void 0),c([i({type:Number})],N.prototype,`rotationsPerMinute`,void 0),c([i({type:String})],N.prototype,`rotType`,void 0),c([i({type:String})],N.prototype,`rotPosition`,void 0),c([i({type:Number})],N.prototype,`rotMaxValue`,void 0),c([i({type:Number})],N.prototype,`rotArcExtent`,void 0),c([i({type:Boolean})],N.prototype,`rotPortStarboard`,void 0),c([i({type:Number})],N.prototype,`rotAtZeroDeadband`,void 0),c([i({type:String})],N.prototype,`direction`,void 0),c([i({type:String})],N.prototype,`state`,void 0),c([i({type:String})],N.prototype,`priority`,void 0),c([i({type:Array,attribute:!1})],N.prototype,`priorityElements`,void 0),c([i({type:Boolean})],N.prototype,`showLabels`,void 0),c([i({type:Boolean})],N.prototype,`tickmarksInside`,void 0),c([i({type:Number,attribute:`face-diameter`})],N.prototype,`faceDiameter`,void 0),N=c([s(`obc-compass`)],N);export{A as CogArrowStyle,j as CompassDirection,M as CompassPriorityElement,w as CompassReadoutSource,O as HdgArrowStyle,N as ObcCompass,y as RotType};