import{$r as e,Ft as t,Mt as n,Nt as r,Pt as i,Xr as a,Yr as o,ii as s,ri as c,ti as l}from"./index-h7jRc6dQ.js";var u=function(e){return e.topRight=`top-right`,e.topLeft=`top-left`,e.bottomRight=`bottom-right`,e.bottomLeft=`bottom-left`,e}({}),d=class extends a{constructor(...e){super(...e),this.medium=n.normal,this.direction=`top-right`,this.lineType=r.fluid}render(){let n=270;if(this.direction===`top-left`?n=180:this.direction===`bottom-left`?n=90:this.direction===`bottom-right`&&(n=0),this.lineType===r.connector)return e`
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          transform="rotate(${n})"
        >
          <path
            d="M16.5 11.5L15 11.5C14.9951 11.5 14.9902 11.5 14.9853 11.5C13.0826 11.5079 11.5382 13.0339 11.5007 14.9294C11.5002 14.9529 11.5 14.9764 11.5 15V16.5L12.5 16.5L12.5 15C12.5 13.6355 13.5932 12.5263 14.9516 12.5005C14.9677 12.5002 14.9838 12.5 15 12.5L16.5 12.5V11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M24 11.5H22.5V12.5L24 12.5V11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M21 11.5H18V12.5L21 12.5V11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M11.5 18V21H12.5L12.5 18H11.5Z"
            fill="var(--element-neutral-color)"
          />
          <path
            d="M11.5 22.5V24H12.5V22.5H11.5Z"
            fill="var(--element-neutral-color)"
          />
        </svg>
      `;let a=i(this.medium),o=t(this.lineType),s=5.5-o/2,c=6.5+o/2;if(this.lineType===r.air){let t=2.5,r=11.5;return e`
        <svg
          class="line"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          height="24"
          width="24"
          transform="rotate(${n})"
        >
          <path
            d="M 17 24 v -4 a 3 3 0 0 1 3 -3 h 4 v -10 h -6 a 11 11 0 0 0 -11 11 v 6 z"
            stroke="none"
            fill="var(${a.inner})"
          />
          <path
            d="M ${12.5+o/2} 24 v -4 a ${t} ${t} 0 0 1 ${t} -${t} h 4"
            stroke-width="1"
            stroke="var(${a.outer})"
            fill="none"
          />
          <path
            d="M ${11.5-o/2} 24 v -6 a ${r} ${r} 0 0 1 ${r} -${r} h 6"
            stroke-width="1"
            stroke="var(${a.outer})"
            fill="none"
          />
        </svg>
      `}return e`
        <svg
          class="line"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          height="24"
          width="24"
          transform="rotate(${n})"
        >
          <path
            d="M 12 24 v -6 a 6 6 0 0 1 6 -6 h 6"
            stroke-width=${o}
            stroke="var(${a.inner})"
            fill="none"
          />
          <path
            d="M ${12.5+o/2} 24 v -6 a ${s} ${s} 0 0 1 ${s} -${s} h 6"
            stroke-width="1"
            stroke="var(${a.outer})"
            fill="none"
          />
          <path
            d="M ${11.5-o/2} 24 v -6 a ${c} ${c} 0 0 1 ${c} -${c} h 6"
            stroke-width="1"
            stroke="var(${a.outer})"
            fill="none"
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
  `}};c([o({type:String})],d.prototype,`medium`,void 0),c([o({type:String})],d.prototype,`direction`,void 0),c([o({type:String})],d.prototype,`lineType`,void 0),d=c([s(`obc-corner-line`)],d);export{u as CornerLineDirection,d as ObcCornerLine};