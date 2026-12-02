import{$r as e,Jr as t,Kr as n,Xr as r,Yr as i,ii as a,ni as o,ri as s,ti as c}from"./index-CmsU_36H.js";import{o as l}from"./poi-button-B2T63pXp.js";import{t as u}from"./poi-9xcg7BTM.js";import"./poi-base-C4AaW3qY.js";import"./poi-aton-BTPqgE8y.js";import"./poi-data-8A_st3VT.js";import"./poi-vessel-Co7FVEZf.js";import"./poi-layer-stack-CqZd3CuP.js";import{MediaFit as d,computeMediaProjection as f,projectPoint as p}from"./poi-projection-CA-Z5P4G.js";var m=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  position: relative;
}

.wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.media {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.media ::slotted(img),
.media ::slotted(video) {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: inherit;
}

.overlay {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

.overlay ::slotted(obc-poi-layer-stack) {
  position: absolute;
  left: 0;
  right: 0;
  top: var(--obc-poi-controller-stack-top, 15%);
  transform: translateY(-50%);
  height: var(--obc-poi-controller-stack-height, 50%);
  max-height: 100%;
  pointer-events: none;
  gap: var(--obc-poi-controller-stack-gap, 8px);
}
`,h=function(e){return e.Data=`data`,e.Vessel=`vessel`,e.Aton=`aton`,e}({}),g={data:`obc-poi-data`,vessel:`obc-poi-vessel`,aton:`obc-poi-aton`},_=function(e){return e.Contain=`contain`,e.Cover=`cover`,e}({}),v=`data-controller-layer`,y=`background`,b=class extends r{constructor(...e){super(...e),this.fit=`contain`,this.frames=null,this.detections=null,this.frameIndex=null,this.confidenceMin=null,this.classFilter=null,this.keyFn=null,this.xFilterCutoffHz=null,this.yFilterCutoffHz=null,this.mediaWidth=0,this.mediaHeight=0,this.renderWidth=0,this.renderHeight=0,this.syncRaf=0,this.handleMediaSlotChange=()=>this.setupMediaObservers(),this.handleStackSlotChange=()=>{this.currentLayer=null,this.setupLayerObserver(),this.scheduleSync()},this.controllerTargets=new Map,this.currentMedia=null,this.currentLayer=null,this.mediaHandlers={loadedmetadata:()=>{this.currentMedia&&this.updateMediaMetrics(this.currentMedia)},timeupdate:()=>this.requestUpdate(),seeked:()=>this.requestUpdate(),load:()=>{this.currentMedia&&this.updateMediaMetrics(this.currentMedia)}}}firstUpdated(){this.setupMediaObservers(),(this.shadowRoot?.querySelector(`slot[name="media"]`))?.addEventListener(`slotchange`,this.handleMediaSlotChange),(this.shadowRoot?.querySelector(`slot[name="stack"]`))?.addEventListener(`slotchange`,this.handleStackSlotChange)}updated(e){(e.has(`detections`)||e.has(`frames`)||e.has(`frameIndex`)||e.has(`fit`)||e.has(`confidenceMin`)||e.has(`classFilter`)||e.has(`mediaWidth`)||e.has(`mediaHeight`)||e.has(`renderWidth`)||e.has(`renderHeight`))&&this.scheduleSync()}scheduleSync(){this.syncRaf||=requestAnimationFrame(()=>{this.syncRaf=0,this.syncTargetsToCustomStack()})}disconnectedCallback(){super.disconnectedCallback(),this.syncRaf&&=(cancelAnimationFrame(this.syncRaf),0),this.resizeObserver?.disconnect(),this.resizeObserver=void 0,this.layerResizeObserver?.disconnect(),this.layerResizeObserver=void 0,this.currentLayer=null,this.detachMediaListeners(),this.controllerTargets.clear(),(this.shadowRoot?.querySelector(`slot[name="media"]`))?.removeEventListener(`slotchange`,this.handleMediaSlotChange),(this.shadowRoot?.querySelector(`slot[name="stack"]`))?.removeEventListener(`slotchange`,this.handleStackSlotChange)}setupLayerObserver(){let e=this.resolveTargetLayer();e!==this.currentLayer&&(this.layerResizeObserver?.disconnect(),this.layerResizeObserver=void 0,this.currentLayer=e,e&&(this.layerResizeObserver=new ResizeObserver(()=>{this.scheduleSync()}),this.layerResizeObserver.observe(e)))}resolveTargetLayer(){let e=this.getStackElement();if(!e)return null;let t=e.querySelector(`obc-poi-layer[${v}="${y}"]`);if(t)return t;let n=Array.from(e.querySelectorAll(`obc-poi-layer`)),r=e=>e.isSelected===!0;return n.find(e=>!r(e))??n[n.length-1]??null}setupMediaObservers(){this.resizeObserver?.disconnect(),this.resizeObserver=void 0;let e=this.getMediaElement();e&&(this.currentMedia&&this.currentMedia!==e&&this.detachMediaListeners(),this.currentMedia=e,this.updateMediaMetrics(e),e instanceof HTMLVideoElement?(e.addEventListener(`loadedmetadata`,this.mediaHandlers.loadedmetadata),e.addEventListener(`timeupdate`,this.mediaHandlers.timeupdate),e.addEventListener(`seeked`,this.mediaHandlers.seeked)):e instanceof HTMLImageElement&&(e.complete||e.addEventListener(`load`,this.mediaHandlers.load)),this.resizeObserver=new ResizeObserver(()=>{this.updateMediaMetrics(e)}),this.resizeObserver.observe(e))}detachMediaListeners(){this.currentMedia&&=(this.currentMedia instanceof HTMLVideoElement?(this.currentMedia.removeEventListener(`loadedmetadata`,this.mediaHandlers.loadedmetadata),this.currentMedia.removeEventListener(`timeupdate`,this.mediaHandlers.timeupdate),this.currentMedia.removeEventListener(`seeked`,this.mediaHandlers.seeked)):this.currentMedia instanceof HTMLImageElement&&this.currentMedia.removeEventListener(`load`,this.mediaHandlers.load),null)}getMediaElement(){let e=this.mediaElements?.[0];return e instanceof HTMLVideoElement||e instanceof HTMLImageElement?e:null}getStackElement(){let e=this.stackElements?.[0];return e instanceof HTMLElement?e:null}updateMediaMetrics(e){let t=e.getBoundingClientRect();this.renderWidth=t.width,this.renderHeight=t.height,e instanceof HTMLVideoElement?(this.mediaWidth=e.videoWidth||this.mediaWidth,this.mediaHeight=e.videoHeight||this.mediaHeight):(this.mediaWidth=e.naturalWidth||this.mediaWidth,this.mediaHeight=e.naturalHeight||this.mediaHeight)}getActiveDetections(){if(Array.isArray(this.detections))return this.filterDetections(this.detections);if(!Array.isArray(this.frames)||this.frames.length===0)return[];let e=this.pickFrame();return e?this.filterDetections(e.detections??[]):[]}filterDetections(e){let t=e;return this.confidenceMin!==null&&this.confidenceMin!==void 0&&(t=t.filter(e=>e.confidence===void 0||e.confidence>=this.confidenceMin)),Array.isArray(this.classFilter)&&this.classFilter.length>0&&(t=t.filter(e=>e.class!==void 0&&this.classFilter.includes(e.class))),t}pickFrame(){let e=this.frames??[];if(e.length===0)return null;let t=this.getMediaElement();if(this.frameIndex!==null&&this.frameIndex!==void 0)return e[this.frameIndex]??e[e.length-1]??null;if(t instanceof HTMLVideoElement){let n=t.currentTime,r=e[0]??null,i=1/0;for(let t of e){if(typeof t.timestamp!=`number`)continue;let e=Math.abs(t.timestamp-n);e<i&&(r=t,i=e)}return r}return e[0]??null}computeCurrentProjection(){return f({mediaWidth:this.mediaWidth,mediaHeight:this.mediaHeight,renderWidth:this.renderWidth,renderHeight:this.renderHeight,fit:this.fit===`cover`?d.Cover:d.Contain})}mapDetection(e,t=this.computeCurrentProjection()){if(!t)return null;let n=p(t,e.x,e.y);return{x:n.x,y:n.y,scale:t.scale}}syncTargetsToCustomStack(){let e=()=>{this.controllerTargets.size!==0&&(this.controllerTargets.forEach(e=>e.remove()),this.controllerTargets.clear())};this.currentLayer&&this.currentLayer.isConnected||this.setupLayerObserver();let t=this.currentLayer;if(!t){e();return}let n=this.getBoundingClientRect(),r=t.getBoundingClientRect().bottom-n.top,i=this.getActiveDetections(),a=new Set,o=this.computeCurrentProjection();i.forEach((e,n)=>{let i=this.mapDetection(e,o);if(!i)return;let s=e.id??(this.keyFn?this.keyFn(e,n):`index:${n}`);a.add(s);let c=g[e.variant??`data`],d=this.controllerTargets.get(s);d&&d.tagName.toLowerCase()!==c&&(d.remove(),this.controllerTargets.delete(s),d=void 0),d||(d=document.createElement(c),d.dataset.controller=`1`,d.dataset.detectionIndex=String(n),d.fixedTarget=!1,this.controllerTargets.set(s,d));let f=e.icon?.toLowerCase()??null,p=d.firstElementChild;f?p?.tagName.toLowerCase()!==f&&(p?.remove(),d.appendChild(document.createElement(f))):p&&p.remove(),d.isConnected&&d.parentElement!==null||t.appendChild(d),d.dataset.detectionIndex=String(n),d.x=i.x,d.y=Math.max(0,i.y-r);let m=typeof e.box_width==`number`&&Number.isFinite(e.box_width)?e.box_width*i.scale:null,h=typeof e.box_height==`number`&&Number.isFinite(e.box_height)?e.box_height*i.scale:null;d.boxWidth=m,d.boxHeight=h,d.buttonType=l(m,h);let _=e.heading??e.direction;typeof _==`number`&&Number.isFinite(_)&&(d.relativeDirection=_),d.state=e.state??u.Enabled,d.data=e.data??[],d.xFilterCutoffHz=this.xFilterCutoffHz??16,d.yFilterCutoffHz=this.yFilterCutoffHz??16}),Array.from(this.controllerTargets.entries()).forEach(([e,t])=>{a.has(e)||(t.remove(),this.controllerTargets.delete(e))})}render(){return e`
      <div class="wrapper">
        <div class="media">
          <slot name="media"></slot>
        </div>
        <div class="overlay">
          <slot name="stack"></slot>
        </div>
      </div>
    `}static{this.styles=o(m)}};s([i({type:String})],b.prototype,`fit`,void 0),s([i({type:Array})],b.prototype,`frames`,void 0),s([i({type:Array})],b.prototype,`detections`,void 0),s([i({type:Number})],b.prototype,`frameIndex`,void 0),s([i({type:Number})],b.prototype,`confidenceMin`,void 0),s([i({type:Array})],b.prototype,`classFilter`,void 0),s([i({attribute:!1})],b.prototype,`keyFn`,void 0),s([i({type:Number,attribute:`x-filter-cutoff-hz`})],b.prototype,`xFilterCutoffHz`,void 0),s([i({type:Number,attribute:`y-filter-cutoff-hz`})],b.prototype,`yFilterCutoffHz`,void 0),s([t()],b.prototype,`mediaWidth`,void 0),s([t()],b.prototype,`mediaHeight`,void 0),s([t()],b.prototype,`renderWidth`,void 0),s([t()],b.prototype,`renderHeight`,void 0),s([n({slot:`media`,flatten:!0})],b.prototype,`mediaElements`,void 0),s([n({slot:`stack`,flatten:!0})],b.prototype,`stackElements`,void 0),b=s([a(`obc-poi-controller`)],b);export{b as ObcPoiController,y as POI_CONTROLLER_BACKGROUND_LAYER,v as POI_CONTROLLER_LAYER_ATTR,h as PoiDetectionVariant,_ as PoiFitMode};