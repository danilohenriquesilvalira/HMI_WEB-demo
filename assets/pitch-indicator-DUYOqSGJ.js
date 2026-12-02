import{$r as e,Xr as t,Yr as n,ei as r,gr as i,ii as a,mr as o,ri as s,ti as c}from"./index-h7jRc6dQ.js";var l=function(e){return e.enhanced=`enhanced`,e.regular=`regular`,e}({}),u=48,d=u/2,f=u/2,p=5.5,m=17.5,h=52.2,g=96,_=18.5,v=-90,y=76,b=37,x=1,S=6,C=x/2,w=35/b,T=1,E=19,D=.5,O=_-T/2,k=_,A=19,j=11,M=_-A/2,N=_-j/2,P=.7,F=.2,I=`M2.16504 0.612305L17.6199 4.75341L17.1022 6.68526C16.5304 8.81913 14.3371 10.0855 12.2032 9.51369L0.612125 6.40786L2.16504 0.612305Z`,L=0,R=0,z=0,B=`M27.5 34.0885C24.7637 35.6683 21.6597 36.5 18.5 36.5C15.3403 36.5 12.2363 35.6683 9.5 34.0885C6.76365 32.5086 4.49137 30.2363 2.91154 27.5C1.33171 24.7637 0.5 21.6597 0.5 18.5C0.5 15.3403 1.33171 12.2363 2.91154 9.5C4.49137 6.76365 6.76365 4.49137 9.5 2.91154C12.2363 1.33171 15.3403 0.5 18.5 0.5C21.6597 0.5 24.7637 1.33171 27.5 2.91154`,V=`M33.9002 36.7287C33.1192 35.9476 33.1192 34.6813 33.9002 33.9002C35.2003 32.6002 36.2315 31.0569 36.9351 29.3583C37.6386 27.6598 38.0007 25.8393 38.0007 24.0007C38.0007 22.1622 37.6386 20.3417 36.9351 18.6432C36.2315 16.9446 35.2003 15.4013 33.9002 14.1012C33.1192 13.3202 33.1192 12.0539 33.9002 11.2728C34.6813 10.4918 35.9476 10.4918 36.7287 11.2728C38.4001 12.9443 39.726 14.9286 40.6306 17.1124C41.5352 19.2963 42.0007 21.637 42.0007 24.0007C42.0007 26.3645 41.5352 28.7052 40.6306 30.889C39.726 33.0729 38.4001 35.0572 36.7287 36.7287C35.9476 37.5097 34.6813 37.5097 33.9002 36.7287Z`,H=class extends t{constructor(...e){super(...e),this.type=`enhanced`,this.value=0,this.trackMaskId=`obc-pitch-indicator-track-mask-${L++}`,this.contentMaskId=`obc-pitch-indicator-content-mask-${R++}`,this.sectorClipId=`obc-pitch-indicator-sector-clip-${z++}`}static{this.styles=c`
    :host {
      display: flex;
      box-sizing: border-box;
      width: var(--global-size-spacing-touch-target-min);
      height: var(--global-size-spacing-touch-target-min);
      align-items: center;
      justify-content: center;
      aspect-ratio: 1;
    }

    svg {
      display: block;
      box-sizing: border-box;
      width: 100%;
      height: 100%;
      flex-shrink: 0;
    }
  `}clampNormalized(e){return Number.isFinite(e)?o(e,-1,1):0}get clampedValue(){return this.clampNormalized(this.value)}get mappedTrackAngle(){return this.clampedValue*h}get displayAngle(){return this.mappedTrackAngle+v}get sectorPathD(){let e=i(this.mappedTrackAngle);return`M${d} ${f}L${u} ${f}L${d+Math.cos(e)*g} ${f+Math.sin(e)*g}Z`}renderDefs(e,t,n){return r`
      <defs>
        <mask
          id="${e}"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="${u}"
          height="${u}"
          style="mask-type: alpha"
        >
          <path
            d="${V}"
            fill="white"
          />
        </mask>
        <mask
          id="${t}"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="${u}"
          height="${u}"
          style="mask-type: alpha"
        >
          <rect width="${u}" height="${u}" fill="black" />
          <circle
            cx="${d}"
            cy="${f}"
            r="${m}"
            fill="white"
          />
          <path
            d="${V}"
            fill="white"
          />
        </mask>
        <clipPath id="${n}" clipPathUnits="userSpaceOnUse">
          <path d="${this.sectorPathD}" />
        </clipPath>
      </defs>
    `}renderCenterLine(){return r`
      <path
        d="M${42} ${f}L${6} ${f}"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${x}"
        stroke-linecap="square"
        vector-effect="non-scaling-stroke"
      />
    `}renderFrame(){return r`
      <g transform="translate(${p} ${p})">
        <path
          d="${B}"
          fill="none"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="${x}"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderTrackFill(){return r`
      <path
        fill-rule="evenodd"
        clip-rule="evenodd"
        d="${V}"
        fill="var(--instrument-frame-primary-color)"
      />
    `}renderTrackBorder(){return r`
      <path
        d="${V}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${x}"
        stroke-linecap="round"
        vector-effect="non-scaling-stroke"
      />
    `}renderSector(e,t){return r`
      <g mask="url(#${e})">
        <path
          d="${this.sectorPathD}"
          fill="${t}"
        />
      </g>
    `}renderHighlightedTrackBorder(e,t){return r`
      <g clip-path="url(#${e})">
        <path
          d="${V}"
          fill="none"
          stroke="${t}"
          stroke-width="${x}"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderPointer(e){return r`
      <g
        transform="translate(${S} ${S}) translate(${C} ${C}) scale(${w})"
      >
        <rect
          x="${O}"
          y="${k}"
          width="${T}"
          height="${E}"
          rx="${D}"
          fill="${e}"
          stroke="${e}"
          stroke-width="${x}"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderVessel(){return r`
      <g
        transform="translate(${S} ${S}) translate(${C} ${C}) scale(${w}) translate(${M} ${N}) translate(${P} ${F})"
      >
        <path
          d="${I}"
          fill="var(--instrument-frame-primary-color)"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="${x}"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderVesselGroup(e,t){let n=this.barColor(e);return r`
      <g mask="url(#${t})">
        <g transform="rotate(${this.displayAngle} ${d} ${f})">
          ${this.renderPointer(n)}
        </g>
        <g
          transform="rotate(${this.displayAngle+y} ${d} ${f})"
        >
          ${this.renderVessel()}
        </g>
      </g>
    `}barColor(e){return e===`enhanced`?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}renderIndicator(t){let n=this.trackMaskId,r=this.contentMaskId,i=this.sectorClipId,a=this.barColor(t);return e`
      <svg
        viewBox="0 0 ${u} ${u}"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        ${this.renderDefs(n,r,i)}
        ${this.renderCenterLine()} ${this.renderFrame()}
        ${this.renderTrackFill()} ${this.renderSector(n,a)}
        ${this.renderTrackBorder()}
        ${this.renderHighlightedTrackBorder(i,a)}
        ${this.renderVesselGroup(t,r)}
      </svg>
    `}render(){return this.renderIndicator(this.type===`regular`?`regular`:`enhanced`)}};s([n({type:String})],H.prototype,`type`,void 0),s([n({type:Number})],H.prototype,`value`,void 0),H=s([a(`obc-pitch-indicator`)],H);export{H as ObcPitchIndicator,l as PitchIndicatorType};