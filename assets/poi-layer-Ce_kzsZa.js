import{$r as e,Xr as t,Yr as n,Zr as r,ai as i,ii as a,ni as o,qr as s,ri as c,ti as l}from"./index-BEPnIv44.js";import{r as u}from"./poi-button-BEKcFdux.js";import{a as d,i as f,o as p,r as m}from"./poi-DOnOhkDm.js";import{n as h,r as g,t as _}from"./poi-css-vars-C7I7AxXE.js";import"./poi-data-UexgqXCd.js";import{t as v}from"./poi-position-CONIRRTu.js";import{n as y,t as b}from"./poi-visual-state-DjCEurhM.js";import{r as x}from"./animation-utils-2iVlvSKz.js";import"./poi-group-CM7AKm0b.js";import{n as S,t as C}from"./poi-layer-grouping-utils-Bog8wRnM.js";import{n as w}from"./poi-layer-crossing-utils-BN16vLeM.js";var T=l`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  position: relative;
  width: 100%;
  min-height: var(--obc-poi-layer-min-height, 0);
  height: var(--obc-poi-layer-height, auto);
  pointer-events: auto;

  --obc-poi-layer-height: auto;
  --obc-poi-layer-auto-group-offset-y: 0;
  --obc-poi-layer-exit-delay-ms: 140;
  --obc-poi-layer-group-removal-delay-ms: 250;
  --obc-poi-layer-exit-lock-duration-ms: 500;
  --obc-poi-layer-overlap-enter: 10px;
  --obc-poi-layer-overlap-exit: 18px;
  --obc-poi-layer-overlap-pre: 16px;
  --obc-poi-layer-overlap-behind: 10px;
}

.wrapper.debug {
  background: var(--obc-poi-layer-debug-background, rgb(0 0 0 / 4%));
}

.wrapper {
  position: relative;
  width: 100%;

  height: 100%;
}

.debug-label {
  position: absolute;
  top: 4px;
  left: 6px;

  font-size: 10px;
  line-height: 1;

  color: var(--obc-poi-layer-debug-color, rgb(0 0 0 / 60%));
  pointer-events: none;
}

/* ---------- Main slot: ungrouped targets and manual groups ---------- */

.main::slotted([data-poi-target]),
.main::slotted(obc-poi-group) {
  position: absolute;
  bottom: 0;
  height: 100%;
  transform-origin: 50% 50%;

  --obc-poi-layer-target-scale: 1;
  --obc-poi-layer-target-shift: calc(
    (1 - var(--obc-poi-layer-target-scale)) * 100%
  );

  transform: translateX(-50%)
    translateY(calc(100% - var(--obc-poi-layer-target-shift)))
    scale(var(--obc-poi-layer-target-scale));
  transition:
    transform 0.1s ease-out,
    opacity 0.1s ease-out;
  pointer-events: auto;
}

.main::slotted([data-poi-target][data-grouped]) {
  opacity: 0;
}

.main::slotted([data-poi-target]:not([data-grouped])) {
  opacity: 1;
}

.main::slotted([data-poi-target][data-behind]) {
  opacity: 0.4;
  --poi-size: 32px;
  --obc-poi-target-icon-opacity: 0;
}

.main::slotted([data-poi-target][data-exiting]) {
  opacity: 0.4;
  --poi-size: 32px;
  --obc-poi-target-icon-opacity: 0;
}

.main::slotted([data-poi-target][data-front]) {
  opacity: 1;
  --poi-size: 36px;
  --obc-poi-target-icon-opacity: 1;
}

.main::slotted(obc-poi-group) {
  bottom: 0;
  height: 100%;
  transform: none;
  pointer-events: none;
}

.main::slotted(obc-poi-group[data-exiting]) {
  pointer-events: none;
}

/* ---------- Auto groups: shadow chrome, members slot-assigned ---------- */

.wrapper > obc-poi-group[data-auto-group] {
  opacity: 0;
  z-index: 2;
  transition: opacity 0.1s ease-out;
}

.wrapper > obc-poi-group[data-auto-group][data-visible] {
  opacity: 1;
}

.wrapper > obc-poi-group[data-auto-group][data-exiting] {
  pointer-events: none;
}

/*
 * Members of auto groups stay in the consumer's light DOM but are assigned
 * to the group's member slot, so they are styled from the layer stylesheet
 * (mirrors the grouped-target rules previously in poi-group.css).
 */
.auto-group-members::slotted([data-poi-target]) {
  position: absolute;
  top: auto;
  bottom: 0;
  height: 100%;
  transform-origin: 50% 50%;
  --obc-poi-layer-target-scale: 1;
  --obc-poi-layer-target-shift: calc(
    (1 - var(--obc-poi-layer-target-scale)) * 100%
  );
  transform: translateX(var(--obc-poi-target-offset-x, 0px))
    translateY(calc(100% - var(--obc-poi-layer-target-shift)))
    scale(var(--obc-poi-layer-target-scale));
  transition: opacity 0.1s ease-out;
  pointer-events: auto;
}

.auto-group-members::slotted([data-poi-target][data-behind]),
.auto-group-members::slotted([data-poi-target][data-exiting]) {
  opacity: 0.4;
  --poi-size: 32px;
  --obc-poi-target-icon-opacity: 0;
}

.auto-group-members::slotted([data-poi-target][data-front]) {
  opacity: 1;
  --poi-size: 36px;
  --obc-poi-target-icon-opacity: 1;
}

.auto-group-members::slotted([data-poi-target][data-grouped]) {
  opacity: 1;
  transition: opacity 0.1s ease-out;
}

/* ---------- Inactive stack layer dimming ---------- */

:host([data-stack-inactive])
  .main::slotted([data-poi-target]:not([data-grouped])),
:host([data-stack-inactive]) .main::slotted(obc-poi-group),
:host([data-stack-inactive]) .wrapper > obc-poi-group[data-auto-group] {
  --obc-poi-object-frame-opacity: var(--obc-poi-layer-inactive-opacity, 0.7);
  --obc-poi-data-content-opacity: var(--obc-poi-layer-inactive-opacity, 0.7);
  --obc-poi-overlap-elements-opacity: var(
    --obc-poi-layer-inactive-opacity,
    0.7
  );
  --obc-poi-label-opacity: var(--obc-poi-layer-inactive-opacity, 0.7);
}
`,E=i({ObcPoiLayer:()=>N,OverlapMode:()=>M}),D,O=`--obc-poi-layer-exit-delay-ms`,k=`--obc-poi-layer-group-removal-delay-ms`,A=`--obc-poi-layer-exit-lock-duration-ms`,j=`--obc-poi-layer-crossing-min-gap`,M=function(e){return e.Grouping=`grouping`,e.Crossing=`crossing`,e}({}),N=class extends t{static{D=this}constructor(...e){super(...e),this.label=``,this.debug=!1,this.overlapMode=`grouping`,this.isSelected=!1,this.joinWhileExpanded=!1,this.internalSwapping=!1,this.lastHeight=0,this.isGrouping=!1,this.lastGroupingSignature=``,this.groupingIds=new WeakMap,this.nextGroupingId=1,this.targetObservers=new Map,this.targetSizeElements=new Map,this.groupingRaf=0,this.heightRaf=0,this.groupRemovalTimers=new WeakMap,this.exitLockTimers=new Map,this.autoGroupCollapseTimeout=0,this.crossingModeRaf=0,this.cachedCrossingTargets=[],this.crossingTargetsDirty=!1,this.crossingOrder=[],this.crossingLastEffectiveX=new Map,this.previousPositions=new Map,this.lastOffsets=new Map,this.handleSlotChange=()=>{this.updateTargetObservers(),this.scheduleGrouping(),this.scheduleLayerHeightUpdate()},this.handleCollapseFinished=()=>{this.scheduleGrouping()},this.handlePoiDataLayoutChange=()=>{this.scheduleGrouping(),this.scheduleLayerHeightUpdate()},this.handleGroupExpand=e=>{let t=e.target;if(!t?.tagName?.toLowerCase().includes(`group`)||t.hasAttribute(`data-exiting`))return;let n=this.getAllTargets(),r=new Set(this.getGroupTargets(t));r.size!==0&&e.detail.expand&&n.forEach(e=>{if(!r.has(e)){let t=this.resolveTargetValue(e,!0);e.value=t,t===m.Overlapped?this.applyStandaloneVisualState(e,!0):this.clearStandaloneVisualState(e)}})},this.buttonOffsetXResetRaf=new Map}static{this.shadowRootOptions={...t.shadowRootOptions,slotAssignment:`manual`}}static{this.GROUP_LAYER_HOOK_ATTR=`data-in-poi-layer`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&(this.setupResizeObserver(),this.setupTargetResizeObserver(),this.setupLayerMutationObserver(),this.updateTargetObservers(),this.scheduleGrouping(),this.scheduleLayerHeightUpdate(),this.addLayerEventListeners(),(this.shadowRoot?.querySelector(`slot`))?.addEventListener(`slotchange`,this.handleSlotChange))}firstUpdated(){this.crossingTargetsDirty=!0,this.setupResizeObserver(),this.setupTargetResizeObserver(),this.setupLayerMutationObserver(),this.updateTargetObservers(),this.scheduleGrouping(),this.scheduleLayerHeightUpdate(),(this.shadowRoot?.querySelector(`slot`))?.addEventListener(`slotchange`,this.handleSlotChange),requestAnimationFrame(()=>{this.updateTargetObservers(),this.scheduleLayerHeightUpdate()}),this.addLayerEventListeners()}disconnectedCallback(){super.disconnectedCallback(),this.removeLayerEventListeners(),(this.shadowRoot?.querySelector(`slot`))?.removeEventListener(`slotchange`,this.handleSlotChange),this.resizeObserver?.disconnect(),this.targetResizeObserver?.disconnect(),this.layerMutationObserver?.disconnect(),this.targetObservers.forEach(e=>e.disconnect()),this.targetObservers.clear(),this.targetSizeElements.clear(),this.groupingRaf&&=(cancelAnimationFrame(this.groupingRaf),0),this.crossingModeRaf&&=(cancelAnimationFrame(this.crossingModeRaf),0),this.previousPositions.clear(),this.heightRaf&&=(cancelAnimationFrame(this.heightRaf),0),this.exitLockTimers.forEach(e=>window.clearTimeout(e)),this.exitLockTimers.clear(),this.autoGroupCollapseTimeout&&=(window.clearTimeout(this.autoGroupCollapseTimeout),0),this.buttonOffsetXResetRaf.forEach(e=>cancelAnimationFrame(e)),this.buttonOffsetXResetRaf.clear(),this.lastOffsets.clear(),this.crossingLastEffectiveX.clear()}addLayerEventListeners(){this.addEventListener(`obc-poi-data-layout-change`,this.handlePoiDataLayoutChange),this.addEventListener(`expand`,this.handleGroupExpand),this.addEventListener(`collapse-finished`,this.handleCollapseFinished)}removeLayerEventListeners(){this.removeEventListener(`obc-poi-data-layout-change`,this.handlePoiDataLayoutChange),this.removeEventListener(`expand`,this.handleGroupExpand),this.removeEventListener(`collapse-finished`,this.handleCollapseFinished)}setupResizeObserver(){typeof ResizeObserver<`u`&&(this.resizeObserver=new ResizeObserver(e=>{for(let t of e)this.updateLayerHeight(t.contentRect.height)}),this.wrapper&&(this.resizeObserver.observe(this.wrapper),this.updateLayerHeight(this.wrapper.getBoundingClientRect().height)))}setupTargetResizeObserver(){typeof ResizeObserver<`u`&&(this.targetResizeObserver||=new ResizeObserver(()=>this.scheduleLayerHeightUpdate()))}scheduleLayerHeightUpdate(){this.heightRaf||=requestAnimationFrame(()=>{this.heightRaf=0,this.syncLayerHeight()})}syncLayerHeight(){if(!this.isConnected)return;let e=this.getLayerMinHeight(),t=this.getLayerHeightFloor(e),n=this.getAllTargets();if(n.length===0){let e=t;this.style.setProperty(`--obc-poi-layer-height`,`${e}px`),this.updateLayerHeight(e);return}let r=new Map;n.forEach(e=>r.set(e,this.getTargetRect(e)));let i=0;r.forEach(e=>{let t=e?.height??0;Number.isFinite(t)&&(i=Math.max(i,t))});let a=Math.max(i,t);if(a<=0){this.style.setProperty(`--obc-poi-layer-height`,`0px`),this.updateLayerHeight(0);return}let o=Math.round(a);this.style.setProperty(`--obc-poi-layer-height`,`${o}px`),this.updateLayerHeight(o)}getLayerMinHeight(){let e=getComputedStyle(this).minHeight,t=Number.parseFloat(e);return Number.isFinite(t)?t:0}getLayerHeightFloor(e){return this.hasAttribute(`data-stack-inactive`)?Math.max(e,this.lastHeight):e}updateLayerHeight(e){let t=Math.round(e);t!==this.lastHeight&&(this.lastHeight=t,this.dispatchEvent(new CustomEvent(`layer-resize`,{detail:{height:t,label:this.label},bubbles:!0,composed:!0})))}updateTargetObservers(){let e=this.getAllTargets(),t=new Set(e);this.targetObservers.forEach((e,n)=>{t.has(n)||(e.disconnect(),this.targetObservers.delete(n))}),e.forEach(e=>{if(this.targetObservers.has(e))return;let t=new MutationObserver(()=>{this.scheduleGrouping(),this.scheduleLayerHeightUpdate()});t.observe(e,{attributes:!0,attributeFilter:[`style`,`y`,`button-y`]}),this.targetObservers.set(e,t)}),this.updateTargetSizeObservers(e,t)}updateTargetSizeObservers(e,t){this.targetResizeObserver&&(this.targetSizeElements.forEach((e,n)=>{t.has(n)&&e.isConnected||(this.targetResizeObserver?.unobserve(e),this.targetSizeElements.delete(n))}),e.forEach(e=>{let t=this.getTargetSizeElement(e);if(!t)return;let n=this.targetSizeElements.get(e);n!==t&&(n&&this.targetResizeObserver?.unobserve(n),this.targetResizeObserver?.observe(t),this.targetSizeElements.set(e,t))}))}getTargetSizeElement(e){return e.getVisualElement(d.Size)}isPoiLayerRelevantNode(e){return p(e)||e.tagName.toLowerCase()===`obc-poi-group`?!0:!!e.querySelector(`[${f}], obc-poi-group`)}setupLayerMutationObserver(){this.layerMutationObserver?.disconnect(),this.layerMutationObserver=new MutationObserver(e=>{let t=!1,n=!1;for(let r of e){if(r.type!==`childList`)continue;t=!0;let e=[...r.addedNodes,...r.removedNodes];for(let t of e)if(t instanceof HTMLElement&&this.isPoiLayerRelevantNode(t)){n=!0;break}if(n)break}t&&this.syncSlotAssignments(),n&&(this.updateTargetObservers(),this.scheduleGrouping(),this.scheduleLayerHeightUpdate(),this.crossingTargetsDirty=!0)}),this.layerMutationObserver.observe(this,{childList:!0,subtree:!0})}requestGroupingUpdate(){this.scheduleGrouping(),this.scheduleLayerHeightUpdate()}getMainSlot(){return this.shadowRoot?.querySelector(`slot.main`)??null}syncSlotAssignments(){let e=this.getMainSlot();if(!e)return;let t=new Set;this.getAutoGroups().forEach(e=>{this.getAutoGroupMemberSlot(e)?.assignedNodes().forEach(e=>t.add(e))});let n=Array.from(this.childNodes).filter(e=>!t.has(e)&&(e instanceof Element||e instanceof Text));e.assign(...n)}releaseAssignedTarget(e){this.syncSlotAssignments(),this.requestGroupingUpdate()}get autoGroups(){return this.getAutoGroups()}getAutoGroups(){return Array.from(this.shadowRoot?.querySelectorAll(`obc-poi-group[data-auto-group]`)??[])}getAutoGroupMemberSlot(e){return e.querySelector(`:scope > slot.auto-group-members`)}getAutoGroupOf(e){let t=e.assignedSlot;return t?.classList.contains(`auto-group-members`)?t.parentElement:null}getGroupMembers(e){if(e instanceof HTMLElement){let t=this.getAutoGroupMemberSlot(e);if(t)return t.assignedElements().filter(e=>p(e))}return Array.from(e.querySelectorAll(`[${f}]`)).filter(e=>p(e))}scheduleGrouping(){this.overlapMode===`crossing`?this.scheduleCrossingMode():this.groupingRaf||=requestAnimationFrame(()=>{this.groupingRaf=0,this.updateGrouping()})}scheduleCrossingMode(){this.crossingModeRaf||=requestAnimationFrame(()=>{try{this.crossingModeRaf=0;let e=this.updateCrossingMode();this.overlapMode===`crossing`&&this.isConnected&&e&&this.scheduleCrossingMode()}catch(e){console.error(`[poi-layer] Error in crossing mode:`,e),this.crossingModeRaf=0}})}updateCrossingMode(){this.crossingTargetsDirty&&=(this.cachedCrossingTargets=this.getAllTargets(),!1);let e=this.cachedCrossingTargets,t=h(this),n=_(this,j,t+4),r=w({targets:e,buttonWidth:t,minGap:n,previousPositions:this.previousPositions,lastOffsets:this.lastOffsets,crossingOrder:this.crossingOrder,crossingLastEffectiveX:this.crossingLastEffectiveX});return this.previousPositions=r.previousPositions,this.crossingOrder=r.crossingOrder,r.shouldContinue}getGroupingId(e){let t=this.groupingIds.get(e);return t===void 0&&(t=this.nextGroupingId++,this.groupingIds.set(e,t)),t}notifyGroupingChange(e,t,n,r){let i=e=>Array.from(e,e=>this.getGroupingId(e)).sort((e,t)=>e-t),a=JSON.stringify({clusters:e.map(e=>i(e)).sort(),front:i(t),behind:i(n),pre:i(r)});a!==this.lastGroupingSignature&&(this.lastGroupingSignature=a,this.dispatchEvent(new CustomEvent(`grouping-change`,{detail:{clusters:e.map(e=>[...e]),front:[...t],behind:[...n],pregrouped:[...r]},bubbles:!0,composed:!0})))}toggleGroupLayerHook(e,t){t?e.setAttribute(D.GROUP_LAYER_HOOK_ATTR,``):e.removeAttribute(D.GROUP_LAYER_HOOK_ATTR)}updateGrouping(){if(!this.isGrouping){this.isGrouping=!0;try{let e=Array.from(this.querySelectorAll(`obc-poi-group`)).filter(e=>!e.hasAttribute(`data-auto-group`)),t=new Set;if(e.forEach(e=>{let n=this.getGroupTargets(e);this.toggleGroupLayerHook(e,n.length>0),n.forEach(e=>t.add(e))}),e.length>0&&e.some(e=>e.expand===!0||e.collapsing===!0))return;let n=this.getAllTargets().filter(e=>!t.has(e)&&!e.hasAttribute(`data-stack-returning`)),r=this.getBoundingClientRect(),i=getComputedStyle(this).getPropertyValue(`--obc-poi-layer-overlap-enter`),a=getComputedStyle(this).getPropertyValue(`--obc-poi-layer-overlap-exit`),o=getComputedStyle(this).getPropertyValue(`--obc-poi-layer-overlap-pre`),s=getComputedStyle(this).getPropertyValue(`--obc-poi-layer-overlap-behind`),c=(e,t)=>{let n=Number.parseFloat(e);return Number.isFinite(n)?n:t},l=c(i,10),u=Math.max(c(a,l+8),l),d=c(o,Math.max(l,16)),f=c(s,l),p=new Map;n.forEach(e=>{let t=this.getAutoGroupOf(e);t&&p.set(e,t)});let h=new Map;n.forEach(e=>{h.set(e,this.getTargetRectForGrouping(e,r))});let{adjacency:g,behindAdjacency:v,preGrouped:y}=C(n,h,{enterThreshold:l,exitThreshold:u,preThreshold:d,behindThreshold:f},p),b=S(n,g),x=S(n,v),w=this.getAutoGroups().filter(e=>!e.hasAttribute(`data-exiting`)),T=new Set;b.forEach(e=>{let t=this.getFrontTarget(e,h);t&&T.add(t)});let E=new Set;x.forEach(e=>{let t=this.getShortestTarget(e,h);t&&E.add(t)});let D=w.find(e=>e.expand===!0||e.collapsing===!0);if(D){let e=this.joinWhileExpanded?this.tryJoinExpandedGroup(D,n,h,l):null;if(e){let t=w.map(e=>this.getGroupMembers(e)),n=new Set;t.forEach(e=>{let t=this.getFrontTarget(e,h);t&&n.add(t)}),E.delete(e),y.delete(e),this.notifyGroupingChange(t,n,E,y)}return}let k=[...b],A=[];w.forEach(e=>{let t=this.getGroupMembers(e),n=k.findIndex(e=>e.length===t.length&&e.every(e=>t.includes(e)));if(n>=0)A.push(e),e.removeAttribute(`data-exiting`),e.setAttribute(`data-visible`,`true`),k.splice(n,1);else{let n=this.getFrontTarget(t,h);t.forEach(e=>{n&&e===n?(e.setAttribute(`data-front`,`true`),e.setAttribute(`data-front-exit`,`true`)):e.removeAttribute(`data-front`)}),t.forEach(e=>{!n||e!==n?(e.setAttribute(`data-exiting`,`true`),this.startExitLock(e)):(e.removeAttribute(`data-exiting`),e.removeAttribute(`data-exit-lock`)),e.removeAttribute(`data-grouped`),this.resetTarget(e)}),e.removeAttribute(`data-visible`),e.setAttribute(`data-exiting`,`true`),this.getAutoGroupMemberSlot(e)?.assign(),this.syncSlotAssignments(),t.forEach(e=>{n&&e===n||e.getBoundingClientRect()});let r=_(this,O,140);window.setTimeout(()=>{t.forEach(e=>{n&&e===n||e.removeAttribute(`data-exiting`)})},r),requestAnimationFrame(()=>{this.scheduleGroupRemoval(e)})}}),k.forEach(e=>{let t=document.createElement(`obc-poi-group`);t.setAttribute(`data-auto-group`,`true`),t.setAttribute(`data-position-mode`,`bottom`),t.setAttribute(`data-visible`,`true`),t.internalSwapping=!!this.internalSwapping,t.setAttribute(`position-vertical`,`${this.getGroupPositionVertical(e,h,r,t)}px`);let n=document.createElement(`slot`);n.className=`auto-group-members`,t.appendChild(n),e.forEach(e=>{e.removeAttribute(`data-grouped`)}),this.wrapper?.appendChild(t),n.assign(...e),this.syncSlotAssignments(),requestAnimationFrame(()=>{e.forEach(e=>e.setAttribute(`data-grouped`,`true`))}),A.push(t)});let j=new Set;A.forEach(e=>{this.getGroupMembers(e).forEach(e=>{j.add(e)})}),n.forEach(e=>{if(j.has(e))e.removeAttribute(`data-behind`),this.clearStandaloneVisualState(e);else{let t=e.hasAttribute(`data-exit-lock`);e.removeAttribute(`data-grouped`),e.removeAttribute(`data-joined-expanded`),e.hasAttribute(`data-front-exit`)||T.has(e)?(e.setAttribute(`data-front`,`true`),e.removeAttribute(`data-pregrouped`)):y.has(e)&&!t?(e.removeAttribute(`data-front`),e.setAttribute(`data-pregrouped`,`true`)):(e.removeAttribute(`data-front`),e.removeAttribute(`data-pregrouped`)),!t&&E.has(e)&&!T.has(e)?e.setAttribute(`data-behind`,`true`):e.removeAttribute(`data-behind`),t&&(e.removeAttribute(`data-pregrouped`),e.removeAttribute(`data-behind`));let n=e.hasAttribute(`data-behind`),r=this.resolveTargetValue(e,n);e.value=r,r===m.Overlapped?this.applyStandaloneVisualState(e,!0):this.clearStandaloneVisualState(e),this.resetTarget(e)}}),this.refreshGroupPositions(r,h),this.notifyGroupingChange(b,T,E,y),requestAnimationFrame(()=>{n.forEach(e=>e.removeAttribute(`data-front-exit`))}),this.scheduleLayerHeightUpdate()}finally{this.isGrouping=!1}}}tryJoinExpandedGroup(e,t,n,r){let i=this.getGroupTargets(e);if(i.length===0)return null;let a=new Set(i),o=t.filter(e=>!a.has(e)&&e.parentElement?.tagName.toLowerCase()!==`obc-poi-group`&&this.getAutoGroupOf(e)===null);if(o.length===0)return null;let s=e.expand===!0||e.collapsing===!0,c=i.map(e=>s?this.getTargetRect(e):n.get(e)).filter(e=>!!e).map(e=>e.left+e.width/2);if(c.length===0)return null;let l=(Math.min(...c)+Math.max(...c))/2,u=null,d=1/0;for(let e of o){let t=s?this.getTargetRect(e):n.get(e);if(t)for(let a of i){let i=s?this.getTargetRect(a):n.get(a);if(!i||Math.min(t.bottom,i.bottom)-Math.max(t.top,i.top)<=0)continue;let o=Math.max(0,Math.max(t.left,i.left)-Math.min(t.right,i.right));o<=r&&o<d&&(d=o,u=e)}}if(!u)return null;u.setAttribute(`data-joined-expanded`,`true`);let f=n.get(u),p=(f?.left===void 0?0:f.left+f.width/2)<l,m=e instanceof HTMLElement?this.getAutoGroupMemberSlot(e):null;if(m){let e=m.assignedElements().filter(e=>e!==u);m.assign(...p?[u,...e]:[...e,u]),this.syncSlotAssignments()}else p?e.insertBefore(u,i[0]??null):e.appendChild(u);u.setAttribute(`data-grouped`,`true`),u.removeAttribute(`data-behind`),u.removeAttribute(`data-pregrouped`),u.value=this.resolveTargetValue(u,!1),this.clearStandaloneVisualState(u);let h=getComputedStyle(e).getPropertyValue(`--maneuvering-components-poi-button-touch-target`),g=Number.parseFloat(h)||0;if(g>0){let e=`${g}px`;u.style.width=e,u.style.minWidth=e,u.style.height=e}return e.refreshExpandedLayout?.(!0),u}applyStandaloneVisualState(e,t){let n=e.buttonType===u.Enhanced,r=g(this,n,t);b(e,t,r)}resolveTargetValue(e,t){return t?m.Overlapped:e.selected?m.Checked:m.Unchecked}clearStandaloneVisualState(e){y(e)}refreshGroupPositions(e,t){[...Array.from(this.querySelectorAll(`obc-poi-group`)),...this.getAutoGroups()].forEach(n=>{let r=this.getGroupMembers(n);this.toggleGroupLayerHook(n,r.length>0);let i=n.hasAttribute(`position-vertical`);!n.hasAttribute(`data-auto-group`)&&!n.hasAttribute(`data-position-mode`)&&n.setAttribute(`data-position-mode`,`bottom`);let a=n.hasAttribute(`data-auto-group`)||!i;if(n.hasAttribute(`data-auto-group`)&&(n.internalSwapping=!!this.internalSwapping),r.length>0&&a){let i=e??this.getBoundingClientRect(),a=t??new Map(r.map(e=>[e,this.getTargetRectForGrouping(e,i)]));n.setAttribute(`position-vertical`,`${this.getGroupPositionVertical(r,a,i,n)}px`)}n.updatePosition?.()})}getGroupPositionVertical(e,t,n,r){let i=-1/0;e.forEach(e=>{let n=t.get(e)??e.getBoundingClientRect();i=Math.max(i,n.bottom)});let a=i-n.top,o=r?.hasAttribute(`data-auto-group`)??!1,s=getComputedStyle(this).getPropertyValue(`--obc-poi-layer-auto-group-offset-y`),c=Number.parseFloat(s)||0;return o&&this.closest(`obc-poi-layer-stack`)&&(c=0),Math.round(a+c)}resetTarget(e){typeof e.targetOffsetX==`number`&&(e.setRuntimeHorizontalOffsets?.(e.buttonOffsetX,0),e.setRuntimeHorizontalOffsets||(e.targetOffsetX=0)),this.animateButtonOffsetXToZero(e),e.style.removeProperty(`--obc-poi-target-offset-x`),e.style.removeProperty(`position`),e.style.removeProperty(`width`),e.style.removeProperty(`min-width`),e.style.removeProperty(`height`),e.style.removeProperty(`transform`),e.style.removeProperty(`--obc-poi-group-overlap-height`),e.style.removeProperty(`--obc-poi-group-overlap-shift`)}animateButtonOffsetXToZero(e){let t=e.buttonOffsetX;if(!Number.isFinite(t)||Math.abs(t)<.5){e.setRuntimeHorizontalOffsets?.(0,e.targetOffsetX),e.setRuntimeHorizontalOffsets||(e.buttonOffsetX=0);return}let n=this.buttonOffsetXResetRaf.get(e);n&&cancelAnimationFrame(n);let r=performance.now(),i=n=>{try{if(!e.isConnected){this.buttonOffsetXResetRaf.delete(e);return}let a=Math.min((n-r)/100,1),o=x(a),s=t+(0-t)*o;e.setRuntimeHorizontalOffsets?.(s,e.targetOffsetX),e.setRuntimeHorizontalOffsets||(e.buttonOffsetX=s),a<1?this.buttonOffsetXResetRaf.set(e,requestAnimationFrame(i)):this.buttonOffsetXResetRaf.delete(e)}catch(t){console.error(`[poi-layer] Error in button offset reset:`,t),this.buttonOffsetXResetRaf.delete(e)}};this.buttonOffsetXResetRaf.set(e,requestAnimationFrame(i))}scheduleGroupRemoval(e){let t=this.groupRemovalTimers.get(e);t&&window.clearTimeout(t),e.setAttribute(`data-exiting`,`true`);let n=_(this,k,250),r=window.setTimeout(()=>{e.remove(),this.groupRemovalTimers.delete(e)},n);this.groupRemovalTimers.set(e,r)}startExitLock(e){e.setAttribute(`data-exit-lock`,`true`);let t=this.exitLockTimers.get(e);t&&window.clearTimeout(t);let n=_(this,A,500),r=window.setTimeout(()=>{e.removeAttribute(`data-exit-lock`),this.exitLockTimers.delete(e)},n);this.exitLockTimers.set(e,r)}getFrontTarget(e,t){if(e.length===0)return null;let n=e[0],r=this.getTargetHeight(n,t);return e.forEach(e=>{let i=this.getTargetHeight(e,t);i>r&&(r=i,n=e)}),n}getTargetRect(e){return p(e)?e.getVisualRect(d.Largest):e.getBoundingClientRect()}getTargetRectForGrouping(e,t){let n=this.getTargetRect(e),r=v(e);if(!Number.isFinite(r))return n;let i=n.width||0,a=n.height||0,o=t.left+r-i/2,s=t.bottom-a;return new DOMRect(o,s,i,a)}getTargetHeight(e,t){let n=Number.isFinite(e.y??NaN)?e.y??0:null,r=e.getAttribute(`y`),i=Number.parseFloat(r??``),a=Number.isNaN(i)?null:i,o=typeof e.buttonY==`number`&&Number.isFinite(e.buttonY)?e.buttonY:null,s=e.getAttribute(`button-y`),c=Number.parseFloat(s??``),l=Math.max(n??0,a??0,o??0,(Number.isNaN(c)?null:c)??0);return l>0?l:(t?.get(e)??this.getTargetRect(e)).height}getShortestTarget(e,t){if(e.length===0)return null;let n=e[0],r=this.getTargetHeight(n,t);return e.forEach(e=>{let i=this.getTargetHeight(e,t);i<r&&(r=i,n=e)}),n}getAllTargets(){return Array.from(this.querySelectorAll(`[${f}]`)).filter(e=>p(e)&&!e.hasAttribute(`data-stack-selected`))}getGroupTargets(e){return this.getGroupMembers(e)}render(){return e`
      <div class="wrapper${this.debug?` debug`:``}">
        ${this.debug?e`<span class="debug-label">${this.label||`Layer`}</span>`:r}
        <slot class="main"></slot>
      </div>
    `}updated(e){e.has(`isSelected`)&&this.dispatchEvent(new Event(`layer-selection-changed`,{bubbles:!0})),this.syncSlotAssignments()}static{this.styles=o(T)}};c([n({type:String})],N.prototype,`label`,void 0),c([n({type:Boolean})],N.prototype,`debug`,void 0),c([n({type:String})],N.prototype,`overlapMode`,void 0),c([n({type:Boolean,attribute:`is-selected`})],N.prototype,`isSelected`,void 0),c([n({type:Boolean,attribute:`join-while-expanded`})],N.prototype,`joinWhileExpanded`,void 0),c([n({type:Boolean,attribute:`internal-swapping`})],N.prototype,`internalSwapping`,void 0),c([s(`.wrapper`)],N.prototype,`wrapper`,void 0),N=D=c([a(`obc-poi-layer`)],N);export{E as t};