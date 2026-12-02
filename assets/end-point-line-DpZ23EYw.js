import{$r as e,Ft as t,Mt as n,Nt as r,Pt as i,Xr as a,Yr as o,ii as s,ri as c,ti as l}from"./index-BEPnIv44.js";var u=function(e){return e.top=`top`,e.right=`right`,e.bottom=`bottom`,e.left=`left`,e}({}),d=class extends a{constructor(...e){super(...e),this.medium=n.normal,this.direction=`top`,this.lineType=r.fluid}render(){let n=0;if(this.direction===`top`?n=180:this.direction===`right`?n=270:this.direction===`bottom`?n=0:this.direction===`left`&&(n=90),this.lineType===r.connector)throw Error(`Connector line type is not supported for end-point line`);let a=i(this.medium),o=t(this.lineType)+1,s=o/2,c;if(this.lineType===r.electric)c=15;else if(this.lineType===r.air)c=22;else if(this.lineType===r.fluid)c=16;else throw Error(`Invalid line type`);return--c,e`
      <svg
        class="line"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        transform="rotate(${n})"
        class="${this.direction}"
      >
        <path
          d="M${12-s} 25 V${12+s}h-${(c-o)/2}v-${o}h${c}v${o}h-${(c-o)/2}V25Z"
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

      &.top,
      &.bottom {
        left: -12px;
      }

      &.bottom {
        top: -24px;
      }

      &.left,
      &.right {
        top: -12px;
      }

      &.right {
        left: -24px;
      }
    }
  `}};c([o({type:String})],d.prototype,`medium`,void 0),c([o({type:String})],d.prototype,`direction`,void 0),c([o({type:String})],d.prototype,`lineType`,void 0),d=c([s(`obc-end-point-line`)],d);export{u as EndPointDirection,d as ObcEndPointLine};