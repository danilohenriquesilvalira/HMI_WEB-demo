import{$r as e,Ft as t,Mt as n,Nt as r,Pt as i,Xr as a,Yr as o,ii as s,ri as c,ti as l}from"./index-BEPnIv44.js";var u=class extends a{constructor(...e){super(...e),this.medium=n.normal,this.lineType=r.fluid}render(){if(this.lineType===r.connector)throw Error(`Connector line type not supported for line overlap`);let n=i(this.medium),a=t(this.lineType)+1,o=a/2;return e`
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
          d="M${12-o} -1V25h${a}V-1z"
          fill="var(${n.inner})"
          stroke="var(${n.outer})"
        />

        <path
          d="M-1 ${12-o}H25v${a}H-1z"
          fill="var(${n.inner})"
          stroke="var(${n.outer})"
        />

        <defs>
          <mask id="clip">
            <rect x="0" y="0" width="24" height="24" fill="white" />
            <rect
              x="0"
              y="${10-o}"
              width="24"
              height="${a+4}"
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
      left: -12px;
      top: -12px;
    }
  `}};c([o({type:String})],u.prototype,`medium`,void 0),c([o({type:String})],u.prototype,`lineType`,void 0),u=c([s(`obc-line-overlap`)],u);export{u as ObcLineOverlap};