import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,gt as o,ii as s,ri as c,ti as l,xt as u}from"./index-thUkKZhw.js";import{t as d}from"./setpoint-bundle-p_ASK4BY.js";import{i as f,n as p,t as m}from"./radial-frame-Dfa5JS8U.js";import{i as h,n as g,t as _}from"./vessel-DzIJbdLQ.js";import{l as v}from"./watch-DxpSvAYu.js";import{a as y,n as b,o as x,r as S}from"./center-readout-CqumtVKA.js";import{a as C,n as w,r as T,t as E}from"./course-arrows-BG_DKtCw.js";var D=function(e){return e.NorthUp=`northUp`,e.HeadingUp=`headingUp`,e.CourseUp=`courseUp`,e}({}),O=function(e){return e.hdg=`hdg`,e.cog=`cog`,e}({}),k=class extends n{constructor(...e){super(...e),this.heading=0,this.courseOverGround=0,this.headingSetpoint=null,this.atHeadingSetpoint=!1,this.headingSetpointAtZeroDeadband=.5,this.headingSetpointOverride=!1,this.autoAtHeadingSetpoint=!0,this.autoAtHeadingSetpointDeadband=2,this.animateSetpoint=!1,this.touching=!1,this.headingAdvices=[],this.direction=`northUp`,this.priority=t.regular,this.priorityElements=[`hdg`],this.centerReadouts=[],this.hdgArrowStyle=w.needle,this.cogArrowStyle=E.needle,this.showLabels=!1,this.tickmarksInside=!1,this._headingSp=new d({angularWraparound:!0,onAnimationEnd:()=>this.requestUpdate()}),this._resizeController=new r(this,{}),this._hostSizePinned=!1}willUpdate(e){super.willUpdate(e),this._headingSp.sync({setpoint:this.headingSetpoint??void 0,newSetpoint:this.newHeadingSetpoint,atSetpoint:this.atHeadingSetpoint,touching:this.touching,autoAtSetpoint:this.autoAtHeadingSetpoint,autoAtSetpointDeadband:this.autoAtHeadingSetpointDeadband,setpointAtZeroDeadband:this.headingSetpointAtZeroDeadband,setpointOverride:this.headingSetpointOverride,animateSetpoint:this.animateSetpoint})}disconnectedCallback(){super.disconnectedCallback(),this._headingSp.dispose()}getOutsideDecorPx(){return this.tickmarksInside?0:16+(this.showLabels?16:0)}updated(e){super.updated(e),this._hostSizePinned=m(this,this._frame,this._hostSizePinned)}get angleAdviceRaw(){return this.headingAdvices.map(({minAngle:e,maxAngle:t,hinted:n,type:r})=>({minAngle:e,maxAngle:t,type:r,state:this.heading>=e&&this.heading<=t?o.triggered:n?o.hinted:o.regular}))}priorityFor(e){return(Array.isArray(this.priorityElements)?this.priorityElements:[]).includes(e)?this.priority:t.regular}readoutPriorityFor(e){return e===b.hdg?this.priorityFor(`hdg`):e===b.cog?this.priorityFor(`cog`):t.regular}get hasCenterReadouts(){return this.centerReadouts.length>0}get hasVessel(){return this.vesselImage!==void 0||!!this.vesselImageSrc}get watchCircleType(){return this.hasVessel||this.hasCenterReadouts?v.double:v.single}getRotation(){if(this.direction!==`northUp`){if(this.direction===`headingUp`)return-this.heading;if(this.direction===`courseUp`)return-this.courseOverGround}}render(){let t=[{angle:0,type:u.main},{angle:90,type:u.main},{angle:180,type:u.main},{angle:270,type:u.main}],n=p({basePadding:72,labelWidthPx:this.getOutsideDecorPx(),containerPx:f(this),faceDiameter:this.faceDiameter});this._frame=n;let r=n.viewBox;return e`
      <div class="container">
        <obc-watch
          .touching=${this.touching}
          .arcFrame=${n}
          .advices=${this.angleAdviceRaw}
          .tickmarks=${t}
          .watchCircleType=${this.watchCircleType}
          .vessels=${this.hasVessel&&!this.hasCenterReadouts?[{size:g.medium,...h(this.vesselImage??_.genericTop,this.vesselImageSrc),transform:`rotate(${this.heading}deg)`}]:[]}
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
          .rotation=${this.getRotation()}
        >
        </obc-watch>
        <svg viewBox="${r}">
          ${C(this.hdgArrowStyle,this.heading+(this.getRotation()??0),this.priorityFor(`hdg`))}
          ${T(this.cogArrowStyle,this.courseOverGround+(this.getRotation()??0),this.priorityFor(`cog`))}
        </svg>
        ${this.hasCenterReadouts?e`<div class="center-readout-overlay">
                ${y(x(this.centerReadouts,{heading:this.heading,courseOverGround:this.courseOverGround,priorityFor:e=>this.readoutPriorityFor(e)}))}
              </div>`:a}
      </div>
    `}static{this.styles=[S,l`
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
    `]}};c([i({type:Number})],k.prototype,`heading`,void 0),c([i({type:Number})],k.prototype,`courseOverGround`,void 0),c([i({type:Number})],k.prototype,`headingSetpoint`,void 0),c([i({type:Number})],k.prototype,`newHeadingSetpoint`,void 0),c([i({type:Boolean})],k.prototype,`atHeadingSetpoint`,void 0),c([i({type:Number})],k.prototype,`headingSetpointAtZeroDeadband`,void 0),c([i({type:Boolean})],k.prototype,`headingSetpointOverride`,void 0),c([i({type:Boolean,attribute:!1})],k.prototype,`autoAtHeadingSetpoint`,void 0),c([i({type:Number})],k.prototype,`autoAtHeadingSetpointDeadband`,void 0),c([i({type:Boolean})],k.prototype,`animateSetpoint`,void 0),c([i({type:Boolean})],k.prototype,`touching`,void 0),c([i({type:Array,attribute:!1})],k.prototype,`headingAdvices`,void 0),c([i({type:String})],k.prototype,`direction`,void 0),c([i({type:String})],k.prototype,`priority`,void 0),c([i({type:Array,attribute:!1})],k.prototype,`priorityElements`,void 0),c([i({type:String})],k.prototype,`vesselImage`,void 0),c([i({type:Object,attribute:!1})],k.prototype,`vesselImageSrc`,void 0),c([i({type:Array,attribute:!1})],k.prototype,`centerReadouts`,void 0),c([i({type:String})],k.prototype,`hdgArrowStyle`,void 0),c([i({type:String})],k.prototype,`cogArrowStyle`,void 0),c([i({type:Boolean})],k.prototype,`showLabels`,void 0),c([i({type:Boolean})],k.prototype,`tickmarksInside`,void 0),c([i({type:Number,attribute:`face-diameter`})],k.prototype,`faceDiameter`,void 0),k=c([s(`obc-heading`)],k);export{E as CogArrowStyle,D as CompassDirection,b as CompassReadoutSource,w as HdgArrowStyle,O as HeadingPriorityElement,k as ObcHeading};