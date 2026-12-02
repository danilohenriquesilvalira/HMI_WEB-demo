import{$r as e,Xr as t,Yr as n,Zr as r,ei as i,gr as a,ii as o,mr as s,ni as c,ri as l,ti as u}from"./index-BM83JqvP.js";var d=u`* {
  -webkit-tap-highlight-color: transparent;
}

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
`,f=function(e){return e.InCommand=`in-command`,e.NotInCommand=`not-in-command`,e.Off=`off`,e}({}),p=48,m=`M34.4002 0.5C35.5047 0.5 36.4117 1.39828 36.2892 2.49604C35.8386 6.53556 34.0299 10.3261 31.1281 13.2279C27.7524 16.6036 23.1741 18.5 18.4002 18.5C13.6263 18.5 9.04789 16.6036 5.67224 13.2279C2.77043 10.3261 0.961718 6.53556 0.511107 2.49604C0.388651 1.39828 1.29559 0.500003 2.40016 0.500002L34.4002 0.5Z`,h=5.5,g=15,_=18.4002,v=1.7,y=6,b=16,x=[[{x:34.4002,y:.5},{x:35.5047,y:.5},{x:36.4117,y:1.39828},{x:36.2892,y:2.49604}],[{x:36.2892,y:2.49604},{x:35.8386,y:6.53556},{x:34.0299,y:10.3261},{x:31.1281,y:13.2279}],[{x:31.1281,y:13.2279},{x:27.7524,y:16.6036},{x:23.1741,y:18.5},{x:_,y:18.5}],[{x:_,y:18.5},{x:13.6263,y:18.5},{x:9.04789,y:16.6036},{x:5.67224,y:13.2279}],[{x:5.67224,y:13.2279},{x:2.77043,y:10.3261},{x:.961718,y:6.53556},{x:.511107,y:2.49604}],[{x:.511107,y:2.49604},{x:.388651,y:1.39828},{x:1.29559,y:.500003},{x:2.40016,y:.500002}]],S=`M1 0V18`,C=23,w=15,T=24,E=16,D=13.1,O=`M-3 -1A3 3 0 0 1 3 -1L0.6 12.565Q0 13.35 -0.6 12.565Z`,k=`M4 0.6L7.37 6.17C7.89 7.04 7.26 8 6.24 8H1.76C0.74 8 0.11 7.04 0.63 6.17Z`,A=8,j=7,M=7,N=j/A,P=M/A,F=T,I=E,L=0,R=0,z=`M0 18.973V1.19209e-07L2 0V18.973C1.66785 18.9909 1.33443 19 1.00009 19C0.665681 19 0.33221 18.9909 0 18.973Z`,B=23,V=15,H=0;function U(e,t){let[n,r,i,a]=e,o=1-t,s=o*o,c=t*t;return{x:s*o*n.x+3*s*t*r.x+3*o*c*i.x+c*t*a.x,y:s*o*n.y+3*s*t*r.y+3*o*c*i.y+c*t*a.y}}function W(e,t){let[n,r,i,a]=e,o=1-t;return{x:3*o*o*(r.x-n.x)+6*o*t*(i.x-r.x)+3*t*t*(a.x-i.x),y:3*o*o*(r.y-n.y)+6*o*t*(i.y-r.y)+3*t*t*(a.y-i.y)}}function G(e,t){let n=U(e,t),r=W(e,t),i=Math.hypot(r.x,r.y);return{x:n.x+r.y/i*v,y:n.y-r.x/i*v}}function K(e,t,n){let r=(n-e.x)/(t.x-e.x);return{x:n,y:e.y+(t.y-e.y)*r}}function q(e){return Number(e.toFixed(3)).toString()}function J(e){let[t,...n]=e,r=[`M${q(t.x)} ${q(t.y)}`];for(let e of n)r.push(`L${q(e.x)} ${q(e.y)}`);return r.join(``)}function Y(){let e=[];for(let t of x)for(let n=0;n<=b;n+=1)e.length>0&&n===0||e.push(G(t,n/b));let t=_-y/2,n=21.4002,r=[],i=[];for(let a=0;a<e.length-1;a+=1){let o=e[a],s=e[a+1];o.x>=n&&r.push(o),o.x>n&&s.x<=n&&r.push(K(o,s,n)),o.x>t&&s.x<=t&&i.push(K(o,s,t)),o.x<=t&&i.push(o)}return i.push(e[e.length-1]),[J(i),J(r)]}var X=Y();function Z(e){return Number.isFinite(e)?s(e,-90,90):0}function Q(e,t,n,r){let i=a(e);return{x:n+Math.sin(i)*t,y:r+Math.cos(i)*t}}var $=class extends t{constructor(...e){super(...e),this.frameClipId=`obc-rudder-indicator-frame-clip-${H++}`,this.silhouetteClipId=`obc-rudder-indicator-silhouette-clip-${H++}`,this.angle=0,this.setpoint=0,this.state=`in-command`,this.hasSilhouette=!1}static{this.styles=c(d)}get isActive(){return this.state!==`off`}get isInCommand(){return this.state===`in-command`}get activeColor(){return this.state===`off`?`var(--instrument-frame-tertiary-color)`:this.isInCommand?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}get activeTrackColor(){return this.state===`off`?`var(--instrument-frame-tertiary-color)`:this.isInCommand?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}renderSilhouette(){return!this.hasSilhouette||this.state===`off`?r:i`
      <g clip-path="url(#${this.silhouetteClipId})">
        ${X.map(e=>i`
            <path
              d="${e}"
              transform="translate(${h} ${g})"
              fill="none"
              stroke="var(--instrument-frame-tertiary-color)"
              stroke-width="0.5"
              vector-effect="non-scaling-stroke"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          `)}
      </g>
    `}renderBaseTrack(){return i`
      <path
        d="${S}"
        transform="translate(${C} ${w})"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
      />
    `}renderActiveTrack(){return this.isActive?i`
      <path
        d="${z}"
        transform="translate(${B} ${V})"
        fill="${this.activeTrackColor}"
      />
    `:r}renderAngleSector(){if(!this.isActive)return r;let e=Z(this.angle);if(Math.abs(e)<.01)return r;let t=Q(0,D,T,E),n=Q(e,D,T,E),a=+(e<0),o=[`M ${T} ${E}`,`L ${t.x} ${t.y}`,`A ${D} ${D} 0 0 ${a} ${n.x} ${n.y}`,`Z`].join(` `);return i`
      <g clip-path="url(#${this.frameClipId})">
        <path
          d="${o}"
          fill="${this.activeTrackColor}"
        />
      </g>
    `}renderAngleNeedle(){let e=-(this.isActive?Z(this.angle):0);return i`
      <g
        transform="translate(${T} ${E}) rotate(${e})"
      >
        <path
          d="${O}"
          fill="${this.activeColor}"
        />
      </g>
    `}renderInputLinear(){if(!this.isActive||this.state!==`not-in-command`)return r;let e=Z(this.setpoint),t=e+L,n=Q(t,15.6,F,I),o=a(t),s=Math.cos(o),c=-Math.sin(o),l=n.x+s*R,u=n.y+c*R;return i`
      <g transform="translate(${l} ${u}) rotate(${-e})">
        <g
          transform="translate(${-3.5} ${-3.5}) scale(${N} ${P})"
        >
          <path
            d="${k}"
            fill="var(--instrument-regular-secondary-color)"
            stroke="var(--border-silhouette-color)"
            stroke-width="1"
            stroke-linejoin="round"
            vector-effect="non-scaling-stroke"
          />
        </g>
      </g>
    `}render(){return e`
      <svg
        viewBox="0 0 ${p} ${p}"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="${this.frameClipId}">
            <path
              d="${m}"
              transform="translate(${h} ${g})"
            />
          </clipPath>
          <clipPath id="${this.silhouetteClipId}">
            <rect
              x="0"
              y="${14.7}"
              width="${p}"
              height="${p}"
            />
          </clipPath>
        </defs>
        ${this.renderSilhouette()}
        <path
          d="${m}"
          transform="translate(${h} ${g})"
          fill="var(--instrument-frame-primary-color)"
        />
        ${this.renderAngleSector()} ${this.renderBaseTrack()}
        ${this.renderActiveTrack()}
        <path
          d="${m}"
          transform="translate(${h} ${g})"
          fill="none"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="1"
          vector-effect="non-scaling-stroke"
        />
        ${this.renderAngleNeedle()} ${this.renderInputLinear()}
      </svg>
    `}};l([n({type:Number})],$.prototype,`angle`,void 0),l([n({type:Number})],$.prototype,`setpoint`,void 0),l([n({type:String})],$.prototype,`state`,void 0),l([n({type:Boolean})],$.prototype,`hasSilhouette`,void 0),$=l([o(`obc-rudder-indicator`)],$);export{$ as ObcRudderIndicator,f as RudderIndicatorState};