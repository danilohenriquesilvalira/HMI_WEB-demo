import{$r as e,Xr as t,Yr as n,_r as r,ei as i,gr as a,ii as o,mr as s,ri as c,ti as l,vr as u,zn as d}from"./index-BM83JqvP.js";var f=function(e){return e.enhanced=`enhanced`,e.regular=`regular`,e}({}),p=48,m=p/2,h=p/2,g=`M4.12242 0.209381L0.0940147 5.84915C-0.142367 6.18008 0.0941955 6.63977 0.500882 6.63977H8.55769C8.96438 6.63977 9.20094 6.18008 8.96456 5.84915L4.93615 0.209381C4.73674 -0.0697936 4.32183 -0.0697937 4.12242 0.209381Z`,_=19.47068,v=1.36035,y=8,b=28,x=2,S=b/2,C=20,w=10,T=8,E=8,D=1,O=E,k=T,A=0,j=2,M=T/2,N=14,P=8;function F(e,t){let n=a(t-90);return{x:m+e*Math.cos(n),y:h+e*Math.sin(n)}}function I(e,t,n){let i=F(e,t),a=F(e,n),o=+(r(n-t)>180);return`M ${i.x} ${i.y} A ${e} ${e} 0 ${o} 1 ${a.x} ${a.y}`}function L(e,t,n,r){let i=n-r*t,a=r*r+1,o=2*r*i-48,s=i*i+576-e*e,c=(-o-Math.sqrt(o*o-4*a*s))/(2*a),l=i+r*c;return{deltaX:l,y:c,angle:u(Math.asin(l/e))}}var R=class extends t{constructor(...e){super(...e),this.type=`enhanced`,this.hasSilhouette=!1,this.azimuth=0,this.value=0,this.state=d.active}static{this.styles=l`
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
  `}get accentColor(){return this.type===`regular`?`var(--instrument-regular-secondary-color)`:`var(--instrument-enhanced-secondary-color)`}get isOffState(){return this.state===d.off}get barCenterLocalY(){let e=Number.isFinite(this.value)?this.value:0;return N+s(e,-1,1)*P}get barRectY(){return this.barCenterLocalY-M}renderSilhouette(){if(!this.hasSilhouette||this.isOffState)return null;let e=.5,t=.426874177318078,n=L(20,t,1.142856822681922,.7142855141762012),r=m-n.deltaX,a=n.y,o=m+n.deltaX,s=a,c=[I(20,n.angle,84),I(20,96,174),I(20,186,264),I(20,276,360-n.angle)].join(` `);return i`
      <path
        d="${c}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${e}"
        vector-effect="non-scaling-stroke"
        stroke-linejoin="round"
        stroke-linecap="round"
      />
      <path
        d="M ${r} ${a} L ${22.85714317731808} ${t} L ${25.14285682268192} ${t} L ${o} ${s}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${e}"
        vector-effect="non-scaling-stroke"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    `}renderStaticFrame(){return i`
      <path
        d="${g}"
        transform="translate(${_} ${v})"
        fill="var(--instrument-frame-tertiary-color)"
      />
      <circle
        cx="${m}"
        cy="${h}"
        r="18"
        fill="var(--instrument-frame-primary-color)"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="1"
        vector-effect="non-scaling-stroke"
      />
    `}renderTrackAndBar(){return i`
      <g transform="translate(${C} ${w})">
        <rect
          x="0"
          y="0"
          width="${y}"
          height="${b}"
          rx="${x}"
          fill="${this.isOffState?`none`:`var(--instrument-frame-secondary-color)`}"
          stroke="${this.isOffState?`var(--instrument-frame-tertiary-color)`:`var(--instrument-frame-secondary-color)`}"
          stroke-width="1"
          vector-effect="non-scaling-stroke"
        />
        ${this.isOffState?i`
                <rect
                  x="0"
                  y="${S-j/2}"
                  width="${y}"
                  height="${j}"
                  fill="var(--instrument-frame-tertiary-color)"
                />
              `:i`
                <rect
                  x="${A}"
                  y="${this.barRectY}"
                  width="${O}"
                  height="${k}"
                  fill="${this.accentColor}"
                  stroke="${this.accentColor}"
                  stroke-width="${D}"
                  vector-effect="non-scaling-stroke"
                />
              `}
      </g>
    `}render(){let t=Number.isFinite(this.azimuth)?this.azimuth:0,n=r(t);return e`
      <svg
        viewBox="0 0 ${p} ${p}"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        ${this.renderSilhouette()} ${this.renderStaticFrame()}
        <g transform="rotate(${n} ${m} ${h})">
          ${this.renderTrackAndBar()}
        </g>
      </svg>
    `}};c([n({type:String})],R.prototype,`type`,void 0),c([n({type:Boolean,attribute:`has-silhouette`})],R.prototype,`hasSilhouette`,void 0),c([n({type:Number})],R.prototype,`azimuth`,void 0),c([n({type:Number})],R.prototype,`value`,void 0),c([n({type:String})],R.prototype,`state`,void 0),R=c([o(`obc-propulsion-azimuth-indicator`)],R);export{R as ObcPropulsionAzimuthIndicator,f as PropulsionAzimuthIndicatorType};