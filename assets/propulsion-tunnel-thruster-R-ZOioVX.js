import{$r as e,Xr as t,Yr as n,Zr as r,ei as i,ii as a,mr as o,ni as s,ri as c}from"./index-ChT0uVmO.js";var l=`:host {
  display: inline-block;
  width: var(--global-size-spacing-touch-target-min);
  height: var(--global-size-spacing-touch-target-min);
}

svg {
  display: block;
  width: 100%;
  height: 100%;
}
`,u=function(e){return e.InCommand=`in-command`,e.NotInCommand=`not-in-command`,e.Off=`off`,e}({}),d=36,f=6,p=18,m=`M0.5 2.5C0.5 1.39543 1.39543 0.5 2.5 0.5H34.5C35.6046 0.5 36.5 1.39543 36.5 2.5V10.5C36.5 11.6046 35.6046 12.5 34.5 12.5H2.5C1.39543 12.5 0.5 11.6046 0.5 10.5V2.5Z`,h=`M0 2C0 0.895431 0.895431 0 2 0H34C35.1046 0 36 0.895431 36 2V10C36 11.1046 35.1046 12 34 12H2C0.895432 12 0 11.1046 0 10V2Z`,g=d/2,_=9,v=2,y=0,b=18,x=19,S=0,C=class extends t{constructor(...e){super(...e),this.thrustClipId=`obc-tunnel-thruster-thrust-${S++}`,this.internalValue=0,this.internalThrust=0,this.state=`in-command`,this.hasSilhouette=!1}get value(){return this.internalValue}set value(e){let t=this.internalValue;this.internalValue=Number.isFinite(e)?e:0,this.requestUpdate(`value`,t)}get thrust(){return this.internalThrust}set thrust(e){let t=this.internalThrust;this.internalThrust=Number.isFinite(e)?e:0;let n=this.internalValue;this.internalValue=this.internalThrust/100,this.requestUpdate(`value`,n),this.requestUpdate(`thrust`,t)}static{this.styles=s(l)}get normalizedValue(){let e=Number.isFinite(this.value)?this.value:0;return o(e,-1,1)}get clampedThrust(){return this.normalizedValue*100}get isActive(){return this.state!==`off`}get isInCommand(){return this.state===`in-command`}get barColor(){return this.isActive?this.isInCommand?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`:`var(--instrument-frame-tertiary-color)`}get thrustFillRect(){if(!this.isActive||this.clampedThrust===0)return null;let e=-this.clampedThrust,t=Math.abs(this.clampedThrust)/100,n=_;if(e>0){let e=b*t,r=g-e,i=e;return r<-1e-9&&(r=y,i=18),{x:r,y:4,width:i,height:n}}return{x:g,y:4,width:x*t,height:n}}renderSilhouette(){return!this.hasSilhouette||this.state===`off`?r:i`
      <path
        d="M -1 2.5 Q -1 -1 3.0 -1"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="0.5"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M 33.6 -1 Q 38 -1 38 2.0"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="0.5"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M -1 10.6 Q -1 13.8 3.0 13.8"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="0.5"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M 33.6 13.8 Q 38 13.8 38 10.6"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="0.5"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    `}renderThrustFill(){let e=this.thrustFillRect;return e?i`
      <g clip-path="url(#${this.thrustClipId})">
        <rect
          x="${e.x}"
          y="${e.y}"
          width="${e.width}"
          height="${e.height}"
          fill="${this.barColor}"
        />
      </g>
    `:r}renderCenterLine(){return i`
      <rect
        x="${g-v/2}"
        y="${0}"
        width="${v}"
        height="${13}"
        rx="${v/2}"
        fill="${this.barColor}"
        vector-effect="non-scaling-stroke"
      />
    `}render(){return e`
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="${this.thrustClipId}">
            <rect
              x="${-.5}"
              y="${-.5}"
              width="${37.5}"
              height="${13.5}"
              rx="${2.5}"
              ry="${2.5}"
            />
          </clipPath>
        </defs>
        <g transform="translate(${f} ${p})">
          ${this.renderSilhouette()}
          <path
            d="${h}"
            fill="var(--instrument-frame-primary-color)"
          />
          <path
            d="${m}"
            fill="none"
            stroke="var(--instrument-frame-tertiary-color)"
            stroke-width="1"
            vector-effect="non-scaling-stroke"
          />
          ${this.renderThrustFill()} ${this.renderCenterLine()}
        </g>
      </svg>
    `}};c([n({type:Number})],C.prototype,`value`,null),c([n({type:Number})],C.prototype,`thrust`,null),c([n({type:String})],C.prototype,`state`,void 0),c([n({type:Boolean})],C.prototype,`hasSilhouette`,void 0),C=c([a(`obc-tunnel-thruster`)],C);export{C as ObcTunnelThruster,u as TunnelThrusterState};