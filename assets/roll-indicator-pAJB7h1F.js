import{$r as e,Xr as t,Yr as n,ei as r,gr as i,ii as a,mr as o,ri as s,ti as c}from"./index-CmsU_36H.js";var l=function(e){return e.enhanced=`enhanced`,e.regular=`regular`,e}({}),u=36,d=u/2,f=u/2,p=37,m=1,h=m/2,g=35/p,_=52.2,v=72,y=90,b=`M2.91154 27.5C1.33171 24.7637 0.5 21.6597 0.5 18.5C0.5 15.3403 1.33171 12.2363 2.91154 9.5C4.49137 6.76365 6.76365 4.49137 9.5 2.91154C12.2363 1.33171 15.3403 0.5 18.5 0.5C21.6597 0.5 24.7637 1.33171 27.5 2.91154C30.2363 4.49137 32.5086 6.76365 34.0885 9.5C35.6683 12.2363 36.5 15.3403 36.5 18.5C36.5 21.6597 35.6683 24.7637 34.0885 27.5`,x=`M1.08579 1.08579C1.86683 0.304738 3.13317 0.304738 3.91421 1.08579C5.21423 2.38581 6.75758 3.41704 8.45614 4.1206C10.1547 4.82417 11.9752 5.18629 13.8137 5.18629C15.6522 5.18629 17.4727 4.82417 19.1713 4.1206C20.8698 3.41704 22.4132 2.38581 23.7132 1.08579C24.4943 0.304738 25.7606 0.304738 26.5416 1.08579C27.3227 1.86684 27.3227 3.13316 26.5416 3.91421C24.8702 5.58567 22.8859 6.91154 20.702 7.81612C18.5182 8.72071 16.1775 9.18629 13.8137 9.18629C11.4499 9.18629 9.10927 8.72071 6.92541 7.81612C4.74155 6.91154 2.75724 5.58567 1.08579 3.91421C0.304738 3.13316 0.304738 1.86684 1.08579 1.08579Z`,S=18.5-13.8137,C=26.81351,w=11,T=`M2.12207 0.612305L9.84948 2.68286L8.29656 8.47841C8.01068 9.54534 6.914 10.1785 5.84707 9.89263L1.98337 8.85735C0.916437 8.57147 0.283272 7.47479 0.569156 6.40786L2.12207 0.612305Z`,E=18.5-w/2,D=18.5-w/2,O=-16,k=.434,A=.105,j=1,M=17.5,N=.5,P=18.5-j/2,F=18.5,I=0,L=0,R=0,z=class extends t{constructor(...e){super(...e),this.type=`enhanced`,this.value=0,this.sectorClipId=`obc-roll-indicator-sector-clip-${I++}`,this.trackMaskId=`obc-roll-indicator-track-mask-${L++}`,this.trackClipId=`obc-roll-indicator-track-clip-${R++}`}static{this.styles=c`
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
      width: 36px;
      height: 36px;
      flex-shrink: 0;
    }
  `}clampNormalized(e){return Number.isFinite(e)?o(e,-1,1):0}get clampedValue(){return this.clampNormalized(this.value)}get mappedTrackAngle(){return this.clampedValue*_}get displayAngle(){return this.mappedTrackAngle}get sectorPathD(){let e=i(y),t=i(y+this.mappedTrackAngle);return`M${d} ${f}L${d+Math.cos(e)*v} ${f+Math.sin(e)*v}L${d+Math.cos(t)*v} ${f+Math.sin(t)*v}Z`}barColor(e){return e===`enhanced`?`var(--instrument-enhanced-secondary-color)`:`var(--instrument-regular-secondary-color)`}renderOuterArc(){return r`
      <g transform="translate(${h} ${h}) scale(${g})">
        <path
          d="${b}"
          fill="none"
          stroke="${`var(--instrument-frame-tertiary-color)`}"
          stroke-width="${m}"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderDefs(){return r`
      <defs>
        <mask
          id="${this.trackMaskId}"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="${u}"
          height="${u}"
          style="mask-type: alpha"
        >
          <rect width="${u}" height="${u}" fill="black" />
          <g
            transform="translate(${h} ${h}) scale(${g}) translate(${S} ${C})"
          >
            <path d="${x}" fill="white" />
          </g>
        </mask>
        <clipPath id="${this.trackClipId}" clipPathUnits="userSpaceOnUse">
          <path
            transform="translate(${h} ${h}) scale(${g}) translate(${S} ${C})"
            fill-rule="evenodd"
            d="${x}"
          />
        </clipPath>
        <clipPath id="${this.sectorClipId}" clipPathUnits="userSpaceOnUse">
          <path d="${this.sectorPathD}" />
        </clipPath>
      </defs>
    `}renderVerticalReference(){return r`
      <g transform="translate(${h} ${h}) scale(${g})">
        <path
          d="M18.5 36.5L18.5 0.5"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="${m}"
          stroke-linecap="butt"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderBottomTrackFill(){return r`
      <g
        transform="translate(${h} ${h}) scale(${g}) translate(${S} ${C})"
      >
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="${x}"
          fill="var(--instrument-frame-primary-color)"
        />
      </g>
    `}renderBottomTrackBorder(){return r`
      <g
        transform="translate(${h} ${h}) scale(${g}) translate(${S} ${C})"
      >
        <path
          d="${x}"
          fill="none"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="${m}"
          stroke-linecap="round"
          stroke-linejoin="round"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderHighlightedTrackBorder(e,t){return r`
      <g clip-path="url(#${e})">
        <g
          transform="translate(${h} ${h}) scale(${g}) translate(${S} ${C})"
        >
          <path
            d="${x}"
            fill="none"
            stroke="${t}"
            stroke-width="${m}"
            stroke-linecap="round"
            stroke-linejoin="round"
            vector-effect="non-scaling-stroke"
          />
        </g>
      </g>
    `}renderSector(e){return r`
      <g clip-path="url(#${this.trackClipId})">
        <g mask="url(#${this.trackMaskId})">
          <path d="${this.sectorPathD}" fill="${e}" />
        </g>
      </g>
    `}renderPointer(e){return r`
      <g transform="translate(${h} ${h}) scale(${g})">
        <rect
          x="${P}"
          y="${F}"
          width="${j}"
          height="${M}"
          rx="${N}"
          fill="${e}"
          stroke="${e}"
          stroke-width="${m}"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderVessel(){return r`
      <g
        transform="translate(${h} ${h}) scale(${g}) translate(${E} ${D}) translate(${k} ${A})"
      >
        <path
          d="${T}"
          fill="var(--instrument-frame-primary-color)"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="${m}"
          vector-effect="non-scaling-stroke"
        />
      </g>
    `}renderVesselGroup(e){let t=this.barColor(e);return r`
      <g>
        <g transform="rotate(${this.displayAngle} ${d} ${f})">
          ${this.renderPointer(t)}
        </g>
        <g transform="rotate(${this.displayAngle+O} ${d} ${f})">
          ${this.renderVessel()}
        </g>
      </g>
    `}render(){let t=this.barColor(this.type);return e`
      <svg
        viewBox="0 0 ${u} ${u}"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        ${this.renderDefs()} ${this.renderOuterArc()}
        ${this.renderVerticalReference()} ${this.renderBottomTrackFill()}
        ${this.renderSector(t)} ${this.renderBottomTrackBorder()}
        ${this.renderHighlightedTrackBorder(this.sectorClipId,t)}
        ${this.renderVesselGroup(this.type)}
      </svg>
    `}};s([n({type:String})],z.prototype,`type`,void 0),s([n({type:Number})],z.prototype,`value`,void 0),z=s([a(`obc-roll-indicator`)],z);export{z as ObcRollIndicator,l as RollIndicatorType};