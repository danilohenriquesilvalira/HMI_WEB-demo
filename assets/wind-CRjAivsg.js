import{$r as e,Bn as t,Jr as n,Xr as r,Yr as i,gr as a,ii as o,ni as s,ri as c,ti as l}from"./index-CmsU_36H.js";import{i as u,n as d,t as f}from"./vessel-U3WacVCT.js";import{t as p}from"./environment-CvYp1bpj.js";import{l as m,u as h}from"./watch-CP9pGBhk.js";import{renderWindForcePattern as g}from"./force-pattern-aZpYYSCM.js";var _=l`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  width: 100%;
  height: 100%;
}

.wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.wrapper > * {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
`,v=function(e){return e.auto=`auto`,e.small=`small`,e.medium=`medium`,e.large=`large`,e}({}),y=function(e){return e.histogram=`histogram`,e.forceGraphics=`forceGraphics`,e}({}),b=96,x=200,S=50,C=.875,w=1.28125,T=class extends r{constructor(...e){super(...e),this.currentWindFromDirection=0,this.currentWindSpeedKnots=25,this.windHistogramData=[],this.vesselImage=f.genericTop,this.vesselHeadingDeg=0,this.variant=`auto`,this.smallVariantMaxPx=b,this.mediumVariantMaxPx=x,this.visualization=`histogram`,this.priority=t.regular,this._autoVariant=`medium`,this._isObservingResize=!1}connectedCallback(){super.connectedCallback(),this.syncResizeObserver()}disconnectedCallback(){super.disconnectedCallback(),this.stopResizeObserver()}firstUpdated(){this.variant===`auto`&&this.setAutoVariant(this.clientWidth,this.clientHeight)}updated(e){e.has(`variant`)&&this.syncResizeObserver(),(e.has(`smallVariantMaxPx`)||e.has(`mediumVariantMaxPx`))&&this.setAutoVariant(this.clientWidth,this.clientHeight)}syncResizeObserver(){this.variant!==`auto`||typeof ResizeObserver>`u`?this.stopResizeObserver():(this._resizeObserver||=new ResizeObserver(e=>{let t=e[0];if(!t||this.variant!==`auto`)return;let{width:n,height:r}=t.contentRect;this.setAutoVariant(n,r)}),this._isObservingResize||=(this._resizeObserver.observe(this),!0))}stopResizeObserver(){this._resizeObserver&&this._isObservingResize&&(this._resizeObserver.disconnect(),this._isObservingResize=!1)}setAutoVariant(e,t){let n=E(Math.min(e,t),this.smallVariantMaxPx,this.mediumVariantMaxPx);n!==this._autoVariant&&(this._autoVariant=n)}get effectiveVariant(){return this.variant===`auto`?this._autoVariant:k(this.variant)?this.variant:this._autoVariant}render(){let n=this.effectiveVariant,r=n===`large`?m.double:m.single,i=n===`small`?[]:[{size:d.medium,transform:`rotate(${this.vesselHeadingDeg}deg)`,...u(this.vesselImage,this.vesselImageSrc)}],{windSymbolRadius:a,scaleWindIcon:o}=O(n);return e`
      <div class="wrapper variant-${n}">
        ${this.renderVisualizationLayer(n)}
        <obc-watch
          .watchCircleType=${r}
          .priority=${this.priority}
          .windKnots=${this.currentWindSpeedKnots}
          .windFromDirectionDeg=${this.currentWindFromDirection}
          .windColor=${this.priority===t.enhanced?`var(--instrument-enhanced-secondary-color)`:void 0}
          .windSymbolRadius=${a}
          .scaleWindIcon=${o}
          crosshairEnabled
          northArrow
          tickmarksInside
          .showLabels=${!0}
          .insideLabelsFlush=${!0}
          .vessels=${i}
        ></obc-watch>
      </div>
    `}get visualizationColor(){return this.priority===t.enhanced?`var(--instrument-enhanced-tertiary-color)`:`var(--instrument-regular-tertiary-color)`}renderVisualizationLayer(t){return this.visualization===`forceGraphics`?e`
        <svg width="100%" height="100%" viewBox="-200 -200 400 400">
          ${g({fromDirectionDeg:this.currentWindFromDirection,radius:D(t),patternScale:t===`large`?C:w,color:this.visualizationColor})}
        </svg>
      `:this.renderWindHistogram(t)}renderWindHistogram(t){let n=D(t),r=S,i={x:0,y:0},o=Math.max(...this.windHistogramData.map(e=>e.occurrences)),s=Number.isFinite(o)&&o>0,c=Array(360).fill(0);if(this.windHistogramData.length>1){let e=[...this.windHistogramData].sort((e,t)=>e.direction-t.direction);for(let t=0;t<e.length;t++){let n=e[t],r=e[(t+1)%e.length],i=n.direction,a=r.direction>i?r.direction:r.direction+360;for(let e=i;e<a;e++){let t=(e-i)/(a-i),o=n.occurrences+t*(r.occurrences-n.occurrences);c[e%360]=o}}}else this.windHistogramData.length===1&&c.fill(this.windHistogramData[0].occurrences);let l=``;for(let e=0;e<360;e++){let t=a(e-90),u=c[e],d=s?n-u/o*(n-r):n,f=i.x+d*Math.cos(t),p=i.y+d*Math.sin(t);l+=`L ${f} ${p} `}return e`
      <svg width="100%" height="100%" viewBox="-200 -200 400 400">
        <mask id="mask">
          <circle
            cx="0"
            cy="0"
            r="${n}"
            stroke-width="1"
            fill="white"
          />
          <path d="M 0 ${-n} ${l}Z" fill="black" />
          <circle
            cx="0"
            cy="0"
            r="${r}"
            vector-effect="non-scaling-stroke"
            stroke="white"
            stroke-width="1"
            fill="transparent"
          />
        </mask>
        <circle
          cx="0"
          cy="0"
          r="${n}"
          vector-effect="non-scaling-stroke"
          stroke="${this.visualizationColor}"
          stroke-width="1"
          fill="${this.visualizationColor}"
          mask="url(#mask)"
        />
      </svg>
    `}static{this.styles=s(_)}};c([i({type:Number})],T.prototype,`currentWindFromDirection`,void 0),c([i({type:Number})],T.prototype,`currentWindSpeedKnots`,void 0),c([i({type:Array,attribute:!1})],T.prototype,`windHistogramData`,void 0),c([i({type:String})],T.prototype,`vesselImage`,void 0),c([i({type:Object,attribute:!1})],T.prototype,`vesselImageSrc`,void 0),c([i({type:Number})],T.prototype,`vesselHeadingDeg`,void 0),c([i({type:String})],T.prototype,`variant`,void 0),c([i({type:Number})],T.prototype,`smallVariantMaxPx`,void 0),c([i({type:Number})],T.prototype,`mediumVariantMaxPx`,void 0),c([i({type:String})],T.prototype,`visualization`,void 0),c([i({type:String})],T.prototype,`priority`,void 0),c([n()],T.prototype,`_autoVariant`,void 0),T=c([o(`obc-wind`)],T);function E(e,t,n){return e<Math.min(t,n)?`small`:e<Math.max(t,n)?`medium`:`large`}function D(e){return h(e===`large`?m.double:m.single)}function O(e){switch(e){case`large`:return{windSymbolRadius:h(m.double)+p,scaleWindIcon:1};case`medium`:return{windSymbolRadius:62,scaleWindIcon:1.5};case`small`:return{windSymbolRadius:3,scaleWindIcon:2.667}}}function k(e){return e===`small`||e===`medium`||e===`large`}export{T as ObcWind,v as WindVariant,y as WindVisualization,O as resolveWindArrowPlacement};