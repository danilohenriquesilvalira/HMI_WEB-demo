import{$r as e,Bn as t,H as n,St as r,Xr as i,Yr as a,Zr as o,_t as s,ei as c,gr as l,gt as u,ii as d,mr as f,ri as p,ti as m,vr as h,xt as g}from"./index-CmsU_36H.js";import{a as _,i as v,r as y}from"./arc-frame-B66gQ8iX.js";import{i as b,n as x,r as S,t as C}from"./vessel-U3WacVCT.js";import{l as w,u as T}from"./watch-CP9pGBhk.js";import{r as E}from"./readout-CzMhygLb.js";import{a as D,r as O,t as k}from"./center-readout-DoWhjQKX.js";import{a as A,s as j}from"./advice-B3G8Q8f7.js";var M=function(e){return e.singleScale=`single-scale`,e.dualScale=`dual-scale`,e}({}),N=function(e){return e.pitch=`pitch`,e.roll=`roll`,e.heave=`heave`,e}({}),P=200,F=32,I=2,L=24,R=184-T(w.double),z=10;function B(e){return{width:e.outerR-e.innerR,height:2*e.capRadius*Math.sin(l(e.pitchDeg))}}function V(e,t,n,r,i,a){let o=Math.max(0,n-e,e-i),s=Math.max(0,r-t,t-a);return Math.hypot(o,s)}var H=class extends i{constructor(...e){super(...e),this.type=`single-scale`,this.pitch=0,this.roll=0,this.heave=0,this.minAvgPitch=0,this.maxAvgPitch=0,this.minAvgRoll=0,this.maxAvgRoll=0,this.minTrendHeave=0,this.maxTrendHeave=0,this.heaveRange=10,this.pitchArcAngle=30,this.rollArcAngle=45,this.zoomToFitArc=!1,this.hasReadout=!1,this.pitchLabel=`Pitch`,this.rollLabel=`Roll`,this.heaveLabel=`Heave`,this.unit=`DEG`,this.heaveUnit=`m`,this.fractionDigits=0,this.vesselImageFore=C.psvFore,this.vesselImageSide=C.psvSide,this._palette=new n(this),this.scaleForeImage=1,this.maxPitchAdvice=void 0,this.maxRollAdvice=void 0,this.triggerPitchAdvice=!1,this.triggerRollAdvice=!1,this.heaveAdvice=[],this.priority=t.regular,this.priorityElements=[`pitch`,`roll`,`heave`]}priorityFor(e){return(Array.isArray(this.priorityElements)?this.priorityElements:[]).includes(e)?this.priority:t.regular}needleColor(e){return this.priorityFor(e)===t.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}barColor(e){return this.priorityFor(e)===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}get normalizedScaleForeImage(){return Number.isFinite(this.scaleForeImage)?f(this.scaleForeImage,0,2):1}get isDualScale(){return this.type===`dual-scale`}get showsReadout(){return this.hasReadout&&!this.isDualScale}get requestedPitchArcAngle(){return Math.min(88,v(this.pitchArcAngle,30))}get requestedRollArcAngle(){let e=v(this.rollArcAngle,45),t=90-this.requestedPitchArcAngle;return f(e,I,t)}render(){let t=this.requestedPitchArcAngle,n=this.requestedRollArcAngle,r=`-${P} -${P} 400 400`,i=this.zoomToFitArc?this.zoomLayout(t,n):void 0,a=i?.band??{outerR:184,innerR:T(w.double),capRadius:184,pitchDeg:t};return e`
      <div class="container">
        <svg viewBox=${r}>
          ${this.showsReadout?o:this.renderCrosshair()}
          ${this.renderOverlayVessels()}
          ${this.zoomToFitArc||this.isDualScale?o:this.renderComplement(t)}
          ${this.renderHeaveColumn(a)}
        </svg>
        ${i?this.renderZoomedArcs(i):this.renderFullWatch(t,n)}
        ${this.showsReadout?e`<div class="readout">
                ${D([{value:this.pitch,label:this.pitchLabel,unit:this.unit,fractionDigits:this.fractionDigits,size:E.large,priority:this.priorityFor(`pitch`)},{value:this.roll,label:this.rollLabel,unit:this.unit,fractionDigits:this.fractionDigits,size:E.large,priority:this.priorityFor(`roll`)},{value:this.heave,label:this.heaveLabel,unit:this.heaveUnit,fractionDigits:this.fractionDigits,size:E.large,priority:this.priorityFor(`heave`)}],k.stacked)}
              </div>`:o}
      </div>
    `}renderCrosshair(){let e=this.isDualScale?-184:0;return c`
      <line
        x1=${-184} y1="0" x2=${184} y2="0"
        stroke="var(--instrument-frame-tertiary-color)"
        vector-effect="non-scaling-stroke"
      />
      <line
        x1="0" y1=${e} x2="0" y2=${184}
        stroke="var(--instrument-frame-tertiary-color)"
        vector-effect="non-scaling-stroke"
      />
    `}renderOverlayVessels(){if(!this.zoomToFitArc||this.isDualScale||this.showsReadout)return o;let e=1.4;return c`
      <g style="transform: rotate(${this.pitch}deg) scale(${e}) translate(-80px, -80px);">
        ${S(b(this.vesselImageSide,this.vesselImageSideSrc),this._palette.current)}
      </g>
      <g style="transform: rotate(${this.roll}deg) scale(${e*this.normalizedScaleForeImage}) translate(-80px, -80px);">
        ${S(b(this.vesselImageFore,this.vesselImageForeSrc),this._palette.current)}
      </g>
    `}renderComplement(e){let t=l(e),n=-184*Math.cos(t),r=-184*Math.sin(t),i=184*Math.cos(t),a=-184*Math.sin(t);return c`
      <path
        d="M ${n} ${r} A ${184} ${184} 0 0 1 ${i} ${a}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        vector-effect="non-scaling-stroke"
      />
    `}renderHeaveColumn(e){let{width:t,height:n}=B(e),r=n,i=-(e.outerR+e.innerR)/2;if(this.isDualScale){i=0;let n=e.innerR-z,a=t/2,o=n>a?Math.sqrt(n*n-a*a):0;r=Math.min(r,2*o)}let a=L*Math.min(1,t/R),o=j({height:r,width:t,scaleWidth:a,minValue:-this.heaveRange,maxValue:this.heaveRange},[{min:this.minTrendHeave,max:this.maxTrendHeave}],{value:this.heave},{container:`var(--instrument-frame-primary-color)`},{hideContainer:!1,off:!1,priority:this.priorityFor(`heave`)},{mainTickmarks:[],primaryTickmarkInterval:0,secondaryTickmarkInterval:A(r,this.heaveRange)},this.heaveAdvices),s=this.isDualScale?``:` scale(-1, 1)`;return c`<g transform="translate(${i}, 0)${s}">${o}</g>`}get heaveAdvices(){return this.heaveAdvice.map(e=>{let t=this.maxTrendHeave>=e.min&&this.minTrendHeave<=e.max?u.triggered:e.hinted?u.hinted:u.regular;return{...e,state:t}})}zoomLayout(e,t){let n=T(w.double),r=e=>{let t=[{startAngle:-e,endAngle:e,roundOutsideCut:!0,roundInsideCut:!0}],r=y({areas:t,outerRadius:184,innerRadius:n,extension:48,targetSize:448}),i=_(r,184+r.radiusOffset,184,P),a=400/i.width;return{subArcFrame:i,outerR:(184+r.radiusOffset)*a,innerR:(n+r.radiusOffset)*a}},i=r(e),a=r(t),o=(e,t,n,r)=>{let i=n-e,a=r-t,o=Math.hypot(i,a);return i>0&&a>0?o:-o},s=(e,t)=>{let n=Math.cos(e),r=Math.sin(e),s=Math.cos(t),c=Math.sin(t),l=i.innerR*r,u=i.outerR-184-i.innerR*n,d=i.outerR*r,f=i.outerR-184-i.outerR*n,p=184-a.outerR+a.innerR*s,m=-a.innerR*c,h=184-a.outerR+a.outerR*s,g=-a.outerR*c;return Math.min(o(l,u,p,m),o(d,f,h,g))},c=l(e),u=l(t);if(s(c,u)<F){let e=0,t=1;for(let n=0;n<40;n++){let n=(e+t)/2;s(c*n,u*n)>=F?e=n:t=n}c*=e,u*=e}let d=Math.max(I,h(c)),f=Math.max(I,h(u)),p=e=>({outerR:184,innerR:184-(i.outerR-i.innerR),capRadius:i.outerR,pitchDeg:e});if(!this.isDualScale){let e=p(d),{width:t,height:n}=B(e),r=-e.innerR,i=r-t,o=n/2,s=e=>{let t=Math.cos(e),n=Math.sin(e),s=-a.outerR*n,c=184-a.outerR+a.outerR*t,l=-a.innerR*n,u=184-a.outerR+a.innerR*t;return Math.min(V(s,c,i,-o,r,o),V(l,u,i,-o,r,o))};if(s(l(f))<F){let e=0,t=f;for(let n=0;n<40;n++){let n=(e+t)/2;s(l(n))>=F?e=n:t=n}f=Math.max(I,e)}}return{pitchFrame:i,rollFrame:a,pitchClampedDeg:d,rollClampedDeg:f,band:p(d)}}renderZoomedArcs(t){let{pitchFrame:n,rollFrame:i,pitchClampedDeg:a,rollClampedDeg:s}=t,c=e=>[{startAngle:-e,endAngle:e,roundOutsideCut:!0,roundInsideCut:!0}],u=(e,t)=>{let n=-t.x/t.width*100,r=-t.y/t.height*100,i=r*Math.tan(l(e));return`polygon(${n}% ${r}%, ${Math.max(0,n-i)}% 0%, ${Math.min(100,n+i)}% 0%)`},d=(e,t,n,i,a,o,s,l,d)=>({arcFrame:t.subArcFrame,areas:c(n),barAreas:[{startAngle:a,endAngle:o,fillColor:this.barColor(e)}],needles:[{angle:i,fillColor:this.needleColor(e),strokeColor:`var(--border-silhouette-color)`}],advices:this.subAdvices(n,s,l,d),tickmarks:[{angle:0,type:g.main},...r(0,n)],clipPath:u(n,t.subArcFrame)}),f=d(`pitch`,n,a,this.pitch,this.minAvgPitch,this.maxAvgPitch,this.maxPitchAdvice,this.triggerPitchAdvice,30),p=d(`roll`,i,s,this.roll,this.minAvgRoll,this.maxAvgRoll,this.maxRollAdvice,this.triggerRollAdvice,45),m=(t,n)=>e`
      <obc-watch
        class="sub-watch"
        style="transform: rotate(${t}deg); clip-path: ${n.clipPath};"
        .watchCircleType=${w.double}
        .zoomToFitArc=${!0}
        .arcFrame=${n.arcFrame}
        .areas=${n.areas}
        .barAreas=${n.barAreas}
        .needles=${n.needles}
        .vessels=${[]}
        .tickmarks=${n.tickmarks}
        .advices=${n.advices}
      ></obc-watch>
    `;return e`
      ${m(90,f)} ${m(180,p)}
      ${this.isDualScale?e`${m(270,f)} ${m(0,p)}`:o}
    `}subAdvices(e,t,n,r){if(t===void 0)return[];let i=Math.min(e,r),a=Math.min(t,i),o=n?u.triggered:u.regular;return[{minAngle:-i,maxAngle:-a,type:s.caution,state:o,hideMinTickmark:!0},{minAngle:a,maxAngle:i,type:s.caution,state:o,hideMaxTickmark:!0}]}renderFullWatch(t,n){let i=(e,t)=>({startAngle:e-t,endAngle:e+t,roundOutsideCut:!0,roundInsideCut:!0}),a=[i(90,t),i(180,n)],o=[{angle:90,type:g.main},{angle:180,type:g.main},...r(90,t),...r(180,n)],s=[{startAngle:90+this.minAvgPitch,endAngle:90+this.maxAvgPitch,fillColor:this.barColor(`pitch`)},{startAngle:180+this.minAvgRoll,endAngle:180+this.maxAvgRoll,fillColor:this.barColor(`roll`)}],c=[{angle:90+this.pitch,fillColor:this.needleColor(`pitch`),strokeColor:`var(--border-silhouette-color)`},{angle:180+this.roll,fillColor:this.needleColor(`roll`),strokeColor:`var(--border-silhouette-color)`}];return this.isDualScale&&(a.push(i(270,t),i(0,n)),o.push({angle:270,type:g.main},{angle:0,type:g.main},...r(270,t),...r(0,n)),s.push({startAngle:270+this.minAvgPitch,endAngle:270+this.maxAvgPitch,fillColor:this.barColor(`pitch`)},{startAngle:this.minAvgRoll,endAngle:this.maxAvgRoll,fillColor:this.barColor(`roll`)}),c.push({angle:270+this.pitch,fillColor:this.needleColor(`pitch`),strokeColor:`var(--border-silhouette-color)`},{angle:this.roll,fillColor:this.needleColor(`roll`),strokeColor:`var(--border-silhouette-color)`})),e`
      <obc-watch
        .watchCircleType=${w.double}
        .zoomToFitArc=${!1}
        .areas=${a}
        .barAreas=${s}
        .needles=${c}
        .vessels=${this.isDualScale||this.showsReadout?[]:[{size:x.large,...b(this.vesselImageSide,this.vesselImageSideSrc),transform:`rotate(${this.pitch}deg)`},{size:x.large,...b(this.vesselImageFore,this.vesselImageForeSrc),transform:`rotate(${this.roll}deg) scale(${this.normalizedScaleForeImage})`}]}
        .tickmarks=${o}
        .advices=${this.advices(t,n)}
      ></obc-watch>
    `}advices(e,t){let n=[],r=(e,t,r,i,a)=>{if(r===void 0)return;let o=Math.min(t,a),c=Math.min(r,o),l=i?u.triggered:u.regular;n.push({minAngle:e-o,maxAngle:e-c,type:s.caution,state:l,hideMinTickmark:!0}),n.push({minAngle:e+c,maxAngle:e+o,type:s.caution,state:l,hideMaxTickmark:!0})};return r(90,e,this.maxPitchAdvice,this.triggerPitchAdvice,30),r(180,t,this.maxRollAdvice,this.triggerRollAdvice,45),this.isDualScale&&(r(270,e,this.maxPitchAdvice,this.triggerPitchAdvice,30),r(0,t,this.maxRollAdvice,this.triggerRollAdvice,45)),n}static{this.styles=[O,m`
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
    `]}};p([a({type:String})],H.prototype,`type`,void 0),p([a({type:Number})],H.prototype,`pitch`,void 0),p([a({type:Number})],H.prototype,`roll`,void 0),p([a({type:Number})],H.prototype,`heave`,void 0),p([a({type:Number})],H.prototype,`minAvgPitch`,void 0),p([a({type:Number})],H.prototype,`maxAvgPitch`,void 0),p([a({type:Number})],H.prototype,`minAvgRoll`,void 0),p([a({type:Number})],H.prototype,`maxAvgRoll`,void 0),p([a({type:Number})],H.prototype,`minTrendHeave`,void 0),p([a({type:Number})],H.prototype,`maxTrendHeave`,void 0),p([a({type:Number})],H.prototype,`heaveRange`,void 0),p([a({type:Number})],H.prototype,`pitchArcAngle`,void 0),p([a({type:Number})],H.prototype,`rollArcAngle`,void 0),p([a({type:Boolean})],H.prototype,`zoomToFitArc`,void 0),p([a({type:Boolean})],H.prototype,`hasReadout`,void 0),p([a({type:String})],H.prototype,`pitchLabel`,void 0),p([a({type:String})],H.prototype,`rollLabel`,void 0),p([a({type:String})],H.prototype,`heaveLabel`,void 0),p([a({type:String})],H.prototype,`unit`,void 0),p([a({type:String})],H.prototype,`heaveUnit`,void 0),p([a({type:Number})],H.prototype,`fractionDigits`,void 0),p([a({type:String})],H.prototype,`vesselImageFore`,void 0),p([a({type:String})],H.prototype,`vesselImageSide`,void 0),p([a({type:Object,attribute:!1})],H.prototype,`vesselImageForeSrc`,void 0),p([a({type:Object,attribute:!1})],H.prototype,`vesselImageSideSrc`,void 0),p([a({type:Number})],H.prototype,`scaleForeImage`,void 0),p([a({type:Number})],H.prototype,`maxPitchAdvice`,void 0),p([a({type:Number})],H.prototype,`maxRollAdvice`,void 0),p([a({type:Boolean})],H.prototype,`triggerPitchAdvice`,void 0),p([a({type:Boolean})],H.prototype,`triggerRollAdvice`,void 0),p([a({type:Array})],H.prototype,`heaveAdvice`,void 0),p([a({type:String})],H.prototype,`priority`,void 0),p([a({type:Array,attribute:!1})],H.prototype,`priorityElements`,void 0),H=p([d(`obc-pitch-roll-heave`)],H);export{H as ObcPitchRollHeave,M as ObcPitchRollHeaveType,N as PitchRollHeavePriorityElement};