import{$r as e,Kr as t,Tr as n,Xr as r,Yr as i,ii as a,ni as o,ri as s,ti as c}from"./index-ChT0uVmO.js";import{ObcToggleButtonVerticalOptionType as l}from"./toggle-button-vertical-option-Cs55BtAX.js";var u=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  isolation: isolate;
}

.outer-wrapper {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-self: stretch;
  align-items: flex-start;
  width: 100%;
}

.wrapper {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  border-radius: 6px;
  outline: 1px solid var(--indent-enabled-border-color, rgba(0, 0, 0, 0.05));
  outline-offset: -1px;
  background: var(--indent-enabled-background-color, rgba(0, 0, 0, 0.05));
}

.outer-wrapper.flat .wrapper {
  outline: none;
  background: none;
}

::slotted(obc-toggle-button-vertical-option) {
  width: 100%;
}
`,d=class extends r{constructor(...e){super(...e),this.value=``,this.type=l.regular,this.hugWidth=!1,this.allowEmptySelection=!1,this.disabled=!1,this._originalDisabledStates=new Map}hasAnyEnabledOption(){return!this.disabled&&Array.from(this.options).some(e=>!e.disabled)}canSelectOption(e){if(this.disabled)return!1;let t=this.getOptionByValue(e);return t!==null&&!t.disabled}getOptionByValue(e){return Array.from(this.options).find(t=>t.value===e)||null}getFirstSelectableOption(){return this.disabled?null:Array.from(this.options).find(e=>!e.disabled)||null}updateSelection(e,t=!0,n=!1){let r=this.value;if(!this.hasAnyEnabledOption())this.options.forEach(e=>{e.selected=e.value===this.value}),this.updateDividers();else{if(!this.canSelectOption(e)){if(this.value&&this.getOptionByValue(this.value)){this.options.forEach(e=>{e.selected=e.value===this.value}),this.updateDividers();return}e=this.allowEmptySelection?``:this.getFirstSelectableOption()?.value||``}this.value=e,this.options.forEach(t=>{t.selected=t.value===e}),this.updateDividers(),t&&r!==e&&this.dispatchEvent(new CustomEvent(`value`,{detail:{value:e,previousValue:r}})),n&&r!==e&&this.dispatchEvent(new CustomEvent(`change`,{detail:{value:e}}))}}firstUpdated(e){super.firstUpdated(e);let t=Array.from(this.options).map(e=>e.value),n=new Set(t);if(t.length!==n.size&&console.warn(`Toggle button vertical group has duplicate values. This may cause unexpected behavior.`),this.options.forEach(e=>{this._originalDisabledStates.set(e,e.disabled),e.addEventListener(`selected`,e=>this.onOptionSelected(e)),new MutationObserver(t=>{t.forEach(t=>{t.attributeName===`disabled`&&!e.hasAttribute(`data-group-disabled`)&&(this._originalDisabledStates.set(e,e.disabled),this.handleOptionDisabledChange())})}).observe(e,{attributes:!0,attributeFilter:[`disabled`]}),e.type=this.type,this.disabled&&(e.setAttribute(`data-group-disabled`,`true`),e.disabled=!0)}),!this.value||!this.getOptionByValue(this.value)){if(this.allowEmptySelection)this.updateSelection(``,!1);else{let e=this.getFirstSelectableOption();e&&this.updateSelection(e.value,!1)}}else this.updateSelection(this.value,!1)}handleOptionDisabledChange(){if(this.getOptionByValue(this.value)?.disabled&&this.hasAnyEnabledOption()){if(this.allowEmptySelection){this.updateSelection(``);return}let e=this.getFirstSelectableOption();e&&this.updateSelection(e.value)}}willUpdate(e){e.has(`value`)&&this.updateSelection(this.value),e.has(`type`)&&this.options.forEach(e=>{e.type=this.type}),e.has(`disabled`)&&this.options.forEach(e=>{this.disabled?(e.setAttribute(`data-group-disabled`,`true`),e.disabled=!0):(e.removeAttribute(`data-group-disabled`),e.disabled=this._originalDisabledStates.get(e)||!1)})}updated(e){if(super.updated(e),this.getOptionByValue(this.value)?.disabled&&this.hasAnyEnabledOption()){if(this.allowEmptySelection){this.updateSelection(``);return}let e=this.getFirstSelectableOption();e&&this.updateSelection(e.value)}}updateDividers(){let e=this.options.length-1;this.options.forEach((t,n)=>{t.showDivider=n!==e})}onOptionSelected(e){let{value:t}=e.detail;this.updateSelection(t,!0,!0)}render(){let t={"outer-wrapper":!0,flat:this.type===l.flat,regular:this.type===l.regular,normal:this.type===l.normal,"hug-width":this.hugWidth,disabled:this.disabled};return e`
      <div class=${n(t)}>
        <div class="wrapper"><slot></slot></div>
      </div>
    `}static{this.styles=o(u)}};s([i({type:String})],d.prototype,`value`,void 0),s([i({type:String})],d.prototype,`type`,void 0),s([i({type:Boolean})],d.prototype,`hugWidth`,void 0),s([i({type:Boolean})],d.prototype,`allowEmptySelection`,void 0),s([i({type:Boolean,reflect:!0})],d.prototype,`disabled`,void 0),s([t({selector:`obc-toggle-button-vertical-option`})],d.prototype,`options`,void 0),d=s([a(`obc-toggle-button-vertical-group`)],d);export{d as ObcToggleButtonVerticalGroup};