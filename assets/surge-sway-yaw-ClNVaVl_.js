import{$r as e,Bn as t,Dn as n,Mn as r,On as i,Xr as a,Y as o,Yr as s,Zr as c,ei as l,fn as u,ii as d,mr as f,pn as p,ri as m,ti as h,wn as g,xt as _,zn as v}from"./index-thUkKZhw.js";import{t as y}from"./setpoint-bundle-p_ASK4BY.js";import{a as b,i as x,n as S,r as C,t as w}from"./radial-frame-Dfa5JS8U.js";import{l as T,u as E}from"./watch-DxpSvAYu.js";import{a as D,s as O}from"./advice-Be-fM8zy.js";var k=function(e){return e.input=`input`,e.inputOutput=`input-output`,e}({}),A=152,j=24,M=16,N=48,P=24,F=24,I=96,L=8,R=.1,z=720;function B(e){return Number.isFinite(e)?f(e,-100,100):0}function V(e){return Number.isFinite(e)?f(e,-180,180):0}var H=class extends a{constructor(...e){super(...e),this._idPrefix=`ssy-${Math.random().toString(36).slice(2,9)}`,this.type=`input`,this.surge=0,this.sway=0,this.yaw=0,this.atSurgeSetpoint=!1,this.surgeSetpointAtZeroDeadband=.1,this.surgeSetpointOverride=!1,this.autoAtSurgeSetpoint=!0,this.autoAtSurgeSetpointDeadband=1,this.atSwaySetpoint=!1,this.swaySetpointAtZeroDeadband=.1,this.swaySetpointOverride=!1,this.autoAtSwaySetpoint=!0,this.autoAtSwaySetpointDeadband=1,this.atYawSetpoint=!1,this.yawSetpointAtZeroDeadband=.5,this.yawSetpointOverride=!1,this.autoAtYawSetpoint=!0,this.autoAtYawSetpointDeadband=2,this.touching=!1,this.animateSetpoint=!1,this.primaryTickmarkInterval=45,this.secondaryTickmarkInterval=15,this.tertiaryTickmarkInterval=5,this.showLabels=!1,this.state=v.active,this.priority=t.regular,this._surgeSp=new y({defaultDeadband:1,defaultZeroDeadband:.1,onAnimationEnd:()=>this.requestUpdate()}),this._swaySp=new y({defaultDeadband:1,defaultZeroDeadband:.1,onAnimationEnd:()=>this.requestUpdate()}),this._yawSp=new y({angularWraparound:!0,onAnimationEnd:()=>this.requestUpdate()}),this._hostSizePinned=!1,this._resizeController=new o(this,{})}firstUpdated(e){super.firstUpdated(e),b(this._resizeController,this.renderRoot)}willUpdate(e){super.willUpdate(e),this._surgeSp.sync({setpoint:this.surgeSetpoint,newSetpoint:this.newSurgeSetpoint,atSetpoint:this.atSurgeSetpoint,touching:this.touching,autoAtSetpoint:this.autoAtSurgeSetpoint,autoAtSetpointDeadband:this.autoAtSurgeSetpointDeadband,setpointAtZeroDeadband:this.surgeSetpointAtZeroDeadband,setpointOverride:this.surgeSetpointOverride,animateSetpoint:this.animateSetpoint}),this._swaySp.sync({setpoint:this.swaySetpoint,newSetpoint:this.newSwaySetpoint,atSetpoint:this.atSwaySetpoint,touching:this.touching,autoAtSetpoint:this.autoAtSwaySetpoint,autoAtSetpointDeadband:this.autoAtSwaySetpointDeadband,setpointAtZeroDeadband:this.swaySetpointAtZeroDeadband,setpointOverride:this.swaySetpointOverride,animateSetpoint:this.animateSetpoint}),this._yawSp.sync({setpoint:this.yawSetpoint,newSetpoint:this.newYawSetpoint,atSetpoint:this.atYawSetpoint,touching:this.touching,autoAtSetpoint:this.autoAtYawSetpoint,autoAtSetpointDeadband:this.autoAtYawSetpointDeadband,setpointAtZeroDeadband:this.yawSetpointAtZeroDeadband,setpointOverride:this.yawSetpointOverride,animateSetpoint:this.animateSetpoint})}updated(e){super.updated(e),this._hostSizePinned=w(this,this._frame,this._hostSizePinned)}disconnectedCallback(){super.disconnectedCallback(),this._surgeSp.dispose(),this._swaySp.dispose(),this._yawSp.dispose()}get isInputOutput(){return this.type===`input-output`}get isActive(){return this.state===v.active}get isEnhanced(){return this.priority===t.enhanced}get barFillColor(){return this.isEnhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}get arcFillColor(){return this.isEnhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}getTickmarks(){let e=[],t=[],n=e=>{if(this.showLabels)return e<=180?`${e}`:`${e-360}`};for(let r of[0,90,180,270])e.push({angle:r,type:_.main,text:n(r)}),t.push(r);let r=(r,i,a=!1)=>{if(!(r===void 0||r<=0||!Number.isFinite(r))&&!(360/r>z))for(let o=r;o<360;o+=r)t.includes(o)||(e.push({angle:o,type:i,text:a?n(o):void 0}),t.push(o))};return r(this.primaryTickmarkInterval,_.primary,!0),r(this.secondaryTickmarkInterval,_.secondary),r(this.tertiaryTickmarkInterval,_.tertiary),e}getBarAreas(){if(!this.isInputOutput||!this.isActive)return[];let e=V(this.yaw);return Math.abs(e)<R?[]:[{startAngle:Math.min(0,e),endAngle:Math.max(0,e),fillColor:this.arcFillColor,innerRadius:E(T.doubleThin)}]}axisColumns(e,t){let n=`var(--instrument-frame-primary-color)`,r={hideContainer:!1,off:this.state===v.off,priority:this.priority,hideTrack:!0};if(!this.isInputOutput){let e=O({height:304,width:j,scaleWidth:M,minValue:-100,maxValue:100},[],void 0,{container:n},{...r,maskId:`${this._idPrefix}-${t}`},{mainTickmarks:[0],secondaryTickmarkInterval:D(304,100,L)},[]);return l`<g>${e}</g>`}let i=D(192,100,L),a=B(e),o=this.isActive&&Math.abs(a)>R,s=o&&a>0?[{min:0,max:a,fill:this.barFillColor}]:[],c=o&&a<0?[{min:a,max:0,fill:this.barFillColor}]:[],u={height:I,width:N,scaleWidth:P},d={mainTickmarks:[],secondaryTickmarkInterval:i},f=O({...u,minValue:0,maxValue:100},s,void 0,{container:n},{...r,maskId:`${this._idPrefix}-${t}-fore`},d,[]),p=O({...u,minValue:-100,maxValue:0},c,void 0,{container:n},{...r,maskId:`${this._idPrefix}-${t}-aft`},d,[]);return l`
      <g transform="translate(0 ${-72})">${f}</g>
      <g transform="translate(0 ${72})">${p}</g>
    `}scalePos(e){let t=B(e);return this.isInputOutput?(t<0?-1:1)*(F+Math.abs(t)/100*I):t/100*A}get laneEdge(){return this.isInputOutput?N/2:j/2}renderLinearSetpoint(e,t,a,o){let s=e.setpoint;if(s===void 0)return c;let{visualState:d,colorMode:f,disabled:m,hasNewSetpoint:h}=n({state:this.state,priority:this.priority,atSetpoint:e.computeAtSetpoint(t),angleSetpoint:s,setpointAtZeroDeadband:e.setpointAtZeroDeadband,newAngleSetpoint:e.newSetpoint,touching:this.touching,setpointOverride:e.setpointOverride}),_=r(d),v=h?.75:1,y=i({visualState:d,colorMode:f,disabled:m,id:a}),b=o(this.scalePos(s),_),x=this.animateSetpoint?l`
        <g style="transform: ${b}; opacity: ${v}; transition: transform var(${u}, ${p}) ease-out, opacity var(${u}, ${p}) ease-out;">
          ${y}
        </g>
      `:l`
        <g style="transform: ${b}" opacity=${v}>
          ${y}
        </g>
      `,S=e.departingNewSetpoint!==void 0;if(h||S){let t=h?e.newSetpoint:e.departingNewSetpoint,n=+!!h,s=r(g.focus),c=i({visualState:g.focus,colorMode:f,disabled:!1,id:`${a}-new`}),d=o(this.scalePos(t),s),m=this.animateSetpoint?`transition: opacity var(${u}, ${p}) ease-out;`:``;return l`
        ${x}
        <g style="transform: ${d}; opacity: ${n}; ${m}">
          ${c}
        </g>
      `}return x}renderLinearSetpoints(){let e=this.laneEdge,t=this.renderLinearSetpoint(this._surgeSp,B(this.surge),`${this._idPrefix}-surge-sp`,(t,n)=>`translate(${e+n}px, ${-t}px) rotate(90deg)`),n=this.renderLinearSetpoint(this._swaySp,B(this.sway),`${this._idPrefix}-sway-sp`,(t,n)=>`translate(${t}px, ${-(e+n)}px)`);return l`${t}${n}`}render(){let t=this.getTickmarks(),n=S({basePadding:24,labelWidthPx:this.showLabels?C(t.map(e=>e.text)):0,containerPx:x(this),faceDiameter:this.faceDiameter});this._frame=n;let r=n.labelsHidden?t.map(e=>({...e,text:void 0})):t;return e`
      <div class="container">
        <obc-watch
          .arcFrame=${n}
          .watchCircleType=${this.isInputOutput?T.doubleThin:T.single}
          .tickmarks=${r}
          .crosshairEnabled=${!0}
          .state=${this.state}
          .priority=${this.priority}
          .barAreas=${this.getBarAreas()}
          .angleSetpoint=${this.yawSetpoint}
          .newAngleSetpoint=${this.newYawSetpoint}
          .atAngleSetpoint=${this._yawSp.computeAtSetpoint(V(this.yaw))}
          .angleSetpointAtZeroDeadband=${this.yawSetpointAtZeroDeadband}
          .setpointOverride=${this.yawSetpointOverride}
          .touching=${this.touching}
          .animateSetpoint=${this.animateSetpoint}
        ></obc-watch>
        <svg viewBox=${n.viewBox}>
          <g>${this.axisColumns(this.surge,`surge`)}</g>
          <g transform="scale(1,-1) rotate(90)">
            ${this.axisColumns(this.sway,`sway`)}
          </g>
          ${this.renderLinearSetpoints()}
        </svg>
      </div>
    `}static{this.styles=h`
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
  `}};m([s({type:String})],H.prototype,`type`,void 0),m([s({type:Number})],H.prototype,`surge`,void 0),m([s({type:Number})],H.prototype,`sway`,void 0),m([s({type:Number})],H.prototype,`yaw`,void 0),m([s({type:Number})],H.prototype,`surgeSetpoint`,void 0),m([s({type:Number})],H.prototype,`newSurgeSetpoint`,void 0),m([s({type:Boolean})],H.prototype,`atSurgeSetpoint`,void 0),m([s({type:Number})],H.prototype,`surgeSetpointAtZeroDeadband`,void 0),m([s({type:Boolean})],H.prototype,`surgeSetpointOverride`,void 0),m([s({type:Boolean,attribute:!1})],H.prototype,`autoAtSurgeSetpoint`,void 0),m([s({type:Number})],H.prototype,`autoAtSurgeSetpointDeadband`,void 0),m([s({type:Number})],H.prototype,`swaySetpoint`,void 0),m([s({type:Number})],H.prototype,`newSwaySetpoint`,void 0),m([s({type:Boolean})],H.prototype,`atSwaySetpoint`,void 0),m([s({type:Number})],H.prototype,`swaySetpointAtZeroDeadband`,void 0),m([s({type:Boolean})],H.prototype,`swaySetpointOverride`,void 0),m([s({type:Boolean,attribute:!1})],H.prototype,`autoAtSwaySetpoint`,void 0),m([s({type:Number})],H.prototype,`autoAtSwaySetpointDeadband`,void 0),m([s({type:Number})],H.prototype,`yawSetpoint`,void 0),m([s({type:Number})],H.prototype,`newYawSetpoint`,void 0),m([s({type:Boolean})],H.prototype,`atYawSetpoint`,void 0),m([s({type:Number})],H.prototype,`yawSetpointAtZeroDeadband`,void 0),m([s({type:Boolean})],H.prototype,`yawSetpointOverride`,void 0),m([s({type:Boolean,attribute:!1})],H.prototype,`autoAtYawSetpoint`,void 0),m([s({type:Number})],H.prototype,`autoAtYawSetpointDeadband`,void 0),m([s({type:Boolean})],H.prototype,`touching`,void 0),m([s({type:Boolean})],H.prototype,`animateSetpoint`,void 0),m([s({type:Number})],H.prototype,`primaryTickmarkInterval`,void 0),m([s({type:Number})],H.prototype,`secondaryTickmarkInterval`,void 0),m([s({type:Number})],H.prototype,`tertiaryTickmarkInterval`,void 0),m([s({type:Boolean})],H.prototype,`showLabels`,void 0),m([s({type:String})],H.prototype,`state`,void 0),m([s({type:String})],H.prototype,`priority`,void 0),m([s({type:Number,attribute:`face-diameter`})],H.prototype,`faceDiameter`,void 0),H=m([d(`obc-surge-sway-yaw`)],H);export{H as ObcSurgeSwayYaw,k as SurgeSwayYawType};