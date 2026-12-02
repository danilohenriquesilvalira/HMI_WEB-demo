import{$r as e,Ft as t,Mt as n,Nt as r,Pt as i,Xr as a,Yr as o,ii as s,ri as c,ti as l}from"./index-CmsU_36H.js";var u=class extends a{constructor(...e){super(...e),this.medium=n.normal,this.lineType=r.fluid}render(){if(this.lineType===r.connector)return e`
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M11.5 1.83333V0H12.5V1.83333H11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M11.5 7.33333V3.66667H12.5V7.33333H11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M11.5 11V9.16667H12.5V11H11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M0 12.5H2V11.5H0V12.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M4 12.5H8V11.5H4V12.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M10 12.5H14V11.5H10V12.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M16 12.5H20V11.5H16V12.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M22 12.5H24V11.5H22V12.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M11.5 13V14.8333H12.5V13H11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M11.5 16.6667V20.3333H12.5V16.6667H11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M11.5 22.1667V24H12.5V22.1667H11.5Z"
            fill="var(--element-neutral-color)"
          />
        </svg>
      `;let n=i(this.medium),a=t(this.lineType)+1,o=a/2,s;if(this.lineType===r.electric)s=4.5;else if(this.lineType===r.air)s=10;else if(this.lineType===r.fluid)s=6;else throw Error(`Invalid line type`);return e`
      <svg
        class="line"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-1 ${12-o} H${12-s} A${s} ${s} 0 0 1 ${12-o} ${12-s} V${-1}
            h${a} V${12-s} A${s} ${s} 0 0 1 ${12+s} ${12-o} H25
            V${12+o} H${12+s} A${s} ${s} 0 0 1 ${12+o} ${12+s} V25
            h-${a} V${12+s} A${s} ${s} 0 0 1 ${12-s} ${12+o} H-1 Z"
          fill="var(${n.inner})"
          stroke="var(${n.outer})"
        />
      </svg>
    `}static{this.styles=l`
    :host {
      display: block;
      line-height: 0;
    }

    svg {
      position: relative;
      top: -12px;
      left: -12px;
    }
  `}};c([o({type:String})],u.prototype,`medium`,void 0),c([o({type:String})],u.prototype,`lineType`,void 0),u=c([s(`obc-line-cross`)],u);export{u as ObcLineCross};