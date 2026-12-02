import{$r as e,Bn as t,Cn as n,Mn as r,On as i,Xr as a,Yr as o,Zr as s,ai as c,bt as l,ei as u,fn as d,gt as f,ii as p,jt as m,pn as h,ri as g,ti as _,wn as v,zn as y}from"./index-BEPnIv44.js";import{t as b}from"./tickmark-C91CIsZX.js";import{n as x}from"./advice-CdGnHscv.js";import{i as S,n as C,t as w}from"./propeller-DhKmAyG1.js";var T=c({ObcThruster:()=>E,atSetpoint:()=>I,convertThrustAdvices:()=>R,renderThrusterSetpoint:()=>P,setpointSvg:()=>F,thruster:()=>L,thrusterBottom:()=>k,thrusterColors:()=>z,thrusterTop:()=>D,thrusterTopSingleSided:()=>O}),E=class extends m(a,{defaultDeadband:1}){constructor(...e){super(...e),this._setpointId=`thruster-sp-${Math.random().toString(36).slice(2,9)}`,this.thrust=0,this.state=y.active,this.priority=t.regular,this.tunnel=!1,this.singleSided=!1,this.singleDirection=!1,this.singleDirectionHalfSize=!1,this.advices=[],this.topPropeller=w.none,this.bottomPropeller=w.none}render(){return e`<div class="container">
      ${L(this.thrust,this.setpoint,this.state,this.priority,{atSetpoint:this.atSetpoint,tunnel:this.tunnel,setpointAtZeroDeadband:this.setpointAtZeroDeadband,autoAtSetpoint:this.autoAtSetpoint,autoAtSetpointDeadband:this.autoAtSetpointDeadband,touching:this.touching,singleSided:this.singleSided,advices:this.advices,singleDirection:this.singleDirection,singleDirectionHalfSize:this.singleDirectionHalfSize,topPropeller:this.topPropeller,bottomPropeller:this.bottomPropeller,narrow:!this.tunnel,newSetpoint:this.newSetpoint,setpointId:this._setpointId})}
    </div>`}static{this.styles=_`
    .container {
      height: 100%;
      width: 100%;
    }

    .container > svg {
      display: block;
      height: 100%;
      width: 100%;
    }
  `}};g([o({type:Number})],E.prototype,`thrust`,void 0),g([o({type:String})],E.prototype,`state`,void 0),g([o({type:String})],E.prototype,`priority`,void 0),g([o({type:Boolean})],E.prototype,`tunnel`,void 0),g([o({type:Boolean})],E.prototype,`singleSided`,void 0),g([o({type:Boolean})],E.prototype,`singleDirection`,void 0),g([o({type:Boolean})],E.prototype,`singleDirectionHalfSize`,void 0),g([o({type:Array})],E.prototype,`advices`,void 0),g([o({type:String})],E.prototype,`topPropeller`,void 0),g([o({type:String})],E.prototype,`bottomPropeller`,void 0),E=g([p(`obc-thruster`)],E);function D(e,t,n,r){let i=u`
      <path transform="translate(0 -2)" d="M -44 0  v -${e-8}  a 8 8 0 0 1 8 -8 h 72 a 8 8 0 0 1 8 8 V 0 Z" fill=${n.container} stroke="var(--instrument-frame-tertiary-color)" vector-effect="non-scaling-stroke"/>
  `,a=r.off?null:u`<rect width="40" height=${e} x="-20" y=${-2-e} fill="var(--instrument-frame-secondary-color)" stroke="var(--instrument-frame-tertiary-color)" vector-effect="non-scaling-stroke"/>`,o=[],s=e/2;if(!r.hideTicks)for(let e=1;e<2;e++)o.push(u`<line x1="-24" x2="-44" y1=${-e*s-2}  y2=${-e*s-2} stroke="var(--instrument-frame-tertiary-color)" stroke-width="1" vector-effect="non-scaling-stroke"/>`),o.push(u`<line  x1="24"  x2="44" y1=${-e*s-2}  y2=${-e*s-2} stroke="var(--instrument-frame-tertiary-color)" stroke-width="1" vector-effect="non-scaling-stroke"/>`);let c=e*t/100,l=-2-c,d=u`<rect width="40" height=${c} x="-20" y=${l} fill=${n.box} stroke=${n.box} vector-effect="non-scaling-stroke"/>`;return r.hideContainer?[a,o,d]:[i,a,o,d]}function O(e,t,n,r,i){let a=r.narrow?u`
      <path transform="translate(0 -2)" d="M -32 0  v -${e-8}  a 8 8 0 0 1 8 -8 h 48 a 8 8 0 0 1 8 8 V 0 Z" fill=${n.container} stroke="var(--instrument-frame-tertiary-color)" vector-effect="non-scaling-stroke"/>
  `:u`
      <path transform="translate(0 -2)" d="M -40 0  v -${e-8}  a 8 8 0 0 1 8 -8 h 56 a 8 8 0 0 1 8 8 V 0 Z" fill=${n.container} stroke="var(--instrument-frame-tertiary-color)" vector-effect="non-scaling-stroke"/>
  `,o=r.narrow?u`
      <path transform="translate(0 -2)" d="M -32 0  v -${e-8}  a 8 8 0 0 1 8 -8 h 32 V 0 Z" fill="var(--instrument-frame-secondary-color)" stroke="var(--instrument-frame-tertiary-color)" vector-effect="non-scaling-stroke"/>
  `:u`
      <path transform="translate(0 -2)" d="M -40 0  v -${e-8}  a 8 8 0 0 1 8 -8 h 40 V 0 Z" fill="var(--instrument-frame-secondary-color)" stroke="var(--instrument-frame-tertiary-color)" vector-effect="non-scaling-stroke"/>
  `;r.off&&(o=null);let c=r.hideTicks?[]:[b(e,50,l.regular)],d=e*t/100,f=r.narrow?40:48,p=r.narrow?-32:-40,m=-2-d,h=r.flipAdicePattern?`thrusterBarMask1`:`thrusterBarMask2`,g=r.hideContainer?s:u`
  <defs>
  <mask id=${h}>
  <path transform="translate(0 -2)" d="M ${p} 0  v -${e-8}  a 8 8 0 0 1 8 -8 h ${f} V 0 Z" fill="white" stroke="white" vector-effect="non-scaling-stroke"/>
  </defs>`,_=r.hideContainer?void 0:`url(#${h})`,v=[c,u`
    ${g}
    <rect mask=${_} width=${f} height=${d} x=${p} y=${m} fill=${n.box} stroke=${n.box} vector-effect="non-scaling-stroke"/>`,i.map(t=>x(e,t,r.flipAdicePattern))];return r.hideContainer||v.splice(0,0,[a,o]),r.narrow?v:u`<g transform="translate(4 0)">${v}</g>`}function k(e,t,n,r){return u`
      <g transform="rotate(180)">
        ${D(e,t,n,r)}
      </g>
  `}function A(e,t,n,r,i){return u`
      <g transform="rotate(180) scale(-1,1)">
        ${O(e,t,n,{hideTicks:r.hideTicks,flipAdicePattern:r.flipAdicePattern,hideContainer:r.hideContainer,narrow:r.narrow,off:r.off},i)}
      </g>
  `}var j=4;function M(e,t,n){return-(n?0:Math.sign(t)*(e*Math.abs(t)/100+2))}function N(e){let r=e.state===y.loading||e.state===y.off,i=r&&!e.setpointOverride,a=e.priority===t.enhanced?n.enhanced:n.regular;return r?{visualState:v.notEqual,colorMode:a,disabled:i}:e.touching&&!e.hasNewSetpoint?{visualState:v.focus,colorMode:a,disabled:!1}:e.atSetpoint&&e.setpointAtZero?{visualState:v.equalZero,colorMode:a,disabled:!1}:e.atSetpoint?{visualState:v.equal,colorMode:a,disabled:!1}:{visualState:v.notEqual,colorMode:a,disabled:!1}}function P(e,t,n){let a=Math.abs(t)<n.setpointAtZeroDeadband,o=n.newSetpoint!==void 0,s=n.departingNewSetpoint!==void 0,c=n.animateSetpoint===!0,{visualState:l,colorMode:f,disabled:p}=N({state:n.state,priority:n.priority,atSetpoint:n.atSetpoint,touching:n.touching,setpointAtZero:a,hasNewSetpoint:o,setpointOverride:n.setpointOverride}),m=M(e,t,a),g=28+(n.singleSided?-12:0)+(n.narrow?0:4),_=g+r(l)-j,y=o?.75:1,b=i({visualState:l,colorMode:f,disabled:p,id:`${n.id}-r`}),x=[];if(c){let e=`var(${d}, ${h})`;if(x.push(u`<g style="transform: translate(${_}px, ${m}px) rotate(90deg); opacity: ${y}; transition: transform ${e} ease-out, opacity ${e} ease-out;">${b}</g>`),!n.singleSided){let t=i({visualState:l,colorMode:f,disabled:p,id:`${n.id}-l`});x.push(u`<g style="transform: translate(${-_}px, ${m}px) rotate(-90deg); opacity: ${y}; transition: transform ${e} ease-out, opacity ${e} ease-out;">${t}</g>`)}}else if(x.push(u`<g transform="translate(${_}, ${m}) rotate(90)" opacity="${y}">${b}</g>`),!n.singleSided){let e=i({visualState:l,colorMode:f,disabled:p,id:`${n.id}-l`});x.push(u`<g transform="translate(${-_}, ${m}) rotate(-90)" opacity="${y}">${e}</g>`)}if(o||s){let t=o,a=t?n.newSetpoint:n.departingNewSetpoint,s=M(e,a,Math.abs(a)<n.setpointAtZeroDeadband),l=g+r(v.focus)-j,p=+!!t,m=i({visualState:v.focus,colorMode:f,disabled:!1,id:`${n.id}-nr`});if(c){let e=`var(${d}, ${h})`;if(x.push(u`<g style="transform: translate(${l}px, ${s}px) rotate(90deg); opacity: ${p}; transition: opacity ${e} ease-out;">${m}</g>`),!n.singleSided){let t=i({visualState:v.focus,colorMode:f,disabled:!1,id:`${n.id}-nl`});x.push(u`<g style="transform: translate(${-l}px, ${s}px) rotate(-90deg); opacity: ${p}; transition: opacity ${e} ease-out;">${t}</g>`)}}else if(x.push(u`<g transform="translate(${l}, ${s}) rotate(90)" opacity="${p}">${m}</g>`),!n.singleSided){let e=i({visualState:v.focus,colorMode:f,disabled:!1,id:`${n.id}-nl`});x.push(u`<g transform="translate(${-l}, ${s}) rotate(-90)" opacity="${p}">${e}</g>`)}}return u`${x}`}function F(e,t,n,r,i){let a=-(n?0:Math.sign(t)*(e*Math.abs(t)/100+2)),o=(i.singleSided?-12:0)+(i.narrow?0:4),s;return s=i.filled?`M23.5119 8C24.6981 6.35191 23.5696 4 21.5926 4L2.39959 4C0.422598 4 -0.705911 6.35191 0.480283 8L11.9961 24L23.5119 8Z`:`M18.5836 8L5.4086 8L11.9961 17.1526L18.5836 8ZM23.5119 8C24.6981 6.35191 23.5696 4 21.5926 4L2.39959 4C0.422598 4 -0.705911 6.35191 0.480283 8L11.9961 24L23.5119 8Z`,u`
    <defs>
      <g id="thrusterSetpoint">
        <path fill-rule="evenodd" clip-rule="evenodd" transform="translate(24 -12) rotate(90)" d=${s} vector-effect="non-scaling-stroke"/>
      </g>
      <mask id="thrusterSetpointMask">
        <rect x="-20" y="-20" width="50" height="50" fill="white" />
        <use href="#thrusterSetpoint" fill="black" />
      </mask>
    </defs>
  <g transform="translate(0 ${a})">
    <use href="#thrusterSetpoint" fill=${r.fill} stroke="none" transform="translate(${28+o} 0)"/>
    <use href="#thrusterSetpoint" mask="url(#thrusterSetpointMask)" transform="translate(${28+o} 0)" fill="none" stroke=${r.stroke} stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
    ${i.singleSided?null:u`
    <use href="#thrusterSetpoint" transform="rotate(180) translate(28 0)" fill=${r.fill} stroke="none"/>
    <use href="#thrusterSetpoint" transform="rotate(180) translate(28 0)" mask="url(#thrusterSetpointMask)" fill="none" stroke=${r.stroke} stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
      `}
  </g>
  `}function I(e,t,n){return n.touching?!1:n.autoAtSetpoint&&t!==void 0?Math.abs(e-t)<n.autoAtSetpointDeadband:n.atSetpoint}function L(e,n,r,i,a){if(a.tunnel&&(e=-e,n=n===void 0?void 0:-n),!a.singleSided&&a.advices.length>0)throw Error(`Double sided thruster does not support advice`);a.atSetpoint=I(e,n,a);let o=z(a,r,i),s=u`
    <rect x="-44" y="-2" width="88" height="4" stroke-width="1" fill=${o.zeroLineColor} stroke=${o.zeroLineColor} vector-effect="non-scaling-stroke"/>
  `;if(a.singleSided){let e=a.narrow?64:72,t=a.narrow?-32:-36;s=u`<rect x=${t} y="-2" width=${e} height="4" stroke-width="1" fill=${o.zeroLineColor} stroke=${o.zeroLineColor} vector-effect="non-scaling-stroke"/>`}let c=Math.abs(n||0)<a.setpointAtZeroDeadband,{topAdvices:l,bottomAdvices:d}=R(a.advices,n),f=[],p=a.topPropeller===w.none?134:106,m=a.singleDirection?p*2:p;if(a.singleSided?(f.push(O(m,Math.max(e,0),{box:o.boxColor,container:o.containerBackgroundColor},{hideTicks:o.hideTicks,flipAdicePattern:!1,hideContainer:!1,narrow:a.narrow,off:r===y.off},l)),a.singleDirection||a.singleDirectionHalfSize||f.push(A(m,Math.max(-e,0),{box:o.boxColor,container:o.containerBackgroundColor},{hideTicks:o.hideTicks,flipAdicePattern:!0,hideContainer:!1,narrow:a.narrow,off:r===y.off},d)),f.push(s)):(f.push(D(m,Math.max(e,0),{box:o.boxColor,container:o.containerBackgroundColor},{hideTicks:o.hideTicks,hideContainer:!1,off:r===y.off})),a.singleDirection||f.push(k(m,Math.max(-e,0),{box:o.boxColor,container:o.containerBackgroundColor},{hideTicks:o.hideTicks,hideContainer:!1,off:r===y.off})),f.push(s)),n!==void 0&&(a.setpointId?f.push(P(m,n,{state:r,priority:i,atSetpoint:a.atSetpoint,touching:a.touching,setpointAtZeroDeadband:a.setpointAtZeroDeadband,singleSided:a.singleSided,narrow:a.narrow,newSetpoint:a.newSetpoint,id:a.setpointId,animateSetpoint:a.animateSetpoint,departingNewSetpoint:a.departingNewSetpoint,setpointOverride:a.setpointOverride})):f.push(F(m,n,c,{fill:o.setPointColor,stroke:`var(--border-silhouette-color)`},{filled:i===t.enhanced||r===y.off,singleSided:a.singleSided,narrow:a.narrow}))),a.tunnel)return u`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 -64  320 128" x="-160" y="-64">
        <g transform="rotate(-90)">
          ${f}
        </g>
      </svg>`;{let e=`-80 -160 160 320`,t=-160;a.singleDirection&&(e=`-80 -300 160 320`,t=-320);let n=S(m,o.arrowColor,a.topPropeller),r=C(a.singleDirectionHalfSize?.5:m,a.bottomPropeller);return u`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox=${e} x="-80" y=${t} width="160" height="320">
      ${n}
      ${r}
      ${f}
    </svg>
  `}}function R(e,t){let n=e.map(e=>{let n=t!==void 0&&t>=e.min&&t<=e.max,r;return r=n?f.triggered:e.hinted?f.hinted:f.regular,{min:e.min,max:e.max,type:e.type,state:r,hinted:e.hinted}});return{topAdvices:n.filter(e=>e.min>=0),bottomAdvices:n.filter(e=>e.max<=0).map(e=>({...e,min:-e.max,max:-e.min}))}}function z(e,n,r){let i=r===t.enhanced,a=i?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`,o=i?`var(--instrument-enhanced-primary-color)`:`var(--instrument-regular-primary-color)`,s=`var(--instrument-regular-secondary-color)`,c=`var(--instrument-frame-primary-color)`,l=i?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`,u=!1;return e.atSetpoint&&(o=a),n===y.loading?(a=`transparent`,o=`var(--instrument-frame-tertiary-color)`,l=`var(--instrument-frame-tertiary-color)`,s=`var(--instrument-regular-secondary-color)`,u=!0):n===y.off&&(a=`transparent`,o=`var(--instrument-frame-tertiary-color)`,s=`var(--instrument-frame-tertiary-color)`,l=`var(--instrument-frame-tertiary-color)`,u=!0,c=`transparent`),{zeroLineColor:l,boxColor:a,containerBackgroundColor:c,hideTicks:u,setPointColor:o,arrowColor:s}}export{z as a,L as i,R as n,O as o,P as r,T as s,I as t};