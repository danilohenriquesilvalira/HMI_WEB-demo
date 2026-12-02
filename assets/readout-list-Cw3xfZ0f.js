import{$r as e,Xr as t,Yr as n,cn as r,ii as i,ni as a,ri as o,rn as s,sn as c,ti as l}from"./index-h7jRc6dQ.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
}

/* Vertical stack of rows. The 4px row gap matches the rich detail rows in
   \`obc-automation-tank\`; override via \`--obc-readout-list-row-gap\`. */
.list {
  display: flex;
  flex-direction: column;
  gap: var(--obc-readout-list-row-gap, 4px);
  width: 100%;
}
`,d=`obc-readout-list-item`,f=[`unit`,`src`,`value`,`valuetype`,`setpoint`,`advice`,`max-digits`,`fraction-digits`,`has-degree`,`has-setpoint`,`has-advice`];function p(e){return e.valueType===s.text}function m(e){return e==null||Number.isNaN(e)?0:String(Math.trunc(Math.abs(e))).length}var h=class extends t{constructor(...e){super(...e),this.showDebugOverlay=!1,this.handleSlotChange=()=>{this.align(),this.observeChildren()}}updated(e){super.updated(e),e.has(`showDebugOverlay`)&&this.align()}disconnectedCallback(){this.mutationObserver?.disconnect(),this.mutationObserver=void 0,super.disconnectedCallback()}get items(){return((this.shadowRoot?.querySelector(`slot`))?.assignedElements({flatten:!0})??[]).flatMap(e=>e.tagName.toLowerCase()===d?[e]:Array.from(e.querySelectorAll(d)))}align(){let e=this.items;if(e.length===0)return;let t=0,n=0,i=``,a=``,o=!1,l=!1;for(let u of e){let e=!p(u)||u.hasSetpoint||u.hasAdvice;e&&(n=Math.max(n,c(u.fractionDigits)),t=Math.max(t,c(u.maxDigits)));let d=r(u.value,u.valueType??s.number);t=Math.max(t,m(d),u.hasSetpoint?m(u.setpoint):0,u.hasAdvice?m(u.advice):0);let f=(d??0)<0||u.hasSetpoint&&(u.setpoint??0)<0||u.hasAdvice&&(u.advice??0)<0,h=(e&&(u.valueOptions?.hasSignSpacer||u.setpointOptions?.hasSignSpacer||u.adviceOptions?.hasSignSpacer))??!1;(f||h)&&(l=!0),u.unit&&u.unit.length>i.length&&(i=u.unit),u.src&&u.src.length>a.length&&(a=u.src),u.hasDegree&&(o=!0)}let u=t>0?(l?`-`:``)+`0`.repeat(t)+(n>0?`.${`0`.repeat(n)}`:``):void 0;this.mutationObserver?.disconnect();for(let t of e)t.valueOptions={...t.valueOptions,spaceReserver:p(t)?void 0:u},t.setpointOptions={...t.setpointOptions,spaceReserver:u},t.adviceOptions={...t.adviceOptions,spaceReserver:u},t.unitOptions={...t.unitOptions,spaceReserver:i||void 0},t.srcOptions={...t.srcOptions,spaceReserver:a||void 0},t.hasDegreeSpacer=o&&!t.hasDegree,t.showDebugOverlay=this.showDebugOverlay;this.observeChildren()}observeChildren(){this.mutationObserver||=new MutationObserver(()=>this.align()),this.mutationObserver.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:f})}render(){return e`
      <div class="list" part="list">
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}static{this.styles=a(u)}};o([n({type:Boolean,reflect:!0})],h.prototype,`showDebugOverlay`,void 0),h=o([i(`obc-readout-list`)],h);export{h as ObcReadoutList};