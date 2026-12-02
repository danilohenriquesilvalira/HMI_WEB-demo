import{$r as e,Sr as t,Tr as n,Xr as r,Yr as i,ai as a,ii as o,ni as s,qr as c,ri as l,ti as u}from"./index-CmsU_36H.js";import"./icon-check-google-CFMikCOZ.js";import"./icon-check-mixed-CUz09ekH.js";var d=u`* {
  -webkit-tap-highlight-color: transparent;
}

.visually-hidden {
  box-sizing: border-box;
  display: flex;
  height: var(--ui-components-checkbox-touch-target-size);
  min-width: var(--ui-components-checkbox-touch-target-size);
  min-height: var(--ui-components-checkbox-touch-target-size);
  padding: 0px var(--ui-components-checkbox-margin);
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  user-select: none;
  cursor: pointer;
  outline: none;
}

.visually-hidden.state-loading {
    cursor: progress;
  }

.visually-hidden.disabled {
    cursor: not-allowed;
  }

.checkbox-container {
  display: flex;
  padding: 0px;
  align-items: center;
  justify-content: center;
}

.checkbox-loading-spinner {
  width: var(--global-size-spacing-icon-icon-size-small);
  height: var(--global-size-spacing-icon-icon-size-small);
  align-self: center;
  margin: auto;
  animation: checkbox-loading-spin 1000ms linear infinite;
}

.checkbox-loading-spinner circle {
    fill: none;
    stroke: currentColor;
    stroke-width: var(
      --ui-components-progressbars-progress-bar--circular-bar-weight-small
    );
    stroke-linecap: round;
    stroke-dasharray: 24 14;
  }

.state-loading.status-unchecked .checkbox-loading-spinner {
    color: var(--element-neutral-color);
  }

.state-loading.status-checked .checkbox-loading-spinner {
    color: var(--element-active-inverted-color);
  }

.state-loading.status-mixed .checkbox-loading-spinner {
    color: var(--instrument-enhanced-secondary-color);
  }

.checkbox-container.status-unchecked:not(.disabled):hover .checkbox-box {
  background: var(--indent-hover-background-color);
  border-color: var(--indent-hover-border-color);
}

.checkbox-container.status-unchecked:not(.disabled):active .checkbox-box {
  background: var(--indent-pressed-background-color);
  border-color: var(--indent-pressed-border-color);
}

.checkbox-container.status-unchecked:not(.disabled):focus-visible
  .checkbox-box {
  background: var(--indent-focused-background-color);
  border-color: var(--indent-focused-border-color);
}

.checkbox-container.status-checked:not(.disabled):hover .checkbox-box,
.checkbox-container.status-mixed:not(.disabled):hover .checkbox-box {
  background: var(--selected-hover-background-color);
  border-color: var(--selected-hover-border-color);
}

.checkbox-container.status-checked:not(.disabled):active .checkbox-box,
.checkbox-container.status-mixed:not(.disabled):active .checkbox-box {
  background: var(--selected-pressed-background-color);
  border-color: var(--selected-pressed-border-color);
}

.checkbox-container.status-checked:not(.disabled):focus-visible .checkbox-box,
.checkbox-container.status-mixed:not(.disabled):focus-visible .checkbox-box {
  background: var(--selected-focused-background-color);
  border-color: var(--selected-focused-border-color);
}

.checkbox-icon {
  width: var(--global-size-spacing-icon-icon-size-regular);
  height: var(--global-size-spacing-icon-icon-size-regular);
  flex-shrink: 0;
}

.status-checked .checkbox-icon {
    color: var(--on-selected-active-color);
  }

.status-unchecked:not(.no-hover-effects) {
  cursor: pointer;
}

.status-unchecked:not(.no-hover-effects):focus {
  outline: none;
}

.status-unchecked:not(.no-hover-effects) .checkbox-box {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}

.status-unchecked.activated:not(.no-hover-effects) .checkbox-box {
  border-color: var(--indent-activated-border-color);
  background-color: var(--indent-activated-background-color);
  --base-border-color: var(--indent-activated-border-color);
  --base-background-color: var(--indent-activated-background-color);
}

@media (hover:hover) {

.status-unchecked:not(.no-hover-effects):hover .checkbox-box {
    border-color: color-mix(in srgb, var(--indent-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--indent-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.status-unchecked:not(.no-hover-effects):active .checkbox-box {
  border-color: var(--indent-pressed-border-color);
  background-color: var(--indent-pressed-background-color);
}

.status-unchecked:not(.no-hover-effects):focus-visible .checkbox-box {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.status-unchecked:not(.no-hover-effects):disabled .checkbox-box {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}

.status-unchecked.disabled:not(.no-hover-effects) .checkbox-box {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}

.status-unchecked:not(.no-hover-effects):disabled {
  cursor: not-allowed;
}

.status-unchecked.disabled:not(.no-hover-effects) {
  cursor: not-allowed;
}

.status-unchecked:not(.no-hover-effects):not(.disabled) .checkbox-box,.status-unchecked:not(.no-hover-effects):not(.disabled):hover .checkbox-box {
    border-color: var(--element-symbol-color);
  }

.status-unchecked.no-hover-effects .checkbox-box {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}

.status-checked.no-hover-effects .checkbox-box {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}

.status-mixed.no-hover-effects .checkbox-box {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

.status-checked:not(.no-hover-effects) {
  cursor: pointer;
}

.status-checked:not(.no-hover-effects):focus {
  outline: none;
}

.status-checked:not(.no-hover-effects) .checkbox-box {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}

.status-checked.activated:not(.no-hover-effects) .checkbox-box {
  border-color: var(--selected-activated-border-color);
  background-color: var(--selected-activated-background-color);
  --base-border-color: var(--selected-activated-border-color);
  --base-background-color: var(--selected-activated-background-color);
}

@media (hover:hover) {

.status-checked:not(.no-hover-effects):hover .checkbox-box {
    border-color: color-mix(in srgb, var(--selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.status-checked:not(.no-hover-effects):active .checkbox-box {
  border-color: var(--selected-pressed-border-color);
  background-color: var(--selected-pressed-background-color);
}

.status-checked:not(.no-hover-effects):focus-visible .checkbox-box {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.status-checked:not(.no-hover-effects):disabled .checkbox-box {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.status-checked.disabled:not(.no-hover-effects) .checkbox-box {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}

.status-checked:not(.no-hover-effects):disabled {
  cursor: not-allowed;
}

.status-checked.disabled:not(.no-hover-effects) {
  cursor: not-allowed;
}

.status-mixed:not(.no-hover-effects) {
  cursor: pointer;
}

.status-mixed:not(.no-hover-effects):focus {
  outline: none;
}

.status-mixed:not(.no-hover-effects) .checkbox-box {
  border-color: var(--amplified-enabled-border-color);
  background-color: var(--amplified-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--amplified-enabled-border-color);
  --base-background-color: var(--amplified-enabled-background-color);
}

.status-mixed.activated:not(.no-hover-effects) .checkbox-box {
  border-color: var(--amplified-activated-border-color);
  background-color: var(--amplified-activated-background-color);
  --base-border-color: var(--amplified-activated-border-color);
  --base-background-color: var(--amplified-activated-background-color);
}

@media (hover:hover) {

.status-mixed:not(.no-hover-effects):hover .checkbox-box {
    border-color: color-mix(in srgb, var(--amplified-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--amplified-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.status-mixed:not(.no-hover-effects):active .checkbox-box {
  border-color: var(--amplified-pressed-border-color);
  background-color: var(--amplified-pressed-background-color);
}

.status-mixed:not(.no-hover-effects):focus-visible .checkbox-box {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.status-mixed:not(.no-hover-effects):disabled .checkbox-box {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.status-mixed.disabled:not(.no-hover-effects) .checkbox-box {
  border-color: var(--amplified-disabled-border-color);
  background-color: var(--amplified-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-amplified-disabled-color) !important;
}

.status-mixed:not(.no-hover-effects):disabled {
  cursor: not-allowed;
}

.status-mixed.disabled:not(.no-hover-effects) {
  cursor: not-allowed;
}

.checkbox-box {
  box-sizing: border-box;
  position: relative;
  display: flex;
  width: var(--ui-components-checkbox-visual-target-size);
  height: var(--ui-components-checkbox-visual-target-size);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: var(--ui-components-checkbox-border-radius);
  border: 1px solid transparent;
  background: transparent;
}

.status-mixed:not(.disabled) .checkbox-box,.status-mixed:not(.disabled):hover .checkbox-box,.status-mixed:not(.disabled):active .checkbox-box {
    border-color: var(--instrument-enhanced-secondary-color);
  }

:is(.status-unchecked.no-hover-effects .checkbox-box) {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}

.status-unchecked.no-hover-effects .checkbox-box {
    border-color: var(--element-symbol-color);
  }

.status-unchecked.state-enabled:not(.disabled):not(
    .no-hover-effects
  ):focus-visible
  .checkbox-box {
  border-color: transparent;
}

@keyframes checkbox-loading-spin {
  to {
    transform: rotate(360deg);
  }
}
`,f=a({CheckboxState:()=>m,CheckboxStatus:()=>p,ObcCheckbox:()=>h}),p=function(e){return e.unchecked=`unchecked`,e.checked=`checked`,e.mixed=`mixed`,e}({}),m=function(e){return e.enabled=`enabled`,e.loading=`loading`,e}({}),h=class extends r{constructor(...e){super(...e),this.status=`unchecked`,this.state=`enabled`,this.disabled=!1,this.hasHoverEffects=!0,this.focusable=!0}get _isInteractionLocked(){return this.disabled||this.state===`loading`}updated(e){e.has(`disabled`)&&this.dispatchEvent(new CustomEvent(`disabled`,{detail:{status:this.status,disabled:this.disabled}}))}toggleStatus(){this._isInteractionLocked||(this.status=this.status===`checked`?`unchecked`:`checked`,this.dispatchEvent(new CustomEvent(`change`,{detail:{status:this.status,disabled:this.disabled}})))}handleKeydown(e){(e.key===` `||e.key===`Space`||e.key===`Enter`)&&(e.preventDefault(),this.toggleStatus())}get _computedAriaChecked(){switch(this.status){case`checked`:return`true`;case`mixed`:return`mixed`;default:return`false`}}focus(e){this.checkboxControl?.focus(e)}syncFocusVisibleAttribute(){let e=this.checkboxControl?.matches(`:focus-visible`);this.toggleAttribute(`data-focus-visible`,!!e)}handleControlFocus(){queueMicrotask(()=>this.syncFocusVisibleAttribute())}handleControlBlur(){this.removeAttribute(`data-focus-visible`)}render(){let r=this.getAttribute(`aria-label`)??void 0,i=this.getAttribute(`aria-labelledby`)??void 0,a=this.getAttribute(`aria-describedby`)??void 0,o=i?void 0:r??`Checkbox item`;return e`
      <div
        class=${n({"visually-hidden":!0,[`status-${this.status}`]:!0,[`state-${this.state}`]:!0,disabled:this.disabled,"no-hover-effects":!this.hasHoverEffects})}
        role="checkbox"
        aria-checked=${this._computedAriaChecked}
        aria-label=${t(o)}
        aria-labelledby=${t(i)}
        aria-describedby=${t(a)}
        aria-disabled=${this._isInteractionLocked?`true`:`false`}
        aria-busy=${this.state===`loading`?`true`:`false`}
        tabindex=${this._isInteractionLocked||!this.focusable?`-1`:`0`}
        @click=${this.toggleStatus}
        @keydown=${this.handleKeydown}
        @focus=${this.handleControlFocus}
        @blur=${this.handleControlBlur}
      >
        <div class="checkbox-container">
          <div class="checkbox-box">
            ${this.state===`loading`?e`
                    <svg
                      class="checkbox-loading-spinner type-indeterminate size-small style-regular"
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                    >
                      <circle cx="8" cy="8" r="6"></circle>
                    </svg>
                  `:this.status===`checked`?e`<obi-check-google
                      class="checkbox-icon"
                    ></obi-check-google>`:this.status===`mixed`?e`<obi-check-mixed
                        class="checkbox-icon"
                      ></obi-check-mixed>`:e`<span class="checkbox-icon"></span>`}
          </div>
        </div>
      </div>
    `}static{this.styles=[s(d)]}};l([i({type:String})],h.prototype,`status`,void 0),l([i({type:String})],h.prototype,`state`,void 0),l([i({type:Boolean})],h.prototype,`disabled`,void 0),l([i({type:Boolean,attribute:!1})],h.prototype,`hasHoverEffects`,void 0),l([i({type:Boolean,attribute:!1})],h.prototype,`focusable`,void 0),l([c(`.visually-hidden`)],h.prototype,`checkboxControl`,void 0),h=l([o(`obc-checkbox`)],h);export{p as n,f as r,m as t};