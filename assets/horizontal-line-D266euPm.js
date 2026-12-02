import{$r as e,Ft as t,Mt as n,Nt as r,Pt as i,Xr as a,Yr as o,ii as s,ri as c,ti as l}from"./index-ChT0uVmO.js";var u=class extends a{constructor(...e){super(...e),this.medium=n.normal,this.lineType=r.fluid,this.length=1}render(){if(this.lineType===r.connector){let t=this.length*24;return e`<svg
        width="${t}"
        height="24"
        viewBox="0 0 ${t} 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          x1="0"
          y1="12"
          x2="${t}"
          y2="12"
          stroke-width="1"
          stroke="var(--element-neutral-color)"
          stroke-dasharray="4,2"
          stroke-dashoffset="2"
        />
      </svg> `}let n=i(this.medium),a=this.length*24+1,o=t(this.lineType);return e`
      <div class="wrapper" style="height: 24px; width: ${this.length*24}px;">
        <svg
          class="line"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="-.5 0 ${a} 24"
          height="24"
          width=${a}
        >
          <line
            x1="-0.5"
            y1="12"
            x2="${a-.5}"
            y2="12"
            stroke-width=${o}
            stroke="var(${n.inner})"
          />
          <line
            x1="-0.5"
            y1="${11.5-o/2}"
            x2="${a-.5}"
            y2="${11.5-o/2}"
            stroke-width="1"
            stroke="var(${n.outer})"
          />
          <line
            x1="-0.5"
            y1="${12.5+o/2}"
            x2="${a-.5}"
            y2="${12.5+o/2}"
            stroke-width="1"
            stroke="var(${n.outer})"
          />
        </svg>
      </div>
    `}static{this.styles=l`
    :host {
      display: block;
      line-height: 0;
    }
    svg {
      position: relative;
      left: -0.5px;
      top: -12px;
    }
  `}};c([o({type:String})],u.prototype,`medium`,void 0),c([o({type:String})],u.prototype,`lineType`,void 0),c([o({type:Number})],u.prototype,`length`,void 0),u=c([s(`obc-horizontal-line`)],u);export{u as ObcHorizontalLine};