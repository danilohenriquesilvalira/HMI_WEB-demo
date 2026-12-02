import{$r as e,Xr as t,Yr as n,Zr as r,ei as i,gr as a,ii as o,mr as s,ni as c,ri as l,ti as u}from"./index-h7jRc6dQ.js";import"./icon-placeholder-CbjHmWtE.js";import"./icon-CZKhX0Zl.js";var d=u`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  --gauge-radial-indicator-icon-size: 16px;

  display: inline-block;
  width: var(--global-size-spacing-touch-target-min);
  height: var(--global-size-spacing-touch-target-min);
}

.container {
  position: relative;
  width: 100%;
  height: 100%;
}

svg {
  display: block;
  width: 100%;
  height: 100%;
}

.gauge-radial-indicator-icon {
  position: absolute;
  top: 30px;
  left: 50%;
  display: flex;
  width: var(--gauge-radial-indicator-icon-size);
  height: var(--gauge-radial-indicator-icon-size);
  align-items: center;
  justify-content: center;
  transform: translateX(-50%);
  color: var(--element-neutral-color);
}

.gauge-radial-indicator-icon  > * {
    display: block;
    width: inherit;
    height: inherit;
    color: inherit;
  }

.gauge-radial-indicator-icon obi-icon {
    width: inherit;
    height: inherit;
    color: inherit;
  }

::slotted([slot="icon"]) {
  display: block;
  width: inherit;
  height: inherit;
  color: var(--element-neutral-color);
}
`,f=48,p=f/2,m=18,h=4,g=2,_=17.5,v=19.5,y=3,b=1,x=`M12.6863 35.3137C11.9052 36.0948 10.6289 36.101 9.93923 35.2381C8.14635 32.9949 6.90986 30.347 6.34586 27.5116C5.65133 24.02 6.00779 20.4008 7.37017 17.1117C8.73255 13.8226 11.0397 11.0114 13.9997 9.03355C16.9598 7.05568 20.4399 6 24 6C27.5601 6 31.0402 7.05568 34.0003 9.03355C36.9604 11.0114 39.2675 13.8226 40.6298 17.1117C41.9922 20.4008 42.3487 24.02 41.6541 27.5116C41.0901 30.347 39.8537 32.9949 38.0608 35.2381C37.3711 36.101 36.0948 36.0948 35.3137 35.3137L25.4142 25.4142C24.6332 24.6332 23.3668 24.6332 22.5858 25.4142L12.6863 35.3137Z`,S=`M6.2357 21.0968A18 18 0 0 1 41.7643 21.0968A2.5 2.5 0 0 1 39.2971 24L8.7029 24A2.5 2.5 0 0 1 6.2357 21.0968Z`,C=`M11.2721 36.7279A18 18 0 1 1 36.7279 36.7279L24 24Z`,w=`M11.2721 36.7279A18 18 0 1 1 36.7279 36.7279`,T=-90,E=`M6 24A18 18 0 0 1 42 24L6 24Z`,D=`M6 24A18 18 0 0 1 42 24M6 24L24 24`,O=0,k=[180,270],A=function(e){return e.Regular=`regular`,e.Flat=`flat`,e}({});function j(e,t=m){let n=a(e);return{x:p+Math.sin(n)*t,y:p-Math.cos(n)*t}}function M(e,t){let n=j(e),r=j(t),i=+(Math.abs(t-e)>180),a=+(t>=e);return`M ${n.x} ${n.y} A ${m} ${m} 0 ${i} ${a} ${r.x} ${r.y}`}function N(e,t){return P(e,t,m)}function P(e,t,n){let r=j(e,n),i=j(t,n),a=+(Math.abs(t-e)>180),o=+(t>=e);return`M ${r.x} ${r.y} A ${n} ${n} 0 ${a} ${o} ${i.x} ${i.y} L ${p} ${p} Z`}var F=class extends t{constructor(...e){super(...e),this.trackClipId=`obc-gauge-radial-indicator-track-${O++}`,this.needleClipId=`${this.trackClipId}-needle`,this.value=33,this.minValue=0,this.maxValue=100,this.sector=270,this.styleType=`regular`,this.icon=`placeholder`,this.hasIcon=!1}static{this.styles=c(d)}get normalizedSector(){return this.sector===180?180:270}get sweepHalf(){return this.normalizedSector/2}get boundedMinValue(){return Number.isFinite(this.minValue)?this.minValue:0}get boundedMaxValue(){return Number.isFinite(this.maxValue)?this.maxValue<=this.boundedMinValue?this.boundedMinValue+1:this.maxValue:100}get clampedValue(){let e=Number.isFinite(this.value)?this.value:this.boundedMinValue;return s(e,this.boundedMinValue,this.boundedMaxValue)}get minAngle(){return-this.sweepHalf}get maxAngle(){return this.sweepHalf}get baselineValue(){return s(0,this.boundedMinValue,this.boundedMaxValue)}get baselineAngle(){return this.mapValueToAngle(this.baselineValue)}get currentAngle(){return this.mapValueToAngle(this.clampedValue)}get isRegularStyle(){return this.styleType!==`flat`}get usesExactRegular270Track(){return this.normalizedSector===270&&this.isRegularStyle}get usesExactRegular180Track(){return this.normalizedSector===180&&this.isRegularStyle}get usesExactFlat270Track(){return this.normalizedSector===270&&this.styleType===`flat`}get usesExactFlat180Track(){return this.normalizedSector===180&&this.styleType===`flat`}mapValueToAngle(e){let t=this.boundedMinValue,n=this.boundedMaxValue;return(s(e,t,n)-t)/(n-t)*this.normalizedSector-this.sweepHalf}renderGenericTrack(e){return i`
      <path
        d="${e}"
        fill="none"
        stroke="var(--instrument-frame-primary-color)"
        stroke-width="36"
        stroke-linecap="round"
      />
    `}renderGenericActiveTrack(){return Math.abs(this.currentAngle-this.baselineAngle)<.01?r:i`
      <path
        d="${M(this.baselineAngle,this.currentAngle)}"
        fill="none"
        stroke="var(--instrument-enhanced-tertiary-color)"
        stroke-width="36"
        stroke-linecap="round"
      />
    `}renderGenericTrackOutline(e){return this.isRegularStyle?i`
      <g clip-path="url(#${this.trackClipId})">
        <path
          d="${e}"
          fill="none"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-width="2"
          stroke-linecap="round"
        />
      </g>
    `:r}renderExactRegular270Track(){let e=j(this.minAngle,v),t=j(this.maxAngle,v);return i`
      <defs>
        <mask
          id="${this.needleClipId}"
          style="mask-type: luminance"
          maskUnits="userSpaceOnUse"
          x="5"
          y="5"
          width="38"
          height="32"
        >
          <path d="${x}" fill="white" />
          <line
            x1="${p}"
            y1="${p}"
            x2="${e.x}"
            y2="${e.y}"
            stroke="white"
            stroke-width="${h}"
            stroke-linecap="round"
            vector-effect="non-scaling-stroke"
          />
          <line
            x1="${p}"
            y1="${p}"
            x2="${t.x}"
            y2="${t.y}"
            stroke="white"
            stroke-width="${h}"
            stroke-linecap="round"
            vector-effect="non-scaling-stroke"
          />
        </mask>
        <mask
          id="${this.trackClipId}"
          style="mask-type: luminance"
          maskUnits="userSpaceOnUse"
          x="5"
          y="5"
          width="38"
          height="32"
        >
          <path
            d="${x}"
            fill="white"
            stroke="black"
            vector-effect="non-scaling-stroke"
          />
        </mask>
      </defs>
      <path
        d="${x}"
        fill="var(--instrument-frame-primary-color)"
      />
      ${Math.abs(this.currentAngle-this.baselineAngle)<.01?r:i`
            <g mask="url(#${this.trackClipId})">
              <path
                d="${N(this.baselineAngle,this.currentAngle)}"
                fill="var(--instrument-enhanced-tertiary-color)"
              />
            </g>
          `}
      <path
        d="${x}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${b}"
        vector-effect="non-scaling-stroke"
      />
    `}renderExactRegular180Track(){let e=j(this.minAngle,v),t=j(this.maxAngle,v);return i`
      <defs>
        <mask
          id="${this.needleClipId}"
          style="mask-type: luminance"
          maskUnits="userSpaceOnUse"
          x="5"
          y="5"
          width="38"
          height="20"
        >
          <path d="${S}" fill="white" />
          <line
            x1="${p}"
            y1="${p}"
            x2="${e.x}"
            y2="${e.y}"
            stroke="white"
            stroke-width="${h}"
            stroke-linecap="round"
            vector-effect="non-scaling-stroke"
          />
          <line
            x1="${p}"
            y1="${p}"
            x2="${t.x}"
            y2="${t.y}"
            stroke="white"
            stroke-width="${h}"
            stroke-linecap="round"
            vector-effect="non-scaling-stroke"
          />
        </mask>
        <mask
          id="${this.trackClipId}"
          style="mask-type: luminance"
          maskUnits="userSpaceOnUse"
          x="5"
          y="5"
          width="38"
          height="20"
        >
          <path
            d="${S}"
            fill="white"
            vector-effect="non-scaling-stroke"
          />
        </mask>
      </defs>
      <path
        d="${S}"
        fill="var(--instrument-frame-primary-color)"
      />
      ${Math.abs(this.currentAngle-this.baselineAngle)<.01?r:i`
            <g mask="url(#${this.trackClipId})">
              <path
                d="${N(this.baselineAngle,this.currentAngle)}"
                fill="var(--instrument-enhanced-tertiary-color)"
              />
            </g>
          `}
      <path
        d="${S}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${b}"
        stroke-linejoin="round"
        vector-effect="non-scaling-stroke"
      />
    `}renderExactFlat270Track(){let e=j(T),t=T,n=P(t,this.currentAngle,f),a=j(this.minAngle,v),o=j(this.maxAngle,v);return i`
      <defs>
        <mask
          id="${this.needleClipId}"
          style="mask-type: luminance"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="${f}"
          height="${f}"
        >
          <path d="${C}" fill="white" />
          <path
            d="${P(this.minAngle,this.maxAngle,v)}"
            fill="white"
          />
          <line
            x1="${p}"
            y1="${p}"
            x2="${a.x}"
            y2="${a.y}"
            stroke="white"
            stroke-width="${h}"
            stroke-linecap="round"
            vector-effect="non-scaling-stroke"
          />
          <line
            x1="${p}"
            y1="${p}"
            x2="${o.x}"
            y2="${o.y}"
            stroke="white"
            stroke-width="${h}"
            stroke-linecap="round"
            vector-effect="non-scaling-stroke"
          />
        </mask>
        <mask
          id="${this.trackClipId}"
          style="mask-type: luminance"
          maskUnits="userSpaceOnUse"
          x="6"
          y="6"
          width="36"
          height="31"
        >
          <path
            d="${C}"
            fill="white"
            stroke="black"
            stroke-linejoin="round"
            vector-effect="non-scaling-stroke"
          />
        </mask>
      </defs>
      ${Math.abs(this.currentAngle-t)<.01?r:i`
            <g mask="url(#${this.trackClipId})">
              <path
                d="${n}"
                fill="var(--instrument-enhanced-tertiary-color)"
              />
            </g>
          `}
      <line
        x1="${e.x}"
        y1="${e.y}"
        x2="${p}"
        y2="${p}"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${b}"
        vector-effect="non-scaling-stroke"
      />
      <path
        d="${w}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${b}"
        stroke-linejoin="round"
        stroke-linecap="round"
        vector-effect="non-scaling-stroke"
      />
    `}renderExactFlat180Track(){let e=j(this.minAngle,v),t=j(this.maxAngle,v);return i`
      <defs>
        <mask
          id="${this.needleClipId}"
          style="mask-type: luminance"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="${f}"
          height="${f}"
        >
          <path d="${E}" fill="white" />
          <path
            d="${P(this.minAngle,this.maxAngle,v)}"
            fill="white"
          />
          <line
            x1="${p}"
            y1="${p}"
            x2="${e.x}"
            y2="${e.y}"
            stroke="white"
            stroke-width="${h}"
            stroke-linecap="round"
            vector-effect="non-scaling-stroke"
          />
          <line
            x1="${p}"
            y1="${p}"
            x2="${t.x}"
            y2="${t.y}"
            stroke="white"
            stroke-width="${h}"
            stroke-linecap="round"
            vector-effect="non-scaling-stroke"
          />
        </mask>
        <mask
          id="${this.trackClipId}"
          style="mask-type: luminance"
          maskUnits="userSpaceOnUse"
          x="5"
          y="5"
          width="38"
          height="20"
        >
          <path
            d="${E}"
            fill="white"
            vector-effect="non-scaling-stroke"
          />
        </mask>
      </defs>
      ${Math.abs(this.currentAngle-this.baselineAngle)<.01?r:i`
            <g mask="url(#${this.trackClipId})">
              <path
                d="${N(this.baselineAngle,this.currentAngle)}"
                fill="var(--instrument-enhanced-tertiary-color)"
              />
            </g>
          `}
      <path
        d="${D}"
        fill="none"
        stroke="var(--instrument-frame-tertiary-color)"
        stroke-width="${b}"
        stroke-linejoin="round"
        stroke-linecap="round"
        vector-effect="non-scaling-stroke"
      />
    `}renderFlatNeedle(){let e=j(this.currentAngle,_);return i`
      <g>
        <line
          x1="${p}"
          y1="${p}"
          x2="${e.x}"
          y2="${e.y}"
          stroke="var(--instrument-frame-primary-color)"
          stroke-width="${h}"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
        <line
          x1="${p}"
          y1="${p}"
          x2="${e.x}"
          y2="${e.y}"
          stroke="var(--instrument-enhanced-secondary-color)"
          stroke-width="${g}"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
      </g>
      <circle
        cx="${p}"
        cy="${p}"
        r="${y}"
        fill="var(--instrument-enhanced-secondary-color)"
      />
    `}renderNeedle(){let e=j(this.currentAngle,_);return i`
      <g>
        <line
          x1="${p}"
          y1="${p}"
          x2="${e.x}"
          y2="${e.y}"
          stroke="var(--instrument-frame-primary-color)"
          stroke-width="${h}"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
        <line
          x1="${p}"
          y1="${p}"
          x2="${e.x}"
          y2="${e.y}"
          stroke="var(--instrument-enhanced-secondary-color)"
          stroke-width="${g}"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke"
        />
      </g>
      <circle
        cx="${p}"
        cy="${p}"
        r="${y}"
        fill="var(--instrument-enhanced-secondary-color)"
      />
    `}renderDefaultIcon(){return this.icon?e`<obi-icon .icon=${this.icon}></obi-icon>`:r}render(){let t=M(this.minAngle,this.maxAngle),n=j(this.minAngle,v),a=j(this.maxAngle,v);return e`
      <div class="container">
        <svg
          width="${f}"
          height="${f}"
          viewBox="0 0 ${f} ${f}"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          ${this.usesExactRegular270Track?this.renderExactRegular270Track():this.usesExactRegular180Track?this.renderExactRegular180Track():this.usesExactFlat270Track?this.renderExactFlat270Track():this.usesExactFlat180Track?this.renderExactFlat180Track():i`
                <defs>
                  <mask
                    id="${this.needleClipId}"
                    style="mask-type: luminance"
                    maskUnits="userSpaceOnUse"
                    x="0"
                    y="0"
                    width="${f}"
                    height="${f}"
                  >
                    <path
                      d="${N(this.minAngle,this.maxAngle)}"
                      fill="white"
                    />
                    <line
                      x1="${p}"
                      y1="${p}"
                      x2="${n.x}"
                      y2="${n.y}"
                      stroke="white"
                      stroke-width="${h}"
                      stroke-linecap="round"
                      vector-effect="non-scaling-stroke"
                    />
                    <line
                      x1="${p}"
                      y1="${p}"
                      x2="${a.x}"
                      y2="${a.y}"
                      stroke="white"
                      stroke-width="${h}"
                      stroke-linecap="round"
                      vector-effect="non-scaling-stroke"
                    />
                  </mask>
                  <clipPath id="${this.trackClipId}">
                    <circle cx="${p}" cy="${p}" r="${m}" />
                  </clipPath>
                </defs>
                ${this.renderGenericTrack(t)}
                ${this.renderGenericActiveTrack()}
                ${this.renderGenericTrackOutline(t)}
              `}
          ${this.usesExactFlat270Track||this.usesExactFlat180Track?this.renderFlatNeedle():(this.usesExactRegular270Track||this.usesExactRegular180Track,this.renderNeedle())}
        </svg>
        ${this.hasIcon?e`
                <div class="gauge-radial-indicator-icon">
                  <slot name="icon">${this.renderDefaultIcon()}</slot>
                </div>
              `:r}
      </div>
    `}};l([n({type:Number})],F.prototype,`value`,void 0),l([n({type:Number,attribute:`min-value`})],F.prototype,`minValue`,void 0),l([n({type:Number,attribute:`max-value`})],F.prototype,`maxValue`,void 0),l([n({type:Number})],F.prototype,`sector`,void 0),l([n({type:String,attribute:`style-type`})],F.prototype,`styleType`,void 0),l([n({type:String})],F.prototype,`icon`,void 0),l([n({type:Boolean,attribute:`has-icon`})],F.prototype,`hasIcon`,void 0),F=l([o(`obc-gauge-radial-indicator`)],F);export{A as GaugeRadialIndicatorStyle,F as ObcGaugeRadialIndicator,k as gaugeRadialIndicatorSectors};