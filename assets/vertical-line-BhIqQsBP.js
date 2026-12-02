import{$r as e,Ft as t,Mt as n,Nt as r,Pt as i,Xr as a,Yr as o,ii as s,ri as c,ti as l}from"./index-CmsU_36H.js";var u=class extends a{constructor(...e){super(...e),this.medium=n.normal,this.lineType=r.fluid,this.length=1}render(){if(this.lineType===r.connector){let t=this.length*24;return e`<svg
        width="24"
        height="${t}"
        viewBox="0 0 24 ${t}"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          y1="0"
          x1="12"
          y2="${t}"
          x2="12"
          stroke-width="1"
          stroke="var(--element-neutral-color)"
          stroke-dasharray="4,2"
          stroke-dashoffset="2"
        />
      </svg> `}let n=this.length*24+1,a=i(this.medium),o=t(this.lineType);return e`
      <div class="wrapper" style="width: 24px; height: ${this.length*24}px;">
        <svg
          class="line"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -.5  24 ${n}"
          width="24"
          height=${n}
        >
          <line
            y1="-.5"
            x1="12"
            y2="${n-.5}"
            x2="12"
            stroke-width=${o}
            stroke="var(${a.inner})"
          />
          <line
            y1="-.5"
            x1=${11.5-o/2}
            y2="${n-.5}"
            x2=${11.5-o/2}
            stroke-width="1"
            stroke="var(${a.outer})"
          />
          <line
            y1="-.5"
            x1=${12.5+o/2}
            y2="${n-.5}"
            x2=${12.5+o/2}
            stroke-width="1"
            stroke="var(${a.outer})"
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
      top: -0.5px;
      left: -12px;
    }
  `}};c([o({type:String})],u.prototype,`medium`,void 0),c([o({type:String})],u.prototype,`lineType`,void 0),c([o({type:Number})],u.prototype,`length`,void 0),u=c([s(`obc-vertical-line`)],u);export{u as ObcVerticalLine};