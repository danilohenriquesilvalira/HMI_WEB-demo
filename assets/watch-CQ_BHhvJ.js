import{$r as e,An as t,Bn as n,Dn as r,En as i,H as a,Jr as o,Mn as s,On as c,Xr as l,Y as u,Yr as d,Zr as f,_r as p,ai as m,bt as h,ei as g,fn as _,gr as v,ii as y,ni as b,pn as x,ri as S,ti as C,vt as w,wn as T,wt as ee,yt as E,zn as D}from"./index-BEPnIv44.js";import{t as O}from"./circle-vpVmg9jQ.js";import"./svghelpers-Cm93lyKa.js";import{a as te,i as k,n as ne,r as re,t as A}from"./radial-frame-ut3Fiqk-.js";import{t as j}from"./roundedArch-Ck2gAYhi.js";import{a as ie,i as ae,n as M,o as oe,r as N,t as se}from"./vessel-DlwALqBT.js";import{a as P,d as ce,f as le,g as ue,i as F,m as de,n as I,p as L,u as R}from"./rot-renderer-4PI5NkSX.js";import{n as z,t as B}from"./rate-of-turn.controller-BQLMFFMm.js";import{a as V,i as H,r as fe,t as pe}from"./label-zGqQWZIi.js";import{a as me,i as he,r as ge,t as _e}from"./environment-DSwksw2L.js";var ve=C`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  overflow: hidden;
}

svg {
  display: block;
}

svg.cropped {
  /* A cropped frame paints its arc outside the viewBox before \`rotation\`
     swings it into view; the host's overflow rule is what clips. */
  overflow: visible;
}

.label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  font-size: calc(12px / var(--scale, 1));
  fill: var(--element-neutral-color);
  dominant-baseline: central;
  text-anchor: middle;
}

.label.left {
    text-anchor: end;
  }

.label.right {
    text-anchor: start;
  }

.label.north-marker {
  fill: var(--element-active-inverted-color);
}

.label.inside.left {
    text-anchor: start;
  }

.label.inside.right {
    text-anchor: end;
  }
`,ye=m({BAND_INNER_RADIUS:()=>112,BAND_OUTER_RADIUS:()=>160,LANE_DIVIDER_RADIUS:()=>124,LANE_DIVIDER_WIDTH:()=>8,OUTER_RING_RADIUS:()=>184,ObcWatch:()=>$,PRIMARY_SUBBAND_INNER_RADIUS:()=>128,PRIMARY_SUBBAND_NEEDLE_LENGTH:()=>32,RotPosition:()=>F,RotType:()=>P,SECONDARY_LANE_RADIUS:()=>116,SECONDARY_LINE_WIDTH:()=>8,TickmarkStyle:()=>h,VesselImage:()=>se,VesselImageSize:()=>M,WatchCircleType:()=>U,innerRingRadiusFor:()=>Y,renderVesselArt:()=>N,vesselArt:()=>ae,vesselImageSrcFor:()=>ie,vesselImages:()=>oe}),U=function(e){return e.single=`single`,e.double=`double`,e.doubleThin=`doubleThin`,e.triple=`triple`,e}({}),W=160,G=112,K=136,q=88,be=G,xe=W,Se=8,Ce=8,we=116,Te=124,J=128,Ee=32;function Y(e){switch(e){case`single`:return W;case`double`:return G;case`doubleThin`:return K;case`triple`:return q;default:throw Error(`Unknown WatchCircleType: ${e}`)}}var X=4,Z=4,Q=188,De=Q+_e,$=class extends l{constructor(...e){super(...e),this._setpointId=`watch-setpoint-${Math.random().toString(36).slice(2,9)}`,this._newSetpointId=`watch-new-setpoint-${Math.random().toString(36).slice(2,9)}`,this.state=D.active,this.priority=n.regular,this.watchCircleType=`single`,this.hasBackgroundCircle=!1,this.northArrow=!1,this.northMarker=!1,this.atAngleSetpoint=!1,this.angleSetpointAtZeroDeadband=.5,this.setpointOverride=!1,this.touching=!1,this.animateSetpoint=!1,this._setpointCssAngle=0,this._setpointCssAngleInit=!1,this.areas=[],this.barAreas=[],this.roundBandCuts=!1,this.splitBand=!1,this.needles=[],this.tickmarks=[],this.tickmarksInside=!1,this.tickmarkStyle=h.regular,this.advices=[],this.crosshairEnabled=!1,this.crosshairCenterCutout=!1,this.showLabels=!1,this.insideLabelsFlush=!1,this.vessels=[],this.windKnots=null,this.windFromDirectionDeg=null,this.windSymbolRadius=null,this.current=null,this.currentFromDirectionDeg=null,this.currentSymbolRadius=null,this.currentIconCentered=!1,this.scaleCurrentIcon=1,this.starboardPortIndicator=!1,this.clipTop=0,this.clipBottom=0,this.clipLeft=0,this.clipRight=0,this.endLabelsMaxMin=!1,this.scaleWindIcon=1,this.zoomToFitArc=!1,this.tickFadeAngle=0,this.rotPosition=F.innerCircle,this.rotStartAngle=0,this.rotEndAngle=0,this.rotPortStarboard=!1,this.rotAtZeroDeadband=I,this.rotDotAnimationFactor=18,this._legacyRotationsPerMinute=0,this._resizeController=new u(this,{}),this._palette=new a(this),this._rOff=0,this._labelsHidden=!1,this._hostSizePinned=!1}set rotationsPerMinute(e){this._legacyRotationsPerMinute=e}get rotationsPerMinute(){return this._legacyRotationsPerMinute}get _effectiveRpm(){return this.rateOfTurnDegreesPerMinute==null?this._legacyRotationsPerMinute:this.rateOfTurnDegreesPerMinute/360*this.rotDotAnimationFactor}firstUpdated(e){super.firstUpdated(e),te(this._resizeController,this.renderRoot)}willUpdate(e){if(super.willUpdate(e),this._rotController&&(e.has(`rateOfTurnDegreesPerMinute`)||e.has(`rotDotAnimationFactor`)||e.has(`rotationsPerMinute`))&&(this._rotController.rotationsPerMinute=this._effectiveRpm),e.has(`newAngleSetpoint`)&&this.animateSetpoint){let n=e.get(`newAngleSetpoint`);if(n!==void 0&&this.newAngleSetpoint===void 0){this._departingNewAngleSetpoint=n,clearTimeout(this._animationTimer);let e=t(this);this._animationTimer=setTimeout(()=>{this._departingNewAngleSetpoint=void 0},e)}}}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._animationTimer),this._rotController=z(this,this._rotController)}updated(e){super.updated(e),this._hostSizePinned=A(this,this.arcFrame?void 0:this._ownFrame,this._hostSizePinned);let t=this.rotType?this.renderRoot.querySelector(`#rot-spinner`):null;t?this._rotController&&this._rotController.el===t||(this._rotController=z(this,this._rotController),this._rotController=new B(this,t,this._effectiveRpm)):this._rotController=z(this,this._rotController)}get innerRingRadius(){return Y(this.watchCircleType)}_bandRadius(e){return e+this._rOff}watchCircle(){let e=[],t=this.hasBackgroundCircle&&this.state!==D.off?g`
        <circle
          cx="0"
          cy="0"
          r="${this._bandRadius(184)}"
          fill="var(--instrument-frame-primary-color)"
          stroke="none"
        />`:void 0,n=this.hasBackgroundCircle&&this.areas.length>0?g`
        <circle
          cx="0"
          cy="0"
          r="${this._bandRadius(184)}"
          fill="none"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="1"
          vector-effect="non-scaling-stroke"
        />`:void 0;if(this.state!==D.off){if(e.push(g`
        <circle
          cx="0"
          cy="0"
          r="${this._bandRadius(172)}"
          stroke="var(--instrument-frame-primary-color)"
          fill="none"
          stroke-width="24"
        />`),this.watchCircleType!==`single`){let t=this._bandRadius(W),n=this._bandRadius(this.watchCircleType===`doubleThin`?K:G),r=(t+n)/2,i=t-n;this.splitBand&&this.watchCircleType===`double`?e.push(...this.splitBandTracks()):this.roundBandCuts&&this.areas.length>0?e.push(...this.areas.map(e=>g`<path d=${j({startAngle:e.startAngle,endAngle:e.endAngle,R:t,r:n,roundOutsideCut:e.roundOutsideCut,roundInsideCut:e.roundInsideCut,roundRadius:e.roundRadius})} fill="var(--instrument-frame-secondary-color)" stroke=${e.outlined?`var(--instrument-frame-tertiary-color)`:`var(--instrument-frame-secondary-color)`} stroke-width="1" vector-effect="non-scaling-stroke" />`)):e.push(g`
            <circle cx="0" cy="0" r=${r} stroke="var(--instrument-frame-secondary-color)" stroke-width=${i} fill="none" />
            <circle cx="0" cy="0" r=${t} stroke="var(--instrument-frame-secondary-color)" stroke-width="1" fill="none" vector-effect="non-scaling-stroke" />
            <circle cx="0" cy="0" r=${n} stroke="var(--instrument-frame-secondary-color)" stroke-width="1" fill="none" vector-effect="non-scaling-stroke" />
        `)}if(this.watchCircleType===`triple`){let t=this._bandRadius(G),n=this._bandRadius(q),r=(t+n)/2,i=t-n;e.push(g`<circle cx="0" cy="0" r=${r} stroke="var(--instrument-frame-primary-color)" stroke-width=${i} fill="none" />`)}}let r=Math.max(200,184+this._rOff+50),i=e;if(this.areas.length>0){let a=this.areas.map(e=>j({startAngle:e.startAngle,endAngle:e.endAngle,R:this._bandRadius(184),r:this._bandRadius(this.innerRingRadius),roundOutsideCut:e.roundOutsideCut,roundInsideCut:e.roundInsideCut,roundRadius:e.roundRadius}));i=[g`<mask id="cutMask">
        <rect x="${-r}" y="${-r}" width="${r*2}" height="${r*2}" fill="black" />
        ${a.map(e=>g`<path d=${e} fill="white" vector-effect="non-scaling-stroke" stroke="white" stroke-width="1"/>`)}
      </mask>`,g`<clipPath id="rot-arc-clip">${this.areas.map(e=>g`<path d=${j({startAngle:e.startAngle,endAngle:e.endAngle,R:184+this._rOff+20,r:0,roundOutsideCut:e.roundOutsideCut,roundInsideCut:e.roundInsideCut})} />`)}</clipPath>`,...t?[t]:[],g`<g mask="url(#cutMask)">${e}</g>`,...n?[n]:[]],this.hasBackgroundCircle||a.forEach(e=>{i.push(g`<path d=${e} fill="none" stroke="var(--instrument-frame-tertiary-color)" vector-effect="non-scaling-stroke"/>`)})}else t&&(i=[t,...e]),this.state===D.off?i.push(g`
          ${O(`innerRing`,{radius:this._bandRadius(184),strokeWidth:1,strokeColor:`var(--instrument-frame-tertiary-color)`,strokePosition:`center`,fillColor:`none`})}
        `):(i.push(O(`outerRing`,{radius:this._bandRadius(184),strokeWidth:1,strokeColor:`var(--instrument-frame-tertiary-color)`,strokePosition:`center`,fillColor:`none`})),i.push(g`
          ${O(`innerRing`,{radius:this._bandRadius(this.innerRingRadius),strokeWidth:1,strokeColor:`var(--instrument-frame-tertiary-color)`,strokePosition:`center`,fillColor:`none`})}
        `));return i}_renderTickFadeDefs(){if(this.tickFadeAngle<=0||this.areas.length===0)return f;let e=this.areas[0],t=e.endAngle-e.startAngle,n=Math.min(this.tickFadeAngle,t/4);if(n<.5)return f;let{startAngle:r,endAngle:i}=e,a=184+this._rOff+200,o=e=>a*Math.sin(v(e)),s=e=>-a*Math.cos(v(e)),c=(e,t)=>{let n=o(e),r=s(e),i=o(t),c=s(t),l=+(t-e>180);return`M 0 0 L ${n} ${r} A ${a} ${a} 0 ${l} 1 ${i} ${c} Z`},l=(this._bandRadius(184)+this._bandRadius(this.innerRingRadius))/2,u=e=>l*Math.sin(v(e)),d=e=>-l*Math.cos(v(e));return g`
      <defs>
        <linearGradient id="tickFadeL" gradientUnits="userSpaceOnUse"
          x1="${u(r)}" y1="${d(r)}"
          x2="${u(r+n)}" y2="${d(r+n)}">
          <stop offset="0" stop-color="black" />
          <stop offset="1" stop-color="white" />
        </linearGradient>
        <linearGradient id="tickFadeR" gradientUnits="userSpaceOnUse"
          x1="${u(i-n)}" y1="${d(i-n)}"
          x2="${u(i)}" y2="${d(i)}">
          <stop offset="0" stop-color="white" />
          <stop offset="1" stop-color="black" />
        </linearGradient>
        <mask id="tickFadeMask" maskUnits="userSpaceOnUse"
          x="${-a}" y="${-a}" width="${a*2}" height="${a*2}">
          <path d="${c(r+n,i-n)}" fill="white" />
          <path d="${c(r,r+n)}" fill="url(#tickFadeL)" />
          <path d="${c(i-n,i)}" fill="url(#tickFadeR)" />
        </mask>
      </defs>
    `}renderCrosshair(e,t,n){let r=!!t&&t.positions.length>0,i=r||n!==void 0,a=r?Math.max(...t.positions.map(e=>Math.abs(e.x===0?e.y:e.x))):0,o=r?3/t.scale:0;return g`
      ${i?g`
        <defs>
          <mask
            id="crosshair-label-mask"
            maskUnits="userSpaceOnUse"
            x="-${e}" y="-${e}"
            width="${e*2}" height="${e*2}"
          >
            <rect x="-${e}" y="-${e}" width="${e*2}" height="${e*2}" fill="white"/>
            ${r?g`
            <!-- Annular ring knockout: hide crosshair between labels and inner ring -->
            <circle cx="0" cy="0" r="${t.innerRingRadius}" fill="black"/>
            <circle cx="0" cy="0" r="${a-o}" fill="white"/>
            <!-- Per-label rectangular knockouts -->
            ${t.positions.map(e=>{let n=12/t.scale+3/t.scale*2;return g`
                <rect
                  x="${e.x-n/2}" y="${e.y-n/2}"
                  width="${n}" height="${n}"
                  fill="black"
                  transform="rotate(${-(t.rotation??0)})"
                  transform-origin="${e.x} ${e.y}"
                />
              `})}`:f}
            ${n===void 0?f:g`<circle cx="0" cy="0" r="${n}" fill="black"/>`}
          </mask>
        </defs>`:f}
      <g mask=${i?`url(#crosshair-label-mask)`:f}>
        <line
          x1="-${e}"
          y1="0"
          x2="${e}"
          y2="0"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="1"
          vector-effect="non-scaling-stroke"
        />
        <line
          x1="0"
          y1="-${e}"
          x2="0"
          y2="${e}"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="1"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}splitBandTracks(){let e=`var(--instrument-frame-secondary-color)`;if(this.areas.length===0){let t=(this._bandRadius(128)+this._bandRadius(160))/2;return[g`<circle cx="0" cy="0" r=${this._bandRadius(116)} stroke=${e} stroke-width=${8} fill="none" />`,g`<circle cx="0" cy="0" r=${t} stroke=${e} stroke-width=${32} fill="none" />`]}return this.areas.flatMap(t=>[g`<path d=${j({startAngle:t.startAngle,endAngle:t.endAngle,R:this._bandRadius(120),r:this._bandRadius(112),roundOutsideCut:!0,roundInsideCut:!0,roundRadius:4})} fill=${e} stroke=${e} stroke-width="1" vector-effect="non-scaling-stroke" />`,g`<path d=${j({startAngle:t.startAngle,endAngle:t.endAngle,R:this._bandRadius(160),r:this._bandRadius(128),roundOutsideCut:!0,roundInsideCut:!0})} fill=${e} stroke=${e} stroke-width="1" vector-effect="non-scaling-stroke" />`])}renderBars(){return this.barAreas.length===0?f:this.barAreas.map((e,t)=>{let n=Math.min(e.startAngle,e.endAngle),r=Math.max(e.startAngle,e.endAngle);if(this.splitBand&&this.areas.length>0)for(let e of this.areas)Math.abs(n-e.startAngle)<=.01&&(n-=Z),Math.abs(r-e.endAngle)<=.01&&(r+=Z);let i=j({r:this._bandRadius(e.innerRadius??G),R:this._bandRadius(e.outerRadius??W),startAngle:n,endAngle:r,roundInsideCut:!1,roundOutsideCut:!1}),a=(e.outerRadius??W)+this._rOff+40,o=g`<mask id="barMask-${t}">
        <rect x="${-a}" y="${-a}" width="${a*2}" height="${a*2}" fill="black" />
        <path d=${j({r:1,R:a,startAngle:n,endAngle:r,roundInsideCut:!1,roundOutsideCut:!1})} fill="white" />
      </mask>`,s=(this.roundBandCuts||this.splitBand)&&this.areas.length>0?g`<mask id="barTrackMask-${t}">
              <rect x="${-a}" y="${-a}" width="${a*2}" height="${a*2}" fill="black" />
              ${this.areas.map(t=>g`<path d=${j({startAngle:t.startAngle,endAngle:t.endAngle,R:this._bandRadius(this.splitBand?160:e.outerRadius??W),r:this._bandRadius(this.splitBand?128:e.innerRadius??G),roundOutsideCut:this.splitBand||t.roundOutsideCut,roundInsideCut:this.splitBand||t.roundInsideCut,roundRadius:this.splitBand?void 0:t.roundRadius})} fill="white" stroke="white" stroke-width="1" vector-effect="non-scaling-stroke" />`)}
            </mask>`:f;return g`
        ${o}
        ${s}
        <g mask=${this.areas.length>0&&!this.splitBand?`url(#cutMask)`:f}>
        <g mask=${s===f?f:`url(#barTrackMask-${t})`}>
        <path
          d=${i}
          fill=${e.fillColor}
          stroke=${e.fillColor}
          stroke-width="1"
          vector-effect="non-scaling-stroke"
          mask="url(#barMask-${t})"
          />
          </g>
          </g>
          `})}renderNeedles(){return this.needles.length===0?f:this.needles.map(e=>g`
        <rect
          transform="rotate(${e.angle})"
          x="-4" y="${-this._bandRadius(W)}" width="8" height="${e.length??48}" rx="4"
          fill=${e.fillColor}
          stroke=${e.strokeColor}
          stroke-width="1"
          vector-effect="non-scaling-stroke"
          paint-order="stroke fill"
        />
      `)}getScale({width:e,height:t}){let n=k(this),r=Math.min(n.width/e,n.height/t);return!Number.isFinite(r)||r<=0?1:r}getLabelWidthPx(){return this.padding!==void 0||this.tickmarksInside?0:this.showLabels?16:re(this.tickmarks.map(e=>e.text))}render(){let t,n,r,i,a;if(this.arcFrame)this._rOff=this.arcFrame.radiusOffset,this._labelsHidden=!1,this._ownFrame=void 0,t=this.arcFrame.width,n=this.arcFrame.height,r=this.arcFrame.x,i=this.arcFrame.y,a=this.arcFrame.viewBox;else{let e=ne({basePadding:this.padding??24,labelWidthPx:this.getLabelWidthPx(),clips:{top:this.clipTop,bottom:this.clipBottom,left:this.clipLeft,right:this.clipRight},containerPx:k(this),faceDiameter:this.faceDiameter,zoomToFitArc:this.zoomToFitArc,areas:this.areas,innerRadius:this.innerRingRadius});this._rOff=e.radiusOffset,this._labelsHidden=e.labelsHidden,this._ownFrame=e,t=e.width,n=e.height,r=e.x,i=e.y,a=e.viewBox}let o=this._rOff,s=this.getScale({width:t,height:n}),c=t>0?-r/t*100:50,l=n>0?-i/n*100:50,u=c!==50||l!==50,d=this.renderSetpoint(),p=this.tickmarksInside?this._bandRadius(this.innerRingRadius):this._bandRadius(184),m=Math.max(...this.tickmarks.map(e=>e.text?.length??0)),h=this.tickmarks.map(e=>ee(e.angle,{size:e.type,style:this.tickmarkStyle,scale:s,text:this.showLabels||this._labelsHidden?void 0:e.text,inside:this.tickmarksInside,textRadius:p,rotation:this.rotation,maxDigits:m,color:e.color,radiusOffset:o,endLabelsMaxMin:this.endLabelsMaxMin})),_=this.advices?this.advices.map(e=>E(e,o)):f,v=this.showLabels&&!this._labelsHidden,y=this.northArrow,b=this.tickmarksInside&&v,x=!this.northArrow,S=v?pe({scale:s,inside:this.tickmarksInside,innerRadius:this.innerRingRadius+o,includeNorth:x,insideFlush:this.insideLabelsFlush}):void 0,C=S?fe({scale:s,rotation:this.rotation,inside:this.tickmarksInside,innerRadius:this.innerRingRadius+o,includeNorth:x,insideFlush:this.insideLabelsFlush}):f,w=y?this.northMarker?V({scale:s,rotation:this.rotation}):H({scale:s,rotation:this.rotation,inside:this.northArrowInside??this.tickmarksInside}):f,T=this.windKnots!=null&&this.windFromDirectionDeg!=null?g`<g transform="scale(${this.scaleWindIcon})">${me({windKnots:this.windKnots,fromDirectionDeg:this.windFromDirectionDeg,radius:this.windSymbolRadius??De,color:this.windColor})}</g>`:f,D=this.current!=null&&this.currentFromDirectionDeg!=null?this.currentIconCentered?he({current:this.current,fromDirectionDeg:this.currentFromDirectionDeg,scale:this.scaleCurrentIcon,color:this.currentColor}):ge({current:this.current,fromDirectionDeg:this.currentFromDirectionDeg,radius:this.currentSymbolRadius??Q,color:this.currentColor}):f;return e`
      <svg
        class=${u?`cropped`:f}
        width="100%"
        height="100%"
        viewBox=${a}
        style="--scale: ${s}; transform-origin: ${c}% ${l}%"
        transform="rotate(${this.rotation??0})"
      >
        ${this.watchCircle()} ${this.renderBars()}
        ${this.crosshairEnabled?this.renderCrosshair(184+o,b&&S?{positions:S,rotation:this.rotation,scale:s,innerRingRadius:this.innerRingRadius+o}:void 0,this.crosshairCenterCutout?this.innerRingRadius+o:void 0):f}
        ${w} ${this.renderStarboardPortIndicator()} ${D}
        ${this._renderTickFadeDefs()} ${T}
        ${this.tickFadeAngle>0&&this.areas.length>0?g`<g mask="url(#tickFadeMask)">${h}</g>`:h}
        ${this.areas.length>0?g`<g clip-path="url(#rot-arc-clip)">${this.renderRot()}</g>`:this.renderRot()}
        ${_} ${d}
        ${this.tickFadeAngle>0&&this.areas.length>0?g`<g mask="url(#tickFadeMask)">${C}</g>`:C}
        ${this.renderVesselImage()} ${this.renderNeedles()}
      </svg>
    `}getRotColors(){let e=(this.rotPriority??this.priority)===n.enhanced;if(this.rotPortStarboard){let e;if(this.rotType===P.bar){let t=p(this.rotEndAngle-this.rotStartAngle);e=t<=180?t:t-360}else e=this._effectiveRpm;if(e>0)return{dotColor:`var(--instrument-starboard-secondary-color)`,barBgColor:`var(--instrument-starboard-primary-color)`};if(e<0)return{dotColor:`var(--instrument-port-secondary-color)`,barBgColor:`var(--instrument-port-primary-color)`}}return{dotColor:e?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`,barBgColor:e?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}}renderRot(){if(!this.rotType)return f;let{dotColor:e,barBgColor:t}=this.getRotColors(),r=this._rOff;if(this.rotType===P.bar){let n=ue(this.rotStartAngle,this.rotEndAngle),i=de(this.rotPosition,r),a=Number.isFinite(this.rotAtZeroDeadband)?this.rotAtZeroDeadband:I;return n<Math.max(a,i)?L(t,this.rotStartAngle,this.rotPosition,r):g`
        ${ce({startAngle:this.rotStartAngle,endAngle:this.rotEndAngle,barColor:t,position:this.rotPosition,maskId:`rot-bar-mask`,radiusOffset:r})}
        ${g`<g clip-path="url(#rot-bar-mask)">
            <g id="rot-spinner">
              ${R(e,this.rotPosition,r)}
            </g>
          </g>`}
      `}let i=(this.rotPriority??this.priority)===n.enhanced?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`;return this.rotPortStarboard&&(this._effectiveRpm>0?i=`var(--instrument-starboard-secondary-color)`:this._effectiveRpm<0&&(i=`var(--instrument-port-secondary-color)`)),g`
      <g id="rot-spinner">
        ${le(i,this.rotPosition,r)}
      </g>
    `}renderSetpoint(){if(this.angleSetpoint===void 0)return f;let{visualState:e,colorMode:t,disabled:n,hasNewSetpoint:a}=r({state:this.state,priority:this.priority,atSetpoint:this.atAngleSetpoint,angleSetpoint:this.angleSetpoint,setpointAtZeroDeadband:this.angleSetpointAtZeroDeadband,newAngleSetpoint:this.newAngleSetpoint,touching:this.touching,setpointOverride:this.setpointOverride}),o=s(e),l=168+this._rOff+o-X,u=a?.75:1,d=c({visualState:e,colorMode:t,disabled:n,id:this._setpointId}),p=this.animateSetpoint,m=this._departingNewAngleSetpoint!==void 0,h=this.angleSetpoint+90;this._setpointCssAngleInit?this._setpointCssAngle=i(this._setpointCssAngle,h):(this._setpointCssAngle=h,this._setpointCssAngleInit=!0);let v=p?g`
        <g style="transform: rotate(${this._setpointCssAngle}deg) translateX(${-l}px) rotate(270deg); opacity: ${u}; transition: transform var(${_}, ${x}) ease-out, opacity var(${_}, ${x}) ease-out;">
          ${d}
        </g>
      `:g`
        <g transform="rotate(${this.angleSetpoint+90}) translate(${-l}, 0) rotate(270)" opacity="${u}">
          ${d}
        </g>
      `;if(a||m){let e=a,n=e?this.newAngleSetpoint:this._departingNewAngleSetpoint,r=+!!e,i=s(T.focus),o=168+this._rOff+i-X,l=c({visualState:T.focus,colorMode:t,disabled:!1,id:this._newSetpointId});if(p){let e=`var(${_}, ${x})`;return g`
          ${v}
          <g style="transform: rotate(${n+90}deg) translateX(${-o}px) rotate(270deg); opacity: ${r}; transition: opacity ${e} ease-out;">
            ${l}
          </g>
        `}return g`
        ${v}
        <g transform="rotate(${n+90}) translate(${-o}, 0) rotate(270)" opacity="${r}">
          ${l}
        </g>
      `}return v}renderVesselImage(){return this.vessels.length===0?f:this.vessels.map(e=>{let t;switch(e.size){case M.large:t=224;break;case M.medium:t=160;break;default:t=100}let n=t/160;return g`<g style="transform: ${e.transform} scale(${n}) translate(-80px, -80px) ">${N(e,this._palette.current)}</g>`})}renderStarboardPortIndicator(){return this.starboardPortIndicator?[w(0,180,`var(--instrument-starboard-secondary-color)`,`var(--instrument-starboard-secondary-color)`),w(180,360,`var(--instrument-port-secondary-color)`,`var(--instrument-port-secondary-color)`)]:f}static{this.styles=b(ve)}};S([d({type:String})],$.prototype,`state`,void 0),S([d({type:String})],$.prototype,`priority`,void 0),S([d({type:String})],$.prototype,`watchCircleType`,void 0),S([d({type:Boolean})],$.prototype,`hasBackgroundCircle`,void 0),S([d({type:Boolean})],$.prototype,`northArrow`,void 0),S([d({type:Boolean})],$.prototype,`northArrowInside`,void 0),S([d({type:Boolean})],$.prototype,`northMarker`,void 0),S([d({type:Number})],$.prototype,`angleSetpoint`,void 0),S([d({type:Number})],$.prototype,`newAngleSetpoint`,void 0),S([d({type:Boolean})],$.prototype,`atAngleSetpoint`,void 0),S([d({type:Number})],$.prototype,`angleSetpointAtZeroDeadband`,void 0),S([d({type:Boolean})],$.prototype,`setpointOverride`,void 0),S([d({type:Boolean})],$.prototype,`touching`,void 0),S([d({type:Boolean})],$.prototype,`animateSetpoint`,void 0),S([o()],$.prototype,`_departingNewAngleSetpoint`,void 0),S([d({type:Number})],$.prototype,`padding`,void 0),S([d({type:Number,attribute:`face-diameter`})],$.prototype,`faceDiameter`,void 0),S([d({type:Array,attribute:!1})],$.prototype,`areas`,void 0),S([d({type:Array,attribute:!1})],$.prototype,`barAreas`,void 0),S([d({type:Boolean})],$.prototype,`roundBandCuts`,void 0),S([d({type:Boolean})],$.prototype,`splitBand`,void 0),S([d({type:Array,attribute:!1})],$.prototype,`needles`,void 0),S([d({type:Array,attribute:!1})],$.prototype,`tickmarks`,void 0),S([d({type:Boolean})],$.prototype,`tickmarksInside`,void 0),S([d({type:String})],$.prototype,`tickmarkStyle`,void 0),S([d({type:Array,attribute:!1})],$.prototype,`advices`,void 0),S([d({type:Boolean})],$.prototype,`crosshairEnabled`,void 0),S([d({type:Boolean})],$.prototype,`crosshairCenterCutout`,void 0),S([d({type:Boolean})],$.prototype,`showLabels`,void 0),S([d({type:Boolean})],$.prototype,`insideLabelsFlush`,void 0),S([d({type:Array,attribute:!1})],$.prototype,`vessels`,void 0),S([d({type:Number})],$.prototype,`windKnots`,void 0),S([d({type:Number})],$.prototype,`windFromDirectionDeg`,void 0),S([d({type:Number})],$.prototype,`windSymbolRadius`,void 0),S([d({type:String})],$.prototype,`windColor`,void 0),S([d({type:Number})],$.prototype,`current`,void 0),S([d({type:Number})],$.prototype,`currentFromDirectionDeg`,void 0),S([d({type:Number})],$.prototype,`currentSymbolRadius`,void 0),S([d({type:String})],$.prototype,`currentColor`,void 0),S([d({type:Boolean})],$.prototype,`currentIconCentered`,void 0),S([d({type:Number})],$.prototype,`scaleCurrentIcon`,void 0),S([d({type:Boolean})],$.prototype,`starboardPortIndicator`,void 0),S([d({type:Number})],$.prototype,`clipTop`,void 0),S([d({type:Number})],$.prototype,`clipBottom`,void 0),S([d({type:Number})],$.prototype,`clipLeft`,void 0),S([d({type:Number})],$.prototype,`clipRight`,void 0),S([d({type:Boolean})],$.prototype,`endLabelsMaxMin`,void 0),S([d({type:Number})],$.prototype,`scaleWindIcon`,void 0),S([d({type:Number})],$.prototype,`rotation`,void 0),S([d({type:Boolean})],$.prototype,`zoomToFitArc`,void 0),S([d({attribute:!1})],$.prototype,`arcFrame`,void 0),S([d({type:Number})],$.prototype,`tickFadeAngle`,void 0),S([d({type:String})],$.prototype,`rotType`,void 0),S([d({type:String})],$.prototype,`rotPosition`,void 0),S([d({type:Number})],$.prototype,`rotStartAngle`,void 0),S([d({type:Number})],$.prototype,`rotEndAngle`,void 0),S([d({type:String})],$.prototype,`rotPriority`,void 0),S([d({type:Boolean})],$.prototype,`rotPortStarboard`,void 0),S([d({type:Number})],$.prototype,`rotAtZeroDeadband`,void 0),S([d({type:Number})],$.prototype,`rateOfTurnDegreesPerMinute`,void 0),S([d({type:Number})],$.prototype,`rotDotAnimationFactor`,void 0),S([d({type:Number})],$.prototype,`rotationsPerMinute`,null),$=S([y(`obc-watch`)],$);export{J as a,Se as c,ye as d,Ce as i,U as l,xe as n,Ee as o,Te as r,we as s,be as t,Y as u};