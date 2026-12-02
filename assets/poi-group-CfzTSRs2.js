import{$r as e,Jr as t,Kr as n,Tr as r,Xr as i,Yr as a,ai as o,ii as s,ni as c,ri as l,ti as u}from"./index-h7jRc6dQ.js";import{r as d}from"./poi-button-wvMkAlVz.js";import{a as f,o as p,r as m}from"./poi-4Z0pHX5y.js";import{n as h,r as g,t as _}from"./poi-css-vars-T-ncX_D4.js";import"./poi-data-BChppuCy.js";import{t as v}from"./poi-position-DWNzSkWY.js";import{n as y,t as b}from"./poi-visual-state-C1W0Vj3O.js";import{i as x,r as S,t as C}from"./animation-utils-BdL2QS6m.js";var w=u`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  position: absolute;
  inset: 0;
  pointer-events: none;
  /* Spacing between expanded POI targets in a group */
  --obc-poi-group-expanded-spacing: 50px;
  /* Animation timing constants (in milliseconds) */
  --obc-poi-group-top-offset-animation-ms: 100;
  --obc-poi-group-top-offset-animation-delay-ms: 0;
}

* {
  box-sizing: border-box;
}

.wrapper {
  position: absolute;
  appearance: none;
  border: none;
  background: none;
  margin: 0;
  font: inherit;
  color: inherit;
  height: 48px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  pointer-events: auto;
  z-index: 3;
  padding: var(--maneuvering-components-poi-group-padding-unchecked-top, 6px)
    var(--maneuvering-components-poi-group-padding-unchecked-horizontal, 4px)
    var(--maneuvering-components-poi-group-padding-unchecked-bottom, 2px)
    var(--maneuvering-components-poi-group-padding-unchecked-horizontal, 4px);
  transform: translate3d(var(--obc-poi-group-wrapper-x, 0px), -100%, 0);
  will-change: transform;

  /* Override mixin colors for visible-wrapper */
  --flat-enabled-border-color: transparent;
  --flat-enabled-background-color: transparent;
  --flat-hover-border-color: var(
    --overlay-flat-hover-border-color,
    color-mix(in srgb, var(--overlay-element-active-color) 12%, transparent)
  );
  --flat-hover-background-color: var(
    --overlay-flat-hover-background-color,
    rgb(0 0 0 / 32%)
  );
  --flat-pressed-border-color: var(
    --overlay-flat-active-border-color,
    color-mix(in srgb, var(--overlay-element-active-color) 12%, transparent)
  );
  --flat-pressed-background-color: var(
    --overlay-flat-active-background-color,
    rgb(0 0 0 / 48%)
  );
}

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .visible-wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.activated .visible-wrapper {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .visible-wrapper {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled .visible-wrapper {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper.with-values {
  padding: 0;
}

.visible-wrapper {
  position: absolute;
  left: 4px;
  right: 4px;
  top: 6px;
  bottom: 2px;
  border-radius: var(
    --maneuvering-components-poi-button-border-radius-round,
    1000px
  );
  overflow: clip;
}

.wrapper.with-values .visible-wrapper {
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  border-radius: 6px;
}

.backdrop {
  position: absolute;
  inset: 0;
  pointer-events: auto;
}

:host([data-exiting]) .wrapper,
:host([data-exiting]) .backdrop {
  pointer-events: none;
  opacity: 0;
}

::slotted([data-poi-target]) {
  pointer-events: auto;
}

/* Ensure targets inside groups inherit layer-style positioning when grouped in a layer. */
:host([data-in-poi-layer]) ::slotted([data-poi-target]) {
  position: absolute;
  transform-origin: 50% 50%;
  --obc-poi-layer-target-scale: 1;
  --obc-poi-layer-target-shift: calc(
    (1 - var(--obc-poi-layer-target-scale)) * 100%
  );
  transform: translateX(var(--obc-poi-target-offset-x, 0px))
    scale(var(--obc-poi-layer-target-scale));
  transition: opacity 0.1s ease-out;
}

:host([data-in-poi-layer][data-position-mode="bottom"])
  ::slotted([data-poi-target]) {
  top: auto;
  bottom: 0;
  height: 100%;
  transform: translateX(var(--obc-poi-target-offset-x, 0px))
    translateY(calc(100% - var(--obc-poi-layer-target-shift)))
    scale(var(--obc-poi-layer-target-scale));
}

:host([data-in-poi-layer]) ::slotted([data-poi-target][data-behind]),
:host([data-in-poi-layer]) ::slotted([data-poi-target][data-exiting]) {
  opacity: 0.4;
  --poi-size: 32px;
  --obc-poi-target-icon-opacity: 0;
}

:host([data-in-poi-layer]) ::slotted([data-poi-target][data-front]) {
  opacity: 1;
  --poi-size: 36px;
  --obc-poi-target-icon-opacity: 1;
}

:host([data-in-poi-layer][data-position-mode="bottom"]) .wrapper {
  transform: translate3d(var(--obc-poi-group-wrapper-x, 0px), -100%, 0);
}

::slotted([data-poi-target][data-grouped]) {
  opacity: 1;
  transition: opacity 0.1s ease-out;
}
`,T=o({ObcPoiGroup:()=>k}),E=`--obc-poi-group-expanded-spacing`,D=`--obc-poi-group-top-offset-animation-ms`,O=`--obc-poi-group-top-offset-animation-delay-ms`,k=class extends i{constructor(){super(),this.expand=!1,this.collapsing=!1,this.positionVertical=`0px`,this.internalSwapping=!1,this.wrapperOffsetX=`0px`,this.wrapperWidth=`48px`,this.wrapperVisible=!1,this.wrapperHeight=`48px`,this.wrapperHasValues=!1,this.topOffsetAnimationManager=new C,this.topOffsetProgress=0,this.slotChangeRaf=0,this.topOffsetTargets=new Map,this.lockedExpandedCenter=null,this.collapseDeltas=new Map,this.topOffsetAnimationTarget=null,this.pendingReleasedTarget=null,this.onSlotChange=()=>{this.slotChangeRaf&&cancelAnimationFrame(this.slotChangeRaf),this.slotChangeRaf=requestAnimationFrame(()=>{this.slotChangeRaf=0,this.updatePosition(),this.expand||(this.ensureFrontChildOnTop(),this.syncFrontChild())})},this.topOffsetDelayTimeout=null,this.expandedLoopRunning=!1,this.lastAppliedOffsets=new Map,this.lastTargetOrder=[],this.boundUpdatePosition=this.updatePosition.bind(this)}firstUpdated(e){super.firstUpdated(e),this.updatePosition(),this.syncFrontChild(),(this.shadowRoot?.querySelector(`slot`))?.addEventListener(`slotchange`,this.onSlotChange),this.expand||(this.wrapperVisible=!0)}connectedCallback(){super.connectedCallback(),window.addEventListener(`resize`,this.boundUpdatePosition)}disconnectedCallback(){(this.shadowRoot?.querySelector(`slot`))?.removeEventListener(`slotchange`,this.onSlotChange),window.removeEventListener(`resize`,this.boundUpdatePosition),this.stopExpandedObserver(),this.slotChangeRaf&&=(cancelAnimationFrame(this.slotChangeRaf),0),this.topOffsetAnimationManager.cancel(),this.topOffsetDelayTimeout&&=(clearTimeout(this.topOffsetDelayTimeout),null),this.resolvePendingRelease(!1),super.disconnectedCallback()}updated(e){if(super.updated(e),e.has(`expand`)){if(this.collapsing&&this.expand){this.expand=!1;return}this.setExpandedChildren(this.expand)}}willUpdate(e){super.willUpdate(e),e.has(`expand`)&&!this.expand&&this.topOffsetProgress>0&&(this.wrapperVisible=!1)}onBackdropClick(e){e.stopPropagation(),this.expand=!1}render(){return e`
      ${this.expand?e`<div @click=${this.onBackdropClick} class="backdrop"></div>`:null}
      <slot></slot>
      ${!this.expand&&this.wrapperVisible?e`<button
              @click=${this.onClick}
              class=${r({wrapper:!0,"with-values":this.wrapperHasValues})}
              style="left: 0; top: ${this.positionVertical}; width: ${this.wrapperWidth}; height: ${this.wrapperHeight}; --obc-poi-group-wrapper-x: ${this.wrapperOffsetX};"
            >
              <div class="visible-wrapper"></div>
            </button>`:null}
    `}updatePosition(){if(this.expand||this.collapsing)return;let e=Number.MAX_VALUE,t=-Number.MAX_VALUE,n=0,r=!1;if(this._children.forEach(i=>{if(p(i)){let a=this.getTargetButtonRect(i,f.Anchor),o=this.getTargetButtonRect(i,f.Group);e=Math.min(e,a.left),t=Math.max(t,a.right),n=Math.max(n,o.height||0),Array.isArray(i.data)&&i.data.length>0&&(r=!0);return}let a=i.getBoundingClientRect();e=Math.min(e,a.left),t=Math.max(t,a.right),n=Math.max(n,a.height||0)}),e!==Number.MAX_VALUE&&t!==-Number.MAX_VALUE){let i=this.getBoundingClientRect(),a=e-i.left,o=t-i.left,s=Math.max(0,o-a);this.wrapperOffsetX=`${a}px`,this.wrapperWidth=`${s}px`;let c=Number.isFinite(n)?Math.max(48,Math.round(n)):48;this.wrapperHeight=`${c}px`,this.wrapperHasValues=r}else this.wrapperOffsetX=`0px`,this.wrapperWidth=`48px`,this.wrapperHeight=`48px`,this.wrapperHasValues=!1}isMember(e){return e.parentElement===this||e.assignedSlot?.parentElement===this}getMemberSlot(){return this.querySelector(`:scope > slot.auto-group-members`)}bringChildToFront(e){let t=this.getMemberSlot();if(t&&e.assignedSlot===t){let n=t.assignedElements();if(n[n.length-1]===e)return;t.assign(...n.filter(t=>t!==e),e)}else e.parentElement===this&&this.appendChild(e)}ensureFrontChildOnTop(){let e=this.getFrontChild();e&&this.lastElementChild!==e&&this.bringChildToFront(e)}onClick(){this.expand||this.hasAttribute(`data-exiting`)||this._children.some(e=>p(e))&&(this.expand=!0)}releaseTarget(e){if(!this.isMember(e))return Promise.resolve(!1);if(this.pendingReleasedTarget)return this.pendingReleasedTarget.target===e?this.pendingReleasedTarget.promise:Promise.resolve(!1);if(!this.expand&&!this.collapsing)return this.releaseTargetToParent(e),Promise.resolve(!0);let t,n=new Promise(e=>{t=e});return this.pendingReleasedTarget={target:e,promise:n,resolve:t},this.expand=!1,n}setExpandedChildren(e){this.dispatchEvent(new CustomEvent(`expand`,{detail:{expand:this.expand},bubbles:!0,composed:!0}));let t=this.getFrontChild();e&&this.calculateTopOffsetTargets(),e||(this.topOffsetProgress>0&&(this.wrapperVisible=!1),this.lockedExpandedCenter=null),!e&&t&&this.bringChildToFront(t),this.animateTopOffset(+!!e)}calculateTopOffsetTargets(e=!1){this.topOffsetTargets.clear();let t=this._children.filter(e=>p(e));if(t.length===0)return;let n=t.map(e=>{let t=this.getTargetButtonRect(e),n=this.getCurrentLeft(e);return{child:e,currentLeft:n,centerX:n+t.width/2,width:t.width}});n.sort((e,t)=>e.currentLeft-t.currentLeft);let r=(n[0].centerX+n[n.length-1].centerX)/2,i=e&&this.lockedExpandedCenter!==null?this.lockedExpandedCenter:r;e||(this.lockedExpandedCenter=i);let a=this.getExpandedSpacing(),o=i-(n.length-1)*a/2;n.forEach((e,t)=>{let n=o+t*a-e.centerX,r=e.currentLeft;this.topOffsetTargets.set(e.child,{originalX:e.centerX,expandedOffset:n,currentExpandedOffset:n,originalLeft:r})})}refreshExpandedLayout(e=!1){this.expand&&(this.calculateTopOffsetTargets(e),this.applyTopOffsetState(this.topOffsetProgress,this.getFrontChild()),this.scheduleExpandedOffsets())}animateTopOffset(e){let t=+(e===1),n=this.topOffsetAnimationManager.isRunning()||this.topOffsetDelayTimeout!==null;if(n&&this.topOffsetAnimationTarget===t||!n&&Math.abs(this.topOffsetProgress-t)<.001)return;this.topOffsetAnimationTarget=t,this.topOffsetAnimationManager.cancel(),this.topOffsetDelayTimeout&&=(clearTimeout(this.topOffsetDelayTimeout),null),this.collapsing=e===0&&this.topOffsetProgress>0;let r=this.getFrontChild();if(e===0&&this.topOffsetProgress>0){this.collapseDeltas.clear(),this.topOffsetTargets.forEach((e,t)=>{let n=this.getCurrentLeft(t)-e.originalLeft;this.collapseDeltas.set(t,n)});let t=_(this,O,0);t>0?this.topOffsetDelayTimeout=setTimeout(()=>{this.topOffsetDelayTimeout=null,this.runTopOffsetAnimation(e,r)},t):this.runTopOffsetAnimation(e,r)}else e===1&&this.collapseDeltas.clear(),this.runTopOffsetAnimation(e,r)}runTopOffsetAnimation(e,t){let n=_(this,D,100);this.topOffsetAnimationManager.start(e,this.topOffsetProgress,{duration:n,onUpdate:n=>{this.topOffsetProgress=n,e===1&&this.updateExpandedOffsets(!0),this.applyTopOffsetState(n,t)},onComplete:()=>{this.topOffsetAnimationTarget=null,e===0&&(this.collapsing=!1,this.releasePendingTarget(),this.dispatchEvent(new CustomEvent(`collapse-finished`,{bubbles:!0,composed:!0})),this.updatePosition(),this.wrapperVisible=!0,this.stopExpandedObserver(),this.collapseDeltas.clear(),this.lastTargetOrder=[],this.lastAppliedOffsets.clear()),e===1&&(this.startExpandedObserver(),this.scheduleExpandedOffsets())},onError:e=>{console.error(`[poi-group] Error in top offset animation:`,e),this.topOffsetAnimationTarget=null,this.collapsing=!1,this.resolvePendingRelease(!1)}})}applyTopOffsetState(e,t){let n=S(e),r=t?this.getTargetButtonRect(t).height:null,i=!this.collapsing&&e>.5,a=e>.5;this.topOffsetTargets.forEach((e,o)=>{if(!this.isMember(o)){this.topOffsetTargets.delete(o),this.collapseDeltas.delete(o),this.lastAppliedOffsets.delete(o);return}let s=this.collapseDeltas.size>0,c;c=s?this.collapseDeltas.get(o)??0:this.getCurrentLeft(o)-e.originalLeft;let l=(e.currentExpandedOffset-c)*n;if(o.setRuntimeHorizontalOffsets?.(l,o.targetOffsetX),o.setRuntimeHorizontalOffsets||(o.buttonOffsetX=l),o!==t){let e=!i,t=this.resolveTargetValue(o,e);o.value=t,t===m.Overlapped?b(o,!0,g(this,o.buttonType===d.Enhanced,!0)):y(o),this.setOverlappedDataHeight(o,t===m.Overlapped,r)}else o.value=this.resolveTargetValue(o,!1),y(o),this.setOverlappedDataHeight(o,!1,r);if(a){let e=`${h(this)}px`;o.style.width=e,o.style.minWidth=e,o.style.height=e}else o.style.width=`unset`,o.style.minWidth=`unset`,o.style.height=`unset`})}getFrontChild(){let e=this._children.filter(e=>p(e));if(e.length===0)return null;let t=null,n=-1/0,r=e.find(e=>e.hasAttribute(`data-front`)),i=.001;for(let a of e){let e=typeof a.y==`number`&&Number.isFinite(a.y)?a.y:Number.parseFloat(a.getAttribute(`y`)??``);Number.isNaN(e)||(e>n+i?(n=e,t=a):Math.abs(e-n)<=i&&r&&a===r&&(t=a))}return t??e[0]??null}syncFrontChild(){let e=this.getFrontChild(),t=e?this.getTargetButtonRect(e).height:null;this._children.forEach(n=>{if(!p(n))return;let r=!this.expand&&(!e||n!==e),i=this.resolveTargetValue(n,r);n.value=i,i===m.Overlapped?b(n,!0,g(this,n.buttonType===d.Enhanced,!0)):y(n),e&&n===e?n.setAttribute(`data-front`,`true`):n.removeAttribute(`data-front`),this.setOverlappedDataHeight(n,i===m.Overlapped,t)})}startExpandedObserver(){this.expandedLoopRunning||(this.expandedLoopRunning=!0,this.runExpandedLoop())}runExpandedLoop(){if(!this.expandedLoopRunning||!this.expand)this.expandedLoopRunning=!1;else try{this.updateExpandedOffsets(),requestAnimationFrame(()=>this.runExpandedLoop())}catch(e){console.error(`[poi-group] Error in expanded loop:`,e),this.expandedLoopRunning=!1}}stopExpandedObserver(){this.expandedLoopRunning=!1,this.lastAppliedOffsets.clear(),this.lastTargetOrder=[]}scheduleExpandedOffsets(){this.expand&&this.updateExpandedOffsets()}updateExpandedOffsets(e=!1){if(!this.expand)return;let t=this._children.filter(e=>p(e)),n=[...t].map(e=>({child:e,currentLeft:this.getCurrentLeft(e)})).sort((e,t)=>e.currentLeft-t.currentLeft).map(e=>e.child),r=this.internalSwapping?n:this.lastTargetOrder.length>0?this.lastTargetOrder:n,i=this.lastTargetOrder.length!==r.length||r.some((e,t)=>this.lastTargetOrder[t]!==e);if(this.internalSwapping&&i&&this.lastTargetOrder.length>0){let e=this.getExpandedSpacing(),t=(r.length-1)*e,n=this.lockedExpandedCenter??(()=>{let e=r.map(e=>this.getCurrentLeft(e));return(Math.min(...e)+Math.max(...e))/2})();this.lockedExpandedCenter===null&&(this.lockedExpandedCenter=n);let i=n-t/2;r.forEach((t,n)=>{let r=this.topOffsetTargets.get(t);r&&(r.expandedOffset=i+n*e-r.originalX)})}this.lastTargetOrder=r,t.forEach(t=>{if(!this.isMember(t)){this.topOffsetTargets.delete(t),this.lastAppliedOffsets.delete(t);return}let n=this.topOffsetTargets.get(t);if(!n)return;let r=this.getCurrentLeft(t)-n.originalLeft;n.currentExpandedOffset=e?n.expandedOffset:x(n.currentExpandedOffset,n.expandedOffset,.1);let i=n.currentExpandedOffset-r,a=this.lastAppliedOffsets.get(t);a&&a.buttonOffsetX===i||(this.lastAppliedOffsets.set(t,{buttonOffsetX:i}),t.setRuntimeHorizontalOffsets?.(i,t.targetOffsetX),t.setRuntimeHorizontalOffsets||(t.buttonOffsetX=i))})}getCurrentLeft(e){return v(e)+(typeof e.targetOffsetX==`number`&&Number.isFinite(e.targetOffsetX)?e.targetOffsetX:0)}getTargetButtonRect(e,t=f.Group){return e.getVisualRect(t)}getExpandedSpacing(){let e=_(this,E,50);return this.wrapperHasValues?e+2:e}setOverlappedDataHeight(e,t,n){let r=Array.isArray(e.data)?e.data.length:0;if(!t||r===0||n===null||!Number.isFinite(n)){e.style.removeProperty(`--obc-poi-group-overlap-height`),e.style.removeProperty(`--obc-poi-group-overlap-shift`);return}let i=Math.max(0,n*.95),a=Math.max(0,n-i);e.style.setProperty(`--obc-poi-group-overlap-height`,`${i}px`),e.style.setProperty(`--obc-poi-group-overlap-shift`,`${a}px`)}resolveTargetValue(e,t){return t?m.Overlapped:e.selected?m.Checked:m.Unchecked}releasePendingTarget(){let e=this.pendingReleasedTarget;if(!e)return;let t=this.releaseTargetToParent(e.target);this.resolvePendingRelease(t)}resolvePendingRelease(e){let t=this.pendingReleasedTarget;t&&(this.pendingReleasedTarget=null,t.resolve(e))}releaseTargetToParent(e){if(!this.isMember(e))return!1;e.setRuntimeHorizontalOffsets?.(0,0),e.setRuntimeHorizontalOffsets||(e.buttonOffsetX=0,e.targetOffsetX=0),e.removeAttribute(`data-grouped`),e.removeAttribute(`data-joined-expanded`),e.removeAttribute(`data-pregrouped`),e.removeAttribute(`data-behind`),e.removeAttribute(`data-front`),e.removeAttribute(`data-front-exit`),e.removeAttribute(`data-exiting`),e.removeAttribute(`data-exit-lock`),e.style.removeProperty(`position`),e.style.removeProperty(`width`),e.style.removeProperty(`min-width`),e.style.removeProperty(`height`),e.style.removeProperty(`transform`),e.style.removeProperty(`--obc-poi-group-overlap-height`),e.style.removeProperty(`--obc-poi-group-overlap-shift`),y(e);let t=this.getMemberSlot();if(t&&e.assignedSlot===t){t.assign(...t.assignedElements().filter(t=>t!==e));let n=this.getRootNode();return(n instanceof ShadowRoot?n.host:null)?.releaseAssignedTarget?.(e),this.updatePosition(),this.dispatchEvent(new CustomEvent(`obc-poi-group-target-released`,{detail:{target:e},bubbles:!0,composed:!0})),!0}let n=this.parentElement;return n?(n.insertBefore(e,this),this.updatePosition(),n.requestGroupingUpdate?.(),this.dispatchEvent(new CustomEvent(`obc-poi-group-target-released`,{detail:{target:e},bubbles:!0,composed:!0})),!0):!1}static{this.styles=c(w)}};l([a({type:Boolean})],k.prototype,`expand`,void 0),l([a({type:Boolean})],k.prototype,`collapsing`,void 0),l([a({type:String,attribute:`position-vertical`})],k.prototype,`positionVertical`,void 0),l([a({type:Boolean,attribute:`internal-swapping`})],k.prototype,`internalSwapping`,void 0),l([t()],k.prototype,`wrapperOffsetX`,void 0),l([t()],k.prototype,`wrapperWidth`,void 0),l([t()],k.prototype,`wrapperVisible`,void 0),l([t()],k.prototype,`wrapperHeight`,void 0),l([t()],k.prototype,`wrapperHasValues`,void 0),l([n({flatten:!0})],k.prototype,`_children`,void 0),k=l([s(`obc-poi-group`)],k);export{T as t};