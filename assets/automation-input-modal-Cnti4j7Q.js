import{$r as e,Sr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-h7jRc6dQ.js";import{ModalFocusController as c}from"./modal-focus-controller-BV8MlSYq.js";var l=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  outline: none; /* the landing point for focus on open, not a control; the ring stays on the controls */
  width: min-content;
  display: grid;
  grid-template-columns: min-content min-content;
  grid-template-areas: "actions header";

  border-radius: 12px;
  background: var(--container-global-color);
  box-shadow: var(--shadow-floating);
}

.header {
  grid-area: header;
  display: flex;
  align-items: center;
  justify-items: center;
  border-left: 1px solid var(--border-outline-color);
  padding: 8px;
}

.prewiev {
  grid-area: prewiev;
  display: none;
}

.actions {
  grid-area: actions;
  display: flex;
  flex-direction: column;
  padding: 16px 16px;
  gap: 16px;
}
`,u=class extends n{constructor(...e){super(...e),this.ariaLabel=null,this.focusController=new c(this,()=>this.shadowRoot?.querySelector(`.wrapper`)??null)}onKeydown(e){e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),this.dispatchEvent(new CustomEvent(`close-click`)))}render(){return e`
      <div
        class="wrapper"
        role="dialog"
        aria-modal="true"
        aria-label=${t(this.ariaLabel??void 0)}
        aria-labelledby=${t(this.ariaLabel?void 0:`header`)}
        tabindex="-1"
        @keydown=${this.onKeydown}
      >
        <div class="header" id="header">
          <slot name="header"></slot>
        </div>
        <div class="preview">
          <slot name="preview"></slot>
        </div>
        <div class="actions">
          <slot name="action-primary"></slot>
          <slot name="action-secondary"></slot>
        </div>
      </div>
    `}static{this.styles=a(l)}};o([r({type:String,attribute:`aria-label`})],u.prototype,`ariaLabel`,void 0),u=o([i(`obc-automation-input-modal`)],u);export{u as ObcAutomationInputModal};