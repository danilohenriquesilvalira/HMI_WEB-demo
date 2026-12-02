import{$r as e,Xr as t,Yr as n,Zr as r,ii as i,ni as a,ri as o,ti as s}from"./index-ChT0uVmO.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  width: 100%;
  max-width: 640px;
}

.wrapper {
  display: flex;
  align-items: center;
  width: 100%;
  height: var(--global-size-spacing-touch-target-min);
  padding-inline-start: var(--global-size-spacing-list-item-padding-horizontal);
  border-top: 1px solid var(--border-outline-color);
}

.wrapper .actions {
    display: flex;
    height: 100%;
    align-items: center;
    line-height: 0;
  }
`,l=class extends t{constructor(...e){super(...e),this.hasActions=!1,this.boundActionElements=new Set,this.syncActionElementListeners=()=>{for(let e of this.boundActionElements)e.removeEventListener(`click`,this.handleAssignedActionClick);if(this.boundActionElements.clear(),this.hasActions)for(let e of this.resolvedActionElements)e.addEventListener(`click`,this.handleAssignedActionClick),this.boundActionElements.add(e)},this.handleAssignedActionClick=e=>{let t=e.currentTarget;if(!(t instanceof HTMLElement))return;let n=this.resolvedActionElements.indexOf(t);n!==-1&&this.dispatchAction(n+1)}}static{this.styles=a(c)}get resolvedActionElements(){let e=this.renderRoot.querySelector(`slot`);return e?e.assignedElements({flatten:!0}).filter(e=>e instanceof HTMLElement):[]}dispatchAction(e){this.dispatchEvent(new CustomEvent(`action-click`,{detail:{action:e},bubbles:!0,composed:!0}))}updated(e){super.updated(e),e.has(`hasActions`)&&this.syncActionElementListeners()}disconnectedCallback(){super.disconnectedCallback();for(let e of this.boundActionElements)e.removeEventListener(`click`,this.handleAssignedActionClick);this.boundActionElements.clear()}render(){return e`
      <div class="wrapper" part="wrapper">
        ${this.hasActions?e`
                <div class="actions" part="actions">
                  <slot @slotchange=${this.syncActionElementListeners}></slot>
                </div>
              `:r}
      </div>
    `}};o([n({type:Boolean,attribute:`has-actions`})],l.prototype,`hasActions`,void 0),l=o([i(`obc-form-footer-container`)],l);export{l as ObcFormFooterContainer};