import{$r as e,Bn as t,Xr as n,Yr as r,Zr as i,ei as a,ii as o,mr as s,ni as c,ri as l,zn as u}from"./index-CmsU_36H.js";var d=`:host {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  aspect-ratio: 1;
}

* {
  box-sizing: border-box;
}

.container {
  width: 100%;
  height: 100%;

  & > svg {
    display: block;
    width: 100%;
    height: 100%;
  }
}
`,f=48,p=8,m=8,h=32,g=2,_=1,v=p-_/2,y=m-_/2,b=33,x=2.5,S=8,C=8,w=32,T=20,E=8,D=28,O=12,k=2,A=31,j=12,M=28,N=24,P=w/2,F=j,I=2,L=j,R=8,z=1,B=1,V=2,H=M,U=12,W=1,G=`M23.5931 2.56973L19.5647 8.2095C19.3283 8.54043 19.5649 9.00012 19.9716 9.00012H28.0284C28.4351 9.00012 28.6716 8.54043 28.4353 8.2095L24.4069 2.56973C24.2074 2.29056 23.7925 2.29056 23.5931 2.56973Z`,K=0,q=class extends n{constructor(...e){super(...e),this.frameClipId=`obc-main-engine-indicator-frame-clip-${K++}`,this.internalPitchValue=0,this.internalRpmValue=0,this.state=u.active,this.priority=t.regular,this.hasSilhouette=!1}get pitchValue(){return this.internalPitchValue}set pitchValue(e){let t=this.internalPitchValue;this.internalPitchValue=Number.isFinite(e)?e:0,this.requestUpdate(`pitchValue`,t)}get rpmValue(){return this.internalRpmValue}set rpmValue(e){let t=this.internalRpmValue;this.internalRpmValue=Number.isFinite(e)?e:0,this.requestUpdate(`rpmValue`,t)}get thrust(){return this.pitchValue*100}set thrust(e){let t=this.thrust;this.pitchValue=(Number.isFinite(e)?e:0)/100,this.requestUpdate(`thrust`,t)}get speed(){return this.rpmValue*100}set speed(e){let t=this.speed;this.rpmValue=(Number.isFinite(e)?e:0)/100,this.requestUpdate(`speed`,t)}static{this.styles=c(d)}clampRpmValue(e){return Number.isFinite(e)?s(e,0,1):0}clampPitchValue(e){return Number.isFinite(e)?s(e,-1,1):0}getThrustBodyHeight(e){return e===0?0:s(Math.round(Math.abs(e)/100*P),2,P)}getThrustBodyPath(e,t,n){let r=H,i=e+t;return n?[`M${r} ${e}`,`H36`,`V${i}`,`H${r}`,`Z`].join(` `):[`M${r} ${i}`,`V${e}`,`H36`,`V${i}`,`Z`].join(` `)}getSpeedFillPath(e){let t=F,n=I;return[`M${t} ${Math.min(e+z,41)}`,`H20`,`V41`,`H${t}`,`A${n} ${n} 0 0 1 7 39`,`H${t}`,`Z`].join(` `)}getSpeedFillHeight(e){let t=this.clampRpmValue(e);if(t<=0)return B;let n=t*A;return n<=V?B:Math.round(n)}get isActiveState(){return this.state===u.active}get showSilhouette(){return this.hasSilhouette&&this.state!==u.off}get speedFillColor(){return this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}get accentColor(){return this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}renderSilhouette(){if(!this.showSilhouette)return i;let e=.5;return a`
      <path
        d="${`M 19.9 6.6 L 24 1.75 L 28.1 6.6`}"
        transform="translate(0 -0.8)"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${e}"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M ${6.25} ${11} Q ${6.25} ${6.25} ${11} ${6.25}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${e}"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M ${37} ${6.25} Q ${41.75} ${6.25} ${41.75} ${11}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${e}"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M ${6.25} ${37} Q ${6.25} ${41.75} ${11} ${41.75}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${e}"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M ${37} ${41.75} Q ${41.75} ${41.75} ${41.75} ${37}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${e}"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    `}renderFrame(){return a`
      <defs>
        <clipPath id="${this.frameClipId}" clipPathUnits="userSpaceOnUse">
          <rect
            x="${v}"
            y="${y}"
            width="${b}"
            height="${b}"
            rx="${x}"
          />
        </clipPath>
      </defs>
      <path
        d="${G}"
        fill="var(--instrument-frame-tertiary-color)"
      />
      <rect
        x="${p}"
        y="${m}"
        width="${h}"
        height="${h}"
        rx="${g}"
        fill="var(--instrument-frame-primary-color)"
        stroke="var(--instrument-frame-tertiary-color)"
        vector-effect="non-scaling-stroke"
      />
      ${this.state===u.off?i:a`
            <rect
              x="${j}"
              y="${S}"
              width="${C}"
              height="${w}"
              fill="var(--instrument-frame-secondary-color)"
              stroke="var(--instrument-frame-secondary-color)"
              vector-effect="non-scaling-stroke"
            />
            <rect
              x="${M}"
              y="${S}"
              width="${C}"
              height="${w}"
              fill="var(--instrument-frame-secondary-color)"
              stroke="var(--instrument-frame-secondary-color)"
              vector-effect="non-scaling-stroke"
            />
          `}
    `}renderOffState(){return this.state===u.off?a`
      <rect
        x="${T}"
        y="${S}"
        width="${E}"
        height="${w}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        vector-effect="non-scaling-stroke"
      />
      <rect
        x="${D}"
        y="${N-k/2}"
        width="${O}"
        height="${k}"
        fill="var(--instrument-frame-tertiary-color)"
      />
    `:i}renderOutline(){return a`
      <rect
        x="${p}"
        y="${m}"
        width="${h}"
        height="${h}"
        rx="${g}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        vector-effect="non-scaling-stroke"
      />
    `}renderSpeedBar(){if(!this.isActiveState)return i;let e=40-this.getSpeedFillHeight(this.rpmValue);return a`
      <g clip-path="url(#${this.frameClipId})">
        <path
          d="${this.getSpeedFillPath(e)}"
          fill="${this.speedFillColor}"
          stroke="${this.speedFillColor}"
          vector-effect="non-scaling-stroke"
        />
        <rect
          x="${L}"
          y="${e}"
          width="${R}"
          height="${z}"
          rx="${z/2}"
          fill="${this.accentColor}"
          stroke="${this.accentColor}"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderThrustBar(){if(!this.isActiveState)return i;let e=this.clampPitchValue(this.pitchValue)*100,t=this.getThrustBodyHeight(e),n=e>0?N-t:N,r=N-W/2;return a`
      ${t>0?a`
            <path
              d="${this.getThrustBodyPath(n,t,e>0)}"
              fill="${this.accentColor}"
              stroke="${this.accentColor}"
              vector-effect="non-scaling-stroke"
            />
          `:i}
      <rect
        x="${H}"
        y="${r}"
        width="${U}"
        height="${W}"
        rx="${W/2}"
        fill="${this.accentColor}"
        stroke="${this.accentColor}"
        vector-effect="non-scaling-stroke"
      />
    `}render(){return e`
      <div class="container">
        <svg
          viewBox="0 0 ${f} ${f}"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          ${this.renderSilhouette()} ${this.renderFrame()}
          ${this.renderOutline()} ${this.renderOffState()}
          ${this.renderSpeedBar()} ${this.renderThrustBar()}
        </svg>
      </div>
    `}};l([r({type:Number})],q.prototype,`pitchValue`,null),l([r({type:Number})],q.prototype,`rpmValue`,null),l([r({type:Number})],q.prototype,`thrust`,null),l([r({type:Number})],q.prototype,`speed`,null),l([r({type:String})],q.prototype,`state`,void 0),l([r({type:String})],q.prototype,`priority`,void 0),l([r({type:Boolean})],q.prototype,`hasSilhouette`,void 0),q=l([o(`obc-main-engine-indicator`)],q);export{q as ObcMainEngineIndicator};