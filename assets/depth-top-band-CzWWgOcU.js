import{$r as e,H as t,Jr as n,Xr as r,Y as i,Yr as a,Zr as o,ei as s,ii as c,mr as l,ni as u,ri as d,ti as f}from"./index-CmsU_36H.js";import{i as p,r as m,t as h}from"./vessel-U3WacVCT.js";import"./watch-CP9pGBhk.js";var g=f`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block; /* the chart's top slot is an absolute strip; a block host fills its width */
  position: relative;
  z-index: 2; /* above the chart canvas (z-index 1) so the hull may overlap the frame's top edge */
  pointer-events: none;
  width: 100%;
}

svg {
  display: block; /* no inline line-box gap below the graphic */
  width: 100%;
  height: auto;
  overflow: visible; /* the hull sits a few px below the waterline, over the chart */
}

.label {
  font-family: var(--font-family-main);
  font-size: calc(
    var(--global-typography-ui-label-font-size) / var(--scale, 1)
  );
  fill: var(--instrument-tick-mark-label-secondary-color);
}
`,_=function(e){return e.labels=`labels`,e.vessel=`vessel`,e}({}),v=336,y={labels:24,vessel:48},b=8,x=.6,S=160,C=24,w=class extends r{constructor(...e){super(...e),this.type=`vessel`,this.now=void 0,this.vesselImage=h.psvSide,this.minValue=0,this.maxValue=0,this.paddingLeft=0,this.paddingRight=0,this.width=384,this.fixedAspectRatio=!1,this.scaleReferenceSize=384,this.hasBar=!1,this.hasScale=!1,this._width=0,this._palette=new t(this),this._resizeController=new i(this,{callback:e=>{let t=Math.round(e[0]?.contentRect.width??0);t!==this._width&&(this._width=t,this.reportDimensions())}})}get thickness(){return Math.round(this._width*y[this.type]/v)}reportDimensions(){this.dispatchEvent(new CustomEvent(`scale-dimensions-changed`,{detail:{side:`top`,thickness:this.thickness},bubbles:!0}))}updated(e){super.updated(e),e.has(`type`)&&this.reportDimensions()}geometry(){let e=this._width>0?this._width/v:1,t=this.fixedAspectRatio?this.scaleReferenceSize:this.width||this._width,n=t>0?v/t:1/e,r=this.paddingLeft*n,i=v-this.paddingRight*n,a=this.maxValue-this.minValue;return{scale:e,left:r,right:i,now:r+(a>0&&this.now!==void 0&&Number.isFinite(this.now)?l((this.now-this.minValue)/a,0,1):1)*(i-r)}}renderLabels(e){let{left:t,right:n}=this.geometry(),r=this.maxValue-this.minValue;if(!(r>0))return o;let i=e-4,a=(e,t,n)=>s`<text class="label" x=${t} y=${i} text-anchor=${n}>${e}</text>`,c=this.minValue<0&&this.maxValue>0?a(0,t+(0-this.minValue)/r*(n-t),`middle`):o;return s`${a(this.minValue,t,`start`)}${c}${a(this.maxValue,n,`end`)}`}renderVessel(e){let{now:t}=this.geometry(),n=b,r=S*x/2,i=l(t-C,42.8,293.8),a=`M0.5 ${e} V8.5 A${n} ${n} 0 0 1 8.5 0.5 H327.5 A${n} ${n} 0 0 1 335.5 8.5 V${e}`;return s`
      <path d=${a} fill="none" stroke="var(--instrument-frame-tertiary-color)" vector-effect="non-scaling-stroke" />
      <g transform="translate(${i-r}, ${e-S*x/2}) scale(${x})">
        ${m(p(this.vesselImage,this.vesselImageSrc),this._palette.current)??o}
      </g>
    `}render(){let t=y[this.type],{scale:n}=this.geometry();return e`
      <svg
        viewBox="0 0 ${v} ${t}"
        preserveAspectRatio="none"
        style="--scale: ${n}"
      >
        ${this.type===`vessel`?this.renderVessel(t):this.renderLabels(t)}
      </svg>
    `}static{this.styles=u(g)}};d([a({type:String})],w.prototype,`type`,void 0),d([a({type:Number})],w.prototype,`now`,void 0),d([a({type:String})],w.prototype,`vesselImage`,void 0),d([a({type:Object,attribute:!1})],w.prototype,`vesselImageSrc`,void 0),d([a({type:Number})],w.prototype,`minValue`,void 0),d([a({type:Number})],w.prototype,`maxValue`,void 0),d([a({type:Number})],w.prototype,`paddingLeft`,void 0),d([a({type:Number})],w.prototype,`paddingRight`,void 0),d([a({type:Number})],w.prototype,`width`,void 0),d([a({type:Boolean})],w.prototype,`fixedAspectRatio`,void 0),d([a({type:Number})],w.prototype,`scaleReferenceSize`,void 0),d([n()],w.prototype,`_width`,void 0),w=d([c(`obc-depth-top-band`)],w);export{_ as DepthTopBandType,w as ObcDepthTopBand};