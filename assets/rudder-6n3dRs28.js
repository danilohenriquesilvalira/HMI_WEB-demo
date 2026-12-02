import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,bt as o,ei as s,gr as c,gt as l,ii as u,jt as d,ni as f,ri as p,ti as m,xt as h,zn as g}from"./index-BM83JqvP.js";import{t as _}from"./arc-frame-DhPjZST-.js";import{a as v,i as y,n as b,r as x,t as S}from"./radial-frame-CqVRMn1c.js";import{l as C,u as w}from"./watch-DEVsfGMK.js";var T=m`* {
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
  display: block;
  /* The element is the cropped canvas, not a square holding one, so the
     aspect comes from the frame each render — the top crop and zoom both move
     it. 448 / 269 is the un-zoomed box (448 wide × 448·(1 − 40%) tall); keep
     in sync with the \`clips\` top in rudder.ts. */
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: 100%;
  aspect-ratio: var(--obc-rudder-aspect, 448 / 269);
}
`,E,D=function(e){return e.Bar=`bar`,e.Needle=`needle`,e}({}),O=class extends d(n){static{E=this}constructor(...e){super(...e),this.angle=0,this.variant=`bar`,this.maxAngle=90,this.showLabels=!1,this.tickmarksInside=!1,this.state=g.active,this.priority=t.regular,this.tickmarkStyle=o.regular,this.advices=[],this.zoomToFitArc=!1,this._radiusOffset=0,this._hostSizePinned=!1,this._resizeController=new r(this,{})}firstUpdated(e){super.firstUpdated(e),v(this._resizeController,this.renderRoot)}updated(e){super.updated(e);let t=this._frame;t&&this.style.setProperty(`--obc-rudder-aspect`,`${t.width} / ${t.height}`),this._hostSizePinned=S(this,this._frame,this._hostSizePinned)}static{this.NEEDLE_INNER_RADIUS=-16.5}static{this.NEEDLE_OUTER_RADIUS=160.65}static{this.NEEDLE_HALF_WIDTH=16.5}_needleIncludeBox(e){if(this.variant!==`needle`)return;let t=c(this.getAngle(this.angle)),n={x:Math.sin(t),y:-Math.cos(t)},r=E.NEEDLE_INNER_RADIUS+e,i=E.NEEDLE_OUTER_RADIUS+e,a=E.NEEDLE_HALF_WIDTH;return{xMin:Math.min(r*n.x,i*n.x)-a,xMax:Math.max(r*n.x,i*n.x)+a,yMin:Math.min(r*n.y,i*n.y)-a,yMax:Math.max(r*n.y,i*n.y)+a}}get _needleTransform(){let e=this._radiusOffset;return e>0?`translate(-256, -256) rotate(${-this.angle} 256 256) translate(0, ${e})`:`translate(-256, -256) rotate(${-this.angle} 256 256)`}getAngle(e){return 180-e}get barColor(){return this.variant===`needle`?this.state===g.loading||this.state===g.off?`var(--instrument-frame-tertiary-color)`:this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`:this.state===g.loading||this.state===g.off?`var(--instrument-frame-tertiary-color)`:this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}renderNeedle(){if(this.variant===`bar`)return a;let e;return e=this.state===g.loading||this.state===g.off?`var(--instrument-frame-tertiary-color)`:this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`,s`
      <path
        transform="${this._needleTransform}"
        d="M260.462 411.447C259.81 416.73 251.933 416.645 251.514 411.191L239.826 259.24C239.618 258.192 239.508 257.109 239.508 256C239.508 255.764 239.514 255.528 239.524 255.294L239.503 255.039L239.462 254.5H239.576C240.334 246.09 247.401 239.5 256.008 239.5C264.615 239.5 271.681 246.09 272.439 254.5H272.542L272.5 255.039L272.488 255.196C272.501 255.462 272.508 255.731 272.508 256C272.508 257.144 272.391 258.261 272.169 259.339L260.487 411.191L260.462 411.447Z"
        fill="${e}"
        stroke="var(--border-silhouette-color)"
      />
    `}render(){let t=Math.max(2,this.maxAngle),n=[{startAngle:180-t,endAngle:180+t,roundInsideCut:!0,roundOutsideCut:!0}],r=[{startAngle:this.getAngle(0),endAngle:this.getAngle(this.angle),fillColor:this.barColor}],i=this.setpoint===void 0?void 0:180-this.setpoint,a=[{angle:180,type:h.primary,text:this.showLabels?`0`:void 0},{angle:180,type:h.zeroLineThick,color:this.barColor},{angle:180-t,type:h.secondary,text:this.showLabels?t.toFixed(0):void 0},{angle:180+t,type:h.secondary,text:this.showLabels?(-t).toFixed(0):void 0}],o=null;t>70?o=45:t>50?o=30:t>40&&(o=22.5),o!==null&&(a.push({angle:180-o,type:h.primary}),a.push({angle:180+o,type:h.primary}));let s=this.advices.map(e=>{let t=180-e.maxAngle,n=180-e.minAngle,r=this.setpoint!==void 0&&this.setpoint>=e.minAngle&&this.setpoint<=e.maxAngle,i;return i=r?l.triggered:e.hinted?l.hinted:l.regular,{minAngle:t,maxAngle:n,type:e.type,state:i}}),c={basePadding:48,labelWidthPx:this.tickmarksInside?0:x(a.map(e=>e.text)),clips:this.zoomToFitArc?void 0:{top:40,bottom:0,left:0,right:0},containerPx:y(this),faceDiameter:this.faceDiameter,zoomToFitArc:this.zoomToFitArc,zoomFit:_.bbox,areas:n,innerRadius:w(C.double)},u=b(c),d=this.zoomToFitArc?this._needleIncludeBox(u.radiusOffset):void 0,f=d?b({...c,zoomIncludeBox:d}):u;this._radiusOffset=f.radiusOffset,this._frame=f;let p=f.labelsHidden?a.map(e=>({...e,text:void 0})):a,m=f.viewBox;return e`
      <div class="container">
        <obc-watch
          .touching=${this.touching}
          .arcFrame=${f}
          .areas=${n}
          .angleSetpoint=${i}
          .newAngleSetpoint=${this.newSetpoint===void 0?void 0:180-this.newSetpoint}
          .atAngleSetpoint=${this.computeAtSetpoint(this.angle)}
          .angleSetpointAtZeroDeadband=${this.setpointAtZeroDeadband}
          .setpointOverride=${this.setpointOverride}
          .animateSetpoint=${this.animateSetpoint}
          .tickmarks=${p}
          .tickmarksInside=${this.tickmarksInside}
          .tickmarkStyle=${this.tickmarkStyle}
          .watchCircleType=${C.double}
          .barAreas=${r}
          .state=${this.state}
          .priority=${this.priority}
          .advices=${s}
        ></obc-watch>
        <svg viewBox="${m}">${this.renderNeedle()}</svg>
      </div>
    `}static{this.styles=f(T)}};p([i({type:Number})],O.prototype,`angle`,void 0),p([i({type:String})],O.prototype,`variant`,void 0),p([i({type:Number})],O.prototype,`maxAngle`,void 0),p([i({type:Boolean})],O.prototype,`showLabels`,void 0),p([i({type:Boolean})],O.prototype,`tickmarksInside`,void 0),p([i({type:String})],O.prototype,`state`,void 0),p([i({type:String})],O.prototype,`priority`,void 0),p([i({type:String})],O.prototype,`tickmarkStyle`,void 0),p([i({type:Array,attribute:!1})],O.prototype,`advices`,void 0),p([i({type:Boolean})],O.prototype,`zoomToFitArc`,void 0),p([i({type:Number,attribute:`face-diameter`})],O.prototype,`faceDiameter`,void 0),O=E=p([u(`obc-rudder`)],O);export{O as ObcRudder,D as ObcRudderVariant};