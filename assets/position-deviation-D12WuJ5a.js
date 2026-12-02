import{$r as e,Bn as t,Xr as n,Y as r,Yr as i,Zr as a,ei as o,ii as s,mr as c,ri as l,ti as u}from"./index-CmsU_36H.js";import{a as d,i as f,n as p}from"./radial-frame-LW_6tWKg.js";import{l as m}from"./watch-CP9pGBhk.js";import{directionIndicator as h,setpointMarker as g}from"./shapes-CL46J-Qf.js";var _=function(e){return e.northUp=`northUp`,e.headingUp=`headingUp`,e}({}),v=function(e){return e.enhanced=`enhanced`,e.regular=`regular`,e.caution=`caution`,e.alarm=`alarm`,e}({}),y=73,b=94,x=112,S=20,C=5.5,w={enhanced:{indication:`var(--instrument-enhanced-secondary-color)`,dot:`var(--instrument-enhanced-primary-color)`,fill:`var(--instrument-enhanced-tertiary-color)`,fillStroke:`var(--instrument-enhanced-primary-color)`},regular:{indication:`var(--instrument-regular-secondary-color)`,dot:`var(--instrument-regular-secondary-color)`,fill:`var(--instrument-regular-tertiary-color)`,fillStroke:`var(--instrument-regular-secondary-color)`},caution:{indication:`var(--instrument-regular-secondary-color)`,dot:`var(--instrument-regular-secondary-color)`,fill:`var(--alert-caution-tint-color)`,fillStroke:`var(--on-caution-active-color)`},alarm:{indication:`var(--instrument-regular-secondary-color)`,dot:`var(--instrument-regular-secondary-color)`,fill:`var(--alert-alarm-tint-color)`,fillStroke:`var(--alert-alarm-color)`}},T=class extends n{constructor(...e){super(...e),this.orientation=`northUp`,this.priority=`regular`,this.heading=0,this.deviation=0,this.setpointBearing=0,this.cautionLimit=15,this.alarmLimit=20,this.hasAlarmLimit=!0,this.showLabels=!0,this._resizeController=new r(this,{})}firstUpdated(e){super.firstUpdated(e),d(this._resizeController,this.renderRoot)}get palette(){return w[this.priority]??w.regular}get watchPriority(){return this.priority===`enhanced`?t.enhanced:t.regular}get safeCautionLimit(){return Number.isFinite(this.cautionLimit)&&this.cautionLimit>0?this.cautionLimit:void 0}get safeAlarmLimit(){return this.hasAlarmLimit&&Number.isFinite(this.alarmLimit)&&this.alarmLimit>0?this.alarmLimit:void 0}get radiusPerUnit(){let e=this.safeAlarmLimit===void 0?this.safeCautionLimit:Math.max(this.safeAlarmLimit,this.safeCautionLimit??0);return(this.safeAlarmLimit===void 0?y:b)/(e??1)}toRadius(e){let t=Number.isFinite(e)?e*this.radiusPerUnit:0;return c(t,0,x)}renderDeviationZone(){let e=this.palette;return o`
      <circle
        cx="0"
        cy="0"
        r=${this.toRadius(this.deviation)}
        fill=${e.fill}
        stroke=${e.fillStroke}
        vector-effect="non-scaling-stroke"
      />
      ${this.safeCautionLimit===void 0?a:o`
            <circle
              cx="0"
              cy="0"
              r=${this.toRadius(this.safeCautionLimit)}
              fill="none"
              stroke="var(--instrument-tick-mark-tertiary-color)"
              stroke-dasharray="2 4"
              vector-effect="non-scaling-stroke"
            />`}
      ${this.safeAlarmLimit===void 0?a:o`
            <circle
              cx="0"
              cy="0"
              r=${this.toRadius(this.safeAlarmLimit)}
              fill="none"
              stroke="var(--instrument-tick-mark-tertiary-color)"
              vector-effect="non-scaling-stroke"
            />`}
    `}renderSetpoint(e){let t=this.palette,n=Math.max(this.toRadius(this.deviation),S);return o`
      <g transform="rotate(${e})">
        <line
          x1="0"
          y1=${-20}
          x2="0"
          y2=${-116}
          stroke=${t.indication}
          stroke-width="2"
        />
        <circle
          cx="0"
          cy=${-n}
          r=${C}
          fill=${t.dot}
          stroke="var(--border-silhouette-color)"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}render(){let t=p({basePadding:72,labelWidthPx:16,containerPx:f(this)}),n=this.orientation===`headingUp`,r=n?-this.heading:void 0,i=r??0,a=this.heading+i,o=this.setpointBearing+i;return e`
      <div class="container">
        <obc-watch
          .arcFrame=${t}
          .watchCircleType=${m.double}
          .crosshairEnabled=${!0}
          .showLabels=${this.showLabels&&!t.labelsHidden}
          .tickmarksInside=${!n}
          .insideLabelsFlush=${!0}
          .northArrow=${!t.labelsHidden}
          .northMarker=${n}
          .rotation=${r}
          .priority=${this.watchPriority}
        ></obc-watch>
        <svg viewBox=${t.viewBox}>
          ${this.renderDeviationZone()}
          ${h(a,this.palette.indication)}
          ${this.renderSetpoint(o)}
          ${g(o,this.palette.indication)}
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
  `}};l([i({type:String})],T.prototype,`orientation`,void 0),l([i({type:String})],T.prototype,`priority`,void 0),l([i({type:Number})],T.prototype,`heading`,void 0),l([i({type:Number})],T.prototype,`deviation`,void 0),l([i({type:Number})],T.prototype,`setpointBearing`,void 0),l([i({type:Number})],T.prototype,`cautionLimit`,void 0),l([i({type:Number})],T.prototype,`alarmLimit`,void 0),l([i({type:Boolean,attribute:!1})],T.prototype,`hasAlarmLimit`,void 0),l([i({type:Boolean,attribute:!1})],T.prototype,`showLabels`,void 0),T=l([s(`obc-position-deviation`)],T);export{T as ObcPositionDeviation,_ as PositionDeviationOrientation,v as PositionDeviationPriority};