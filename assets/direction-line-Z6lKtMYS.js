import{$r as e,Ft as t,Mt as n,Nt as r,Pt as i,Xr as a,Yr as o,ii as s,ri as c,ti as l}from"./index-h7jRc6dQ.js";var u=class extends a{constructor(...e){super(...e),this.medium=n.normal,this.lineType=r.fluid}render(){if(this.lineType===r.connector)throw Error(`Connector line type not supported for line overlap`);let n=i(this.medium),a=t(this.lineType)+1,o=a/2;return e`
      <svg
        class="line"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          mask="url(#clip)"
          d="M-1 ${12-o}H25v${a}H-1z"
          fill="var(${n.inner})"
          stroke="var(${n.outer})"
        />
        <path
          transform="translate(8 6)"
          d="M0.5 0L6.5 6L0.5 12H3.31068L9.31068 6L3.31068 0H0.5Z"
          fill="var(${n.outer})"
        />
        <defs>
          <mask id="clip">
            <rect width="100%" height="100%" fill="white" />
            <path
              transform="translate(6.5 6)"
              d="M0.5 0L6.5 6L0.5 12v1H6.31068v-1L12.31068 6L6.31068 0v-1H0.5v1Z"
              fill="black"
            />
          </mask>
        </defs>
      </svg>
    `}static{this.styles=l`
    :host {
      display: block;
      line-height: 0;
    }

    svg {
      position: relative;
      top: -12px;
    }
  `}};c([o({type:String})],u.prototype,`medium`,void 0),c([o({type:String})],u.prototype,`lineType`,void 0),u=c([s(`obc-direction-line`)],u);export{u as ObcDirectionLine};