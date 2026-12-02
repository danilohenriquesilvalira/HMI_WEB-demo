import{$r as e,Bn as t,H as n,St as r,Xr as i,Yr as a,Zr as o,_t as s,ei as c,gr as l,gt as u,ii as d,mr as f,ri as p,ti as m,vr as h,xt as g}from"./index-thUkKZhw.js";import{a as _,i as v,r as y}from"./arc-frame-jvPxUHkw.js";import{i as b,n as x,r as S,t as C}from"./vessel-DzIJbdLQ.js";import{l as w,u as T}from"./watch-DxpSvAYu.js";import{r as E}from"./readout-OxOgVT3v.js";import{a as D,r as O}from"./center-readout-CqumtVKA.js";var k=function(e){return e.pitch=`pitch`,e.roll=`roll`,e}({}),A=function(e){return e.dualScale=`dual-scale`,e.singleScale=`single-scale`,e}({}),j=200,M=32,N=2,P=class extends i{constructor(...e){super(...e),this.type=`dual-scale`,this.pitch=0,this.roll=0,this.minAvgPitch=0,this.maxAvgPitch=0,this.minAvgRoll=0,this.maxAvgRoll=0,this.vesselImageFore=C.psvFore,this.vesselImageSide=C.psvSide,this._palette=new n(this),this.scaleForeImage=1,this.maxPitchAdvice=void 0,this.maxRollAdvice=void 0,this.triggerPitchAdvice=!1,this.triggerRollAdvice=!1,this.priority=t.regular,this.priorityElements=[`pitch`,`roll`],this.hasReadout=!1,this.pitchLabel=`Pitch`,this.rollLabel=`Roll`,this.unit=`DEG`,this.fractionDigits=0,this.zoomToFitArc=!1,this.arcAngle=30}priorityFor(e){return(Array.isArray(this.priorityElements)?this.priorityElements:[]).includes(e)?this.priority:t.regular}needleColor(e){return this.priorityFor(e)===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}barColor(e){return this.priorityFor(e)===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}get normalizedScaleForeImage(){return Number.isFinite(this.scaleForeImage)?f(this.scaleForeImage,0,2):1}get requestedPitchArcAngle(){return v(this.pitchArcAngle??this.arcAngle,30)}get requestedRollArcAngle(){return v(this.rollArcAngle??this.arcAngle,30)}get isSingleScale(){return this.type===`single-scale`}render(){let t=this.requestedPitchArcAngle,n=this.requestedRollArcAngle,r=[{startAngle:90-t,endAngle:90+t,roundOutsideCut:!0,roundInsideCut:!0},{startAngle:180-n,endAngle:180+n,roundOutsideCut:!0,roundInsideCut:!0}];this.isSingleScale||r.push({startAngle:270-t,endAngle:270+t,roundOutsideCut:!0,roundInsideCut:!0},{startAngle:360-n,endAngle:n,roundOutsideCut:!0,roundInsideCut:!0});let i=`-${j} -${j} 400 400`,a=1.4;return e`
      <div class="container">
        <svg viewBox="${i}">
          ${this.isSingleScale&&!this.zoomToFitArc?this.renderRingComplement(t,n):o}
          ${this.hasReadout?o:c`
            ${this.isSingleScale?c`
                  <line
                    x1=${-184}
                    y1="0"
                    x2=${184}
                    y2="0"
                    stroke="var(--instrument-frame-tertiary-color)"
                  />
                  <line
                    x1="0"
                    y1=${-184}
                    x2="0"
                    y2=${184}
                    stroke="var(--instrument-frame-tertiary-color)"
                  />
                  <line
                    x1="0"
                    y1="0"
                    x2=${174}
                    y2="0"
                    stroke="${this.needleColor(`pitch`)}"
                    transform="rotate(${this.pitch} 0 0)"
                  />
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2=${174}
                    stroke="${this.needleColor(`roll`)}"
                    transform="rotate(${this.roll} 0 0)"
                  />
                `:c`
                  <line
                    x1="-150"
                    y1="0"
                    x2="150"
                    y2="0"
                    stroke="var(--instrument-frame-tertiary-color)"
                  />
                `}
            <g
              style="transform: rotate(${this.pitch}deg) scale(${a}) translate(-80px, -80px);"
            >
              ${this.zoomToFitArc?S(b(this.vesselImageSide,this.vesselImageSideSrc),this._palette.current):o}
            </g>
            <g
              style="transform: rotate(${this.roll}deg) scale(${a*this.normalizedScaleForeImage}) translate(-80px, -80px);"
            >
              ${this.zoomToFitArc?S(b(this.vesselImageFore,this.vesselImageForeSrc),this._palette.current):o}
            </g>
          `}
        </svg>
        ${this.zoomToFitArc?this.renderZoomedArcs(t,n):this.renderFullWatch(r)}
        ${this.hasReadout?e`<div class="readout">
                ${D([{value:this.pitch,label:this.pitchLabel,unit:this.unit,fractionDigits:this.fractionDigits,size:E.large,priority:this.priorityFor(`pitch`)},{value:this.roll,label:this.rollLabel,unit:this.unit,fractionDigits:this.fractionDigits,size:E.large,priority:this.priorityFor(`roll`)}])}
              </div>`:o}
      </div>
    `}renderRingComplement(e,t){let n=e=>{let t=l(e-90);return[184*Math.cos(t),184*Math.sin(t)]},r=(e,t)=>{if(t-e<=0)return o;let[r,i]=n(e),[a,s]=n(t),l=+(t-e>180);return c`
        <path
          d="M ${r} ${i} A ${184} ${184} 0 ${l} 1 ${a} ${s}"
          fill="none"
          stroke="var(--instrument-frame-tertiary-color)"
        />
      `};return c`
      ${r(90+e,180-t)}
      ${r(180+t,450-e)}
    `}renderZoomedArcs(t,n){let i=T(w.double),a=e=>{let t=[{startAngle:-e,endAngle:e,roundOutsideCut:!0,roundInsideCut:!0}],n=y({areas:t,outerRadius:184,innerRadius:i,extension:48,targetSize:448}),r=_(n,184+n.radiusOffset,184,j),a=400/r.width;return{subArcFrame:r,outerR:(184+n.radiusOffset)*a,innerR:(i+n.radiusOffset)*a}},s=a(t),c=a(n),u=l(t),d=l(n),f=(e,t,n,r)=>{let i=n-e,a=r-t,o=Math.hypot(i,a);return i>0&&a>0?o:-o},p=(e,t)=>{let n=Math.cos(e),r=Math.sin(e),i=Math.cos(t),a=Math.sin(t),o=s.innerR*r,l=s.outerR-184-s.innerR*n,u=s.outerR*r,d=s.outerR-184-s.outerR*n,p=184-c.outerR+c.innerR*i,m=-c.innerR*a,h=184-c.outerR+c.outerR*i,g=-c.outerR*a;return{inner:f(o,l,p,m),outer:f(u,d,h,g)}},m=(e,t)=>{let n=p(e,t);return Math.min(n.inner,n.outer)},v=u,b=d;if(m(u,d)<M){let e=0,t=1;for(let n=0;n<40;n++){let n=(e+t)/2;m(u*n,d*n)>=M?e=n:t=n}v=u*e,b=d*e}let x=Math.max(N,h(v)),S=Math.max(N,h(b)),C=e=>[{startAngle:-e,endAngle:e,roundOutsideCut:!0,roundInsideCut:!0}],E=C(x),D=C(S),O=this.subAdvices(`pitch`,x),k=this.subAdvices(`roll`,S),A=[{angle:0,type:g.main},...r(0,x)],P=[{angle:0,type:g.main},...r(0,S)],F=(e,t)=>{let n=-t.x/t.width*100,r=-t.y/t.height*100,i=r*Math.tan(l(e));return`polygon(${n}% ${r}%, ${Math.max(0,n-i)}% 0%, ${Math.min(100,n+i)}% 0%)`},I=F(x,s.subArcFrame),L=F(S,c.subArcFrame),R=[{angle:this.roll,fillColor:this.needleColor(`roll`),strokeColor:`var(--border-silhouette-color)`}],z=[{angle:this.pitch,fillColor:this.needleColor(`pitch`),strokeColor:`var(--border-silhouette-color)`}],B=[{startAngle:this.minAvgRoll,endAngle:this.maxAvgRoll,fillColor:this.barColor(`roll`)}],V=[{startAngle:this.minAvgPitch,endAngle:this.maxAvgPitch,fillColor:this.barColor(`pitch`)}],H=(t,n,r,i,a,o,s,c)=>e`
      <obc-watch
        class="sub-watch"
        style="transform: rotate(${t}deg); clip-path: ${s};"
        .watchCircleType=${w.double}
        .zoomToFitArc=${!0}
        .arcFrame=${n}
        .areas=${r}
        .barAreas=${i}
        .needles=${a}
        .vessels=${[]}
        .tickmarks=${c}
        .advices=${o}
      ></obc-watch>
    `;return e`
      ${this.isSingleScale?o:H(0,c.subArcFrame,D,B,R,k,L,P)}
      ${H(90,s.subArcFrame,E,V,z,O,I,A)}
      ${H(180,c.subArcFrame,D,B,R,k,L,P)}
      ${this.isSingleScale?o:H(270,s.subArcFrame,E,V,z,O,I,A)}
    `}subAdvices(e,t){let n=[],r=e===`pitch`?this.maxPitchAdvice:this.maxRollAdvice;if(r===void 0)return n;let i=e===`pitch`?this.triggerPitchAdvice:this.triggerRollAdvice,a=Math.min(t,e===`pitch`?30:45),o=Math.min(r,a),c=i?u.triggered:u.regular;return n.push({minAngle:-a,maxAngle:-o,type:s.caution,state:c,hideMinTickmark:!0}),n.push({minAngle:o,maxAngle:a,type:s.caution,state:c,hideMaxTickmark:!0}),n}renderFullWatch(t){let n=[{startAngle:180+this.minAvgRoll,endAngle:180+this.maxAvgRoll,fillColor:this.barColor(`roll`)},{startAngle:90+this.minAvgPitch,endAngle:90+this.maxAvgPitch,fillColor:this.barColor(`pitch`)}],i=[{angle:180+this.roll,fillColor:this.needleColor(`roll`),strokeColor:`var(--border-silhouette-color)`},{angle:90+this.pitch,fillColor:this.needleColor(`pitch`),strokeColor:`var(--border-silhouette-color)`}],a=[{angle:90,type:g.main},{angle:180,type:g.main},...r(90,this.requestedPitchArcAngle),...r(180,this.requestedRollArcAngle)];return this.isSingleScale||(n.push({startAngle:this.minAvgRoll,endAngle:this.maxAvgRoll,fillColor:this.barColor(`roll`)},{startAngle:270+this.minAvgPitch,endAngle:270+this.maxAvgPitch,fillColor:this.barColor(`pitch`)}),i.push({angle:this.roll,fillColor:this.needleColor(`roll`),strokeColor:`var(--border-silhouette-color)`},{angle:270+this.pitch,fillColor:this.needleColor(`pitch`),strokeColor:`var(--border-silhouette-color)`}),a.push({angle:0,type:g.main},{angle:270,type:g.main},...r(0,this.requestedRollArcAngle),...r(270,this.requestedPitchArcAngle))),e`
      <obc-watch
        .watchCircleType=${w.double}
        .zoomToFitArc=${!1}
        .areas=${t}
        .barAreas=${n}
        .needles=${i}
        .vessels=${this.hasReadout?[]:[{size:x.large,...b(this.vesselImageSide,this.vesselImageSideSrc),transform:`rotate(${this.pitch}deg)`},{size:x.large,...b(this.vesselImageFore,this.vesselImageForeSrc),transform:`rotate(${this.roll}deg) scale(${this.normalizedScaleForeImage})`}]}
        .tickmarks=${a}
        .advices=${this.advices}
      ></obc-watch>
    `}get advices(){let e=this.requestedPitchArcAngle,t=this.requestedRollArcAngle,n=[];if(this.maxPitchAdvice!==void 0){let t=Math.min(e,30),r=Math.min(this.maxPitchAdvice,t),i=this.triggerPitchAdvice?u.triggered:u.regular;n.push({minAngle:90-t,maxAngle:90-r,type:s.caution,state:i,hideMinTickmark:!0}),n.push({minAngle:90+r,maxAngle:90+t,type:s.caution,state:i,hideMaxTickmark:!0}),this.isSingleScale||(n.push({minAngle:270-t,maxAngle:270-r,type:s.caution,state:i,hideMinTickmark:!0}),n.push({minAngle:270+r,maxAngle:270+t,type:s.caution,state:i,hideMaxTickmark:!0}))}if(this.maxRollAdvice!==void 0){let e=Math.min(t,45),r=Math.min(this.maxRollAdvice,e),i=this.triggerRollAdvice?u.triggered:u.regular;n.push({minAngle:180-e,maxAngle:180-r,type:s.caution,state:i,hideMinTickmark:!0}),n.push({minAngle:180+r,maxAngle:180+e,type:s.caution,state:i,hideMaxTickmark:!0}),this.isSingleScale||(n.push({minAngle:-e,maxAngle:-r,type:s.caution,state:i,hideMinTickmark:!0}),n.push({minAngle:r,maxAngle:e,type:s.caution,state:i,hideMaxTickmark:!0}))}return n}static{this.styles=[O,m`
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

      .readout {
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `]}};p([a({type:String})],P.prototype,`type`,void 0),p([a({type:Number})],P.prototype,`pitch`,void 0),p([a({type:Number})],P.prototype,`roll`,void 0),p([a({type:Number})],P.prototype,`minAvgPitch`,void 0),p([a({type:Number})],P.prototype,`maxAvgPitch`,void 0),p([a({type:Number})],P.prototype,`minAvgRoll`,void 0),p([a({type:Number})],P.prototype,`maxAvgRoll`,void 0),p([a({type:String})],P.prototype,`vesselImageFore`,void 0),p([a({type:String})],P.prototype,`vesselImageSide`,void 0),p([a({type:Object,attribute:!1})],P.prototype,`vesselImageForeSrc`,void 0),p([a({type:Object,attribute:!1})],P.prototype,`vesselImageSideSrc`,void 0),p([a({type:Number})],P.prototype,`scaleForeImage`,void 0),p([a({type:Number})],P.prototype,`maxPitchAdvice`,void 0),p([a({type:Number})],P.prototype,`maxRollAdvice`,void 0),p([a({type:Boolean})],P.prototype,`triggerPitchAdvice`,void 0),p([a({type:Boolean})],P.prototype,`triggerRollAdvice`,void 0),p([a({type:String})],P.prototype,`priority`,void 0),p([a({type:Array,attribute:!1})],P.prototype,`priorityElements`,void 0),p([a({type:Boolean})],P.prototype,`hasReadout`,void 0),p([a({type:String})],P.prototype,`pitchLabel`,void 0),p([a({type:String})],P.prototype,`rollLabel`,void 0),p([a({type:String})],P.prototype,`unit`,void 0),p([a({type:Number})],P.prototype,`fractionDigits`,void 0),p([a({type:Boolean})],P.prototype,`zoomToFitArc`,void 0),p([a({type:Number})],P.prototype,`arcAngle`,void 0),p([a({type:Number})],P.prototype,`pitchArcAngle`,void 0),p([a({type:Number})],P.prototype,`rollArcAngle`,void 0),P=p([d(`obc-pitch-roll`)],P);export{P as ObcPitchRoll,k as PitchRollPriorityElement,A as PitchRollType};