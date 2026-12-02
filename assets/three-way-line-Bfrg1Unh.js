import{$r as e,Ft as t,Mt as n,Nt as r,Pt as i,Xr as a,Yr as o,ii as s,ri as c,ti as l}from"./index-BM83JqvP.js";var u=function(e){return e.top=`top`,e.right=`right`,e.bottom=`bottom`,e.left=`left`,e}({}),d=class extends a{constructor(...e){super(...e),this.medium=n.normal,this.direction=`top`,this.lineType=r.fluid}render(){let n=0;if(this.direction===`top`?n=180:this.direction===`right`?n=270:this.direction===`bottom`?n=0:this.direction===`left`&&(n=90),this.lineType===r.connector)return e`
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          transform="rotate(${n})"
        >
          <path
            d="M10 11.5H14V12.5L10 12.5V11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M4 11.5H8V12.5L4 12.5V11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M0 11.5H2L2 12.5L0 12.5V11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M22 11.5L24 11.5V12.5L22 12.5V11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M16 11.5H20V12.5L16 12.5V11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M12.5 24V22.1667H11.5V24H12.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M12.5 20.3333L12.5 16.6667H11.5L11.5 20.3333H12.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M12.5 14.8333V13L11.5 13V14.8333H12.5Z"
            fill="var(--element-neutral-color)"
          />
        </svg>
      `;let a=i(this.medium),o=t(this.lineType)+1,s=o/2,c=13-s;return e`
      <svg
        class="line"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        transform="rotate(${n})"
      >
        <path
          d="M-1 ${12+s} v${-o}h26v${o}h-${c}v${c}h-${o}v-${c}Z"
          fill="var(${a.inner})"
          stroke="var(${a.outer})"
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
  `}};c([o({type:String})],d.prototype,`medium`,void 0),c([o({type:String})],d.prototype,`direction`,void 0),c([o({type:String})],d.prototype,`lineType`,void 0),d=c([s(`obc-three-way-line`)],d);export{d as ObcThreeWayLine,u as ThreeWayLineDirection};