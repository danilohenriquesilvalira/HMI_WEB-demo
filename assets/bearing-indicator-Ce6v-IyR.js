import{$r as e,Xr as t,Yr as n,gr as r,ii as i,ni as a,ri as o,ti as s}from"./index-CmsU_36H.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}
svg {
  display: block;
}
`,l=class extends t{constructor(...e){super(...e),this.bearingDeg=0}render(){let t=25+13*Math.sin(r(this.bearingDeg)),n=25-13*Math.cos(r(this.bearingDeg)),i=17.5,a=25+i*Math.sin(r(this.bearingDeg)),o=25-i*Math.cos(r(this.bearingDeg));return e`
      <svg
        width="48"
        height="48"
        viewBox="1 1 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="25"
          cy="25"
          r="17.5"
          fill="var(--instrument-frame-primary-color)"
        />
        <path
          d="M25 8L25 24"
          stroke="var(--instrument-frame-tertiary-color)"
          stroke-linecap="round"
        />
        <g clip-path="url(#clip0_37_16229)">
          <path d="M${a} ${o}L25 25" stroke="var(--element-neutral-color)" />

          <circle
            cx="24.9995"
            cy="25"
            r="13"
            stroke="var(--element-neutral-color)"
          />
          <circle
            cx="${t}"
            cy="${n}"
            r="2.5"
            fill="var(--element-neutral-color)"
            stroke="var(--instrument-frame-primary-color)"
          />
        </g>
        <circle
          cx="25"
          cy="25"
          r="17.5"
          fill="none"
          stroke="var(--instrument-frame-tertiary-color)"
        />

        <path
          transform="translate(20.8 20)"
          d="M3.94634 0.15532C4.0306 -0.0517729 4.32878 -0.0517736 4.41304 0.155319L8.14186 9.32007C8.32143 9.76142 7.82562 10.1731 7.41305 9.92527L4.17969 8L0.94632 9.92527C0.533756 10.1731 0.0379447 9.76142 0.217513 9.32007L3.94634 0.15532Z"
          fill="var(--element-active-color)"
        />
        <defs>
          <clipPath id="clip0_37_16229">
            <rect
              width="34"
              height="34"
              fill="white"
              transform="translate(0.958008 25) rotate(-45)"
            />
          </clipPath>
        </defs>
      </svg>
    `}static{this.styles=a(c)}};o([n({type:Number})],l.prototype,`bearingDeg`,void 0),l=o([i(`obc-bearing-indicator`)],l);export{l as ObcBearingIndicator};