import{$r as e,Xr as t,Yr as n,ei as r,ii as i,mr as a,ri as o,ti as s}from"./index-h7jRc6dQ.js";var c=function(e){return e.enhanced=`enhanced`,e.regular=`regular`,e}({}),l=48,u=l/2,d=8,f=34,p=`M${f} 8L10 8A2 2 0 0 0 8 10L8 38A2 2 0 0 0 10 40L${f} 40`,m=35,h=8,g=5,_=32,v=g/2,y=1,b=40-y/2,x=35.5,S=8.5,C=4,w=31,T=v-y/2,E=m,D=`M20 20H28V26C28 27.1046 27.1046 28 26 28H22C20.8954 28 20 27.1046 20 26V20Z`,O=2,k=O/2,A=23,j=25,M=28,N=40,P=39,F=12,I=class extends t{constructor(...e){super(...e),this.type=`enhanced`,this.value=0}static{this.styles=s`
    :host {
      display: block;
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      aspect-ratio: 1;
    }

    svg {
      display: block;
      box-sizing: border-box;
      width: 100%;
      height: 100%;
    }
  `}clampNormalized(e){return Number.isFinite(e)?a(e,-1,1):0}get clampedValue(){return this.clampNormalized(this.value)}get translateY(){return-this.clampedValue*F}renderCenterLine(){return r`
      <path
        d="M${d} ${u}L${b} ${u}"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="1"
        stroke-linecap="square"
        vector-effect="non-scaling-stroke"
      />
    `}renderTrackFill(){return r`
      <rect
        x="${m}"
        y="${h}"
        width="${g}"
        height="${_}"
        rx="${v}"
        fill="var(--instrument-frame-primary-color)"
      />
    `}renderTrackBorder(){return r`
      <rect
        x="${x}"
        y="${S}"
        width="${C}"
        height="${w}"
        rx="${T}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${y}"
        vector-effect="non-scaling-stroke"
      />
    `}get highlightColor(){return this.type===`regular`?`var(--instrument-regular-secondary-color)`:`var(--instrument-enhanced-secondary-color)`}get isNeutral(){return Math.abs(this.clampedValue)<.001}renderPointer(e,t){return r`
      <path
        d="M${M} ${e}H${P}A${k} ${k} 0 0 1 ${N} ${e+k}A${k} ${k} 0 0 1 ${P} ${e+O}H${M}Z"
        fill="${t}"
      />
    `}renderHighlight(){if(this.isNeutral)return null;let e=A+this.translateY,t=e+O,n=this.translateY<=0?`M${M} ${e}H${P}A${k} ${k} 0 0 1 ${N} ${e+k}V${j}H${E}V${t}H${M}Z`:`M${E} ${A}H${N}V${t-k}A${k} ${k} 0 0 1 ${P} ${t}H${M}V${e}H${E}Z`;return r`
      <path
        d="${n}"
        fill="${this.highlightColor}"
      />
    `}renderMovingVessel(){return r`
      <g transform="translate(0 ${this.translateY})">
        <path
          d="${D}"
          fill="var(--instrument-frame-primary-color)"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="1"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderFrameStroke(){return r`
      <path
        d="${p}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="1"
        stroke-linecap="round"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
    `}render(){return e`
      <svg
        viewBox="0 0 ${l} ${l}"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        ${this.renderCenterLine()} ${this.renderTrackFill()}
        ${this.renderTrackBorder()} ${this.renderHighlight()}
        ${this.isNeutral?this.renderPointer(A,this.highlightColor):null}
        ${this.renderMovingVessel()} ${this.renderFrameStroke()}
      </svg>
    `}};o([n({type:String})],I.prototype,`type`,void 0),o([n({type:Number})],I.prototype,`value`,void 0),I=o([i(`obc-heave-indicator`)],I);export{c as HeaveIndicatorType,I as ObcHeaveIndicator};