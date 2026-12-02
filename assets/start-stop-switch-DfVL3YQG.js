import{$r as e,Jr as t,Sr as n,Tr as r,Xr as i,Yr as a,ii as o,mr as s,ni as c,qr as l,ri as u,ti as d}from"./index-BEPnIv44.js";var f=d`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
  user-select: none;
}

:host {
  display: block;
}

.outer-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: var(--ui-components-start-stop-switch-touch-target-size);
  justify-content: center;
}

.wrapper {
  position: relative;
  width: 100%;

  /* Focus styling on the wrapper */
}

.wrapper:focus-visible {
    outline-width: var(--global-size-spacing-border-weight-focusframe, 2px);
    outline-color: var(--border-focus-color);
    outline-style: solid;
    outline-offset: 1px;
    border-radius: var(--ui-components-start-stop-switch-border-radius);
  }

.wrapper:focus-visible .button-track-checked {
      border: none;
    }

/* Size variants - button track heights */
.wrapper.size-regular .button-track {
  height: var(--ui-components-start-stop-switch-visual-target-size);
}

.wrapper.size-large .button-track {
  height: var(--ui-components-start-stop-switch-touch-target-size);
}

.button-track {
  position: relative;
  width: 100%;
  flex-shrink: 0;
  border-radius: var(--ui-components-start-stop-switch-border-radius);
}

.button-track {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}

.button-track .button-track-checked {
    position-anchor: --thumb;
    box-sizing: border-box;
    position: absolute;
    left: -1px; /* Compensate for border to align flush with track edge */
    right: anchor(center);
    top: 0;
    bottom: 0;
    border-radius: var(--ui-components-start-stop-switch-border-radius);
  }

:is(.button-track .button-track-checked) {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}

/* Variant: running - green overlay */
.wrapper.variant-running .button-track .button-track-checked {
  background: var(--running-enabled-background-color);
  border-color: var(--running-enabled-border-color);
}

.wrapper.variant-running .state.checked {
  color: var(--on-running-active-color);
}

/* Variant: loading - light blue overlay */
.wrapper.variant-loading .button-track .button-track-checked {
  background: var(--amplified-enabled-background-color);
  border-color: var(--amplified-enabled-border-color);
}

.wrapper.variant-loading .state.checked {
  color: var(--on-amplified-neutral-color);
}

.state {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  position-anchor: --thumb;
  width: calc(100% - anchor-size(width));
  top: 0;
  bottom: 0;
}

.state-label {
  padding: 0px var(--ui-components-start-stop-switch-label-spacing);
  white-space: nowrap;
}

/* State icon slots - only target direct slotted children of .state, not those inside .state-label */
.state > ::slotted(*) {
  width: var(--ui-components-start-stop-switch-icon-size);
  height: var(--ui-components-start-stop-switch-icon-size);
}

.checked.state {
  left: 0;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-active-font-weight);
  font-size: var(--global-typography-ui-body-active-font-size);
  line-height: var(--global-typography-ui-body-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-selected-active-color);
}

.unchecked:not(.tmp-checked) .state.checked,
.tmp-unchecked .state.checked {
  display: none;
}

.checked:not(.tmp-unchecked) .state.unchecked,
.tmp-checked .state.unchecked {
  display: none;
}

.unchecked.state {
  right: 0;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-indent-active-color);
}

.button {
  cursor: pointer;
}

.button:focus {
  outline: none;
}

.button .button-visible {
  border-color: var(--thumb-enabled-border-color);
  background-color: var(--thumb-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--thumb-enabled-border-color);
  --base-background-color: var(--thumb-enabled-background-color);
}

.button.activated .button-visible {
  border-color: var(--thumb-activated-border-color);
  background-color: var(--thumb-activated-background-color);
  --base-border-color: var(--thumb-activated-border-color);
  --base-background-color: var(--thumb-activated-background-color);
}

@media (hover:hover) {

.button:hover .button-visible {
    border-color: color-mix(in srgb, var(--thumb-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--thumb-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.button:active .button-visible {
  border-color: var(--thumb-pressed-border-color);
  background-color: var(--thumb-pressed-background-color);
}

.button:focus-visible .button-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.button:disabled .button-visible {
  border-color: var(--thumb-disabled-border-color);
  background-color: var(--thumb-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-thumb-disabled-color) !important;
}

.button.disabled .button-visible {
  border-color: var(--thumb-disabled-border-color);
  background-color: var(--thumb-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-thumb-disabled-color) !important;
}

.button:disabled {
  cursor: not-allowed;
}

.button.disabled {
  cursor: not-allowed;
}

.button {
  z-index: 1;
  height: var(--ui-components-start-stop-switch-touch-target-size);
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  width: fit-content;
  justify-content: center;
  align-items: center;

  padding: 0;
  background: transparent;
  border: none;
  min-width: var(--ui-components-start-stop-switch-touch-target-size);
  cursor: grab;

  transition:
    left 0.1s ease-in-out,
    right 0.1s ease-in-out,
    width 0.2s ease-in-out;

  /* Remove focus styling from button - focus is shown on wrapper instead */
}

.button:focus-visible {
    outline: none;
    box-shadow: none;
  }

/* Prevent any visual changes on active/pressed state */

.button:active {
    cursor: grabbing;
  }

/* Button position: -1px compensates for border to align flush with track edge */
.unchecked .button {
  left: -1px;
}

.checked .button {
  right: -1px;
}

.button-visible {
  anchor-name: --thumb;
  display: flex;
  align-items: center;
  padding: 0px var(--ui-components-start-stop-switch-padding-horizontal);
  border-radius: var(--ui-components-state-toggle-border-radius);
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-thumb-active-color);
}

/* Size variants for button-visible height */
.wrapper.size-regular .button-visible {
  height: var(--ui-components-start-stop-switch-visual-target-size);
}

.wrapper.size-large .button-visible {
  height: var(--ui-components-start-stop-switch-touch-target-size);
}

.unchecked .button-visible {
  flex-direction: row-reverse;
}

.checked .button-visible {
  flex-direction: row;
}

.button-icon {
  width: var(--ui-components-start-stop-switch-icon-size);
  height: var(--ui-components-start-stop-switch-icon-size);
}

.checked .button-icon {
  transform: rotate(180deg);
}

.button-label {
  padding: 0px var(--ui-components-start-stop-switch-label-spacing);
}

/* Disabled state - base (off) */
:is(.wrapper.disabled .button-track) {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}
.wrapper.disabled .button-track {
  background: var(--indent-disabled-background-color);
  border-color: var(--indent-disabled-border-color);
}

/* Hide the button visually when disabled, but keep it in DOM for accessibility */
.wrapper.disabled .button {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.wrapper.disabled .state {
  position: relative;
  width: 100%;
  height: 100%;
  align-items: center;
  left: auto;
  right: auto;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-indent-disabled-color);
}

.wrapper.disabled .state.unchecked {
  display: flex;
  justify-content: center;
}

.wrapper.disabled .state.checked {
  display: none;
}

.wrapper.disabled.checked .state.checked {
  display: flex;
  justify-content: center;
}

.wrapper.disabled.checked .state.unchecked {
  display: none;
}

/* Disabled + checked + normal variant: gray filled background */
.wrapper.disabled.checked.variant-normal .button-track {
  background: var(--selected-disabled-background-color);
  border-color: var(--selected-disabled-border-color);
}

.wrapper.disabled.checked.variant-normal .state.checked {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-active-font-weight);
  font-size: var(--global-typography-ui-body-active-font-size);
  line-height: var(--global-typography-ui-body-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-selected-disabled-color);
}

/* Disabled + checked + running variant: green filled background */
.wrapper.disabled.checked.variant-running .button-track {
  background: var(--running-disabled-background-color);
  border-color: var(--running-disabled-border-color);
}

.wrapper.disabled.checked.variant-running .state.checked {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-active-font-weight);
  font-size: var(--global-typography-ui-body-active-font-size);
  line-height: var(--global-typography-ui-body-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-running-disabled-color);
}

/* Disabled + checked + loading variant: gray filled background with neutral text */
.wrapper.disabled.checked.variant-loading .button-track {
  background: var(--selected-disabled-background-color);
  border-color: var(--selected-disabled-border-color);
}

.wrapper.disabled.checked.variant-loading .state.checked {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-active-font-weight);
  font-size: var(--global-typography-ui-body-active-font-size);
  line-height: var(--global-typography-ui-body-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-indent-neutral-color);
}

/* Alert frame */
.alert-frame {
  position: absolute;
  inset: -1px;
  z-index: 10;
  border: var(--global-size-and-spacing-border-weight-alertframe, 4px) solid
    var(--alert-alarm-color);
  border-radius: var(--app-components-alert-frame-border-radius-top-left, 6px)
    var(--app-components-alert-frame-border-radius-top-right, 6px)
    var(--app-components-alert-frame-border-radius-bottom-right, 6px)
    var(--app-components-alert-frame-border-radius-bottom-left, 6px);
  pointer-events: none;
}

/* Description */
.description {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  width: 100%;
  color: var(--element-neutral-color);
  padding-top: var(--ui-components-start-stop-switch-description-spacing);
  text-align: center;
}

.wrapper.disabled ~ .description {
  color: var(--element-disabled-color);
}
`,p=function(e){return e.normal=`normal`,e.running=`running`,e.loading=`loading`,e}({}),m=function(e){return e.regular=`regular`,e.large=`large`,e}({}),h=.9,g=class extends i{constructor(...e){super(...e),this.checked=!1,this.variant=`normal`,this.size=`regular`,this.disabled=!1,this.hasAlert=!1,this.hasDescription=!1,this.description=`Action description`,this.dragging=!1,this.tmpChecked=!1,this.dragStartX=0,this.dragCurrentX=0,this.dragOffset=0,this.trackWidth=0,this.buttonWidth=0,this.onDragStart=e=>{this.dragging=!0,this.dragStartX=e instanceof MouseEvent?e.clientX:e.touches[0].clientX,this.dragCurrentX=this.dragStartX,this.trackWidth=this.trackRef?.offsetWidth||0,this.buttonWidth=this.buttonRef?.offsetWidth||0,window.addEventListener(`mousemove`,this.onDragMove),window.addEventListener(`touchmove`,this.onDragMove,{passive:!1}),window.addEventListener(`mouseup`,this.onDragEnd),window.addEventListener(`touchend`,this.onDragEnd)},this.onDragMove=e=>{if(!this.dragging)return;let t;e instanceof MouseEvent?t=e.clientX:(t=e.touches[0].clientX,e.preventDefault()),this.dragCurrentX=t,this.dragOffset=(this.dragCurrentX-this.dragStartX)/(this.currentCSSZoom??1);let n=Math.abs(this.dragOffset/(this.trackWidth-this.buttonWidth));this.tmpChecked=this.checked?n<.5:n>.5,this.requestUpdate()},this.onDragEnd=()=>{if(!this.dragging)return;this.dragging=!1;let e=this.trackWidth-this.buttonWidth,t=((this.checked?e:0)+this.dragOffset)/e;!this.checked&&t>h?(this.checked=!0,this.dispatchChangeEvent()):this.checked&&t<.09999999999999998&&(this.checked=!1,this.dispatchChangeEvent()),this.tmpChecked=this.checked,this.dragOffset=0,window.removeEventListener(`mousemove`,this.onDragMove),window.removeEventListener(`touchmove`,this.onDragMove),window.removeEventListener(`mouseup`,this.onDragEnd),window.removeEventListener(`touchend`,this.onDragEnd),this.requestUpdate()},this.handleKeydown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.disabled||(this.checked=!this.checked,this.tmpChecked=this.checked,this.dispatchChangeEvent()))}}dispatchChangeEvent(){this.dispatchEvent(new CustomEvent(`change`,{detail:{checked:this.checked},bubbles:!0,composed:!0}))}getButtonStyle(){if(!this.dragging)return``;if(this.checked){let e=-1-this.dragOffset,t=this.trackWidth-this.buttonWidth+1;return e=s(e,-1,Math.max(-1,t)),`right: ${e}px; left: auto; transition: none;`}{let e=-1+this.dragOffset,t=this.trackWidth-this.buttonWidth+1;return e=s(e,-1,Math.max(-1,t)),`left: ${e}px; right: auto; transition: none;`}}firstUpdated(){this.resizeObserver=new ResizeObserver(()=>{this.trackWidth=this.trackRef?.offsetWidth||0,this.buttonWidth=this.buttonRef?.offsetWidth||0}),this.trackRef&&this.resizeObserver.observe(this.trackRef),this.buttonRef&&this.resizeObserver.observe(this.buttonRef)}updated(e){if(super.updated(e),e.has(`checked`)&&!this.dragging){let e=this.renderRoot.querySelector(`.button-track-checked`),t=this.buttonRef;if(e&&t){let n=()=>{e.style.display=`none`,e.offsetHeight,e.style.display=``};requestAnimationFrame(()=>{let e=t.getAnimations();e.length>0?Promise.allSettled(e.map(e=>e.finished)).then(n):n()})}}}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect(),window.removeEventListener(`mousemove`,this.onDragMove),window.removeEventListener(`touchmove`,this.onDragMove),window.removeEventListener(`mouseup`,this.onDragEnd),window.removeEventListener(`touchend`,this.onDragEnd)}render(){let t=this.checked,i=this.getAttribute(`aria-label`)??void 0;return e`
              <div class="outer-container">
                <div
                  class=${r({wrapper:!0,checked:t,unchecked:!t,dragging:this.dragging,"tmp-checked":this.tmpChecked&&this.dragging,"tmp-unchecked":!this.tmpChecked&&this.dragging,disabled:this.disabled,"has-alert":this.hasAlert,"size-regular":this.size===`regular`,"size-large":this.size===`large`,"variant-normal":this.variant===`normal`,"variant-running":this.variant===`running`,"variant-loading":this.variant===`loading`})}
                  tabindex=${this.disabled?-1:0}
                  role="switch"
                  aria-checked=${t?`true`:`false`}
                  aria-disabled=${this.disabled?`true`:`false`}
                  aria-label=${n(i)}
                  @keydown=${this.handleKeydown}
                >
                  <div class="button-track">
                    <button
                      class="button"
                      style=${this.getButtonStyle()}
                      @mousedown=${this.disabled?void 0:this.onDragStart}
                      @touchstart=${this.disabled?void 0:this.onDragStart}
                      ?disabled=${this.disabled}
                      tabindex="-1"
                    >
                      ${this.disabled?``:e`
                              <div class="button-visible">
                                <obi-arrow-right-google
                                  class="button-icon"
                                  aria-hidden="true"
                                ></obi-arrow-right-google>
                                <div class="button-label">
                                  <slot
                                    name=${t?`to-unchecked-action-label`:`to-checked-action-label`}
                                  ></slot>
                                </div>
                              </div>
                            `}
                    </button>
                    ${this.disabled?``:e`<div class="button-track-checked"></div>`}
                    <div class="checked state">
                      <slot name="checked-state-icon"></slot>
                      <div class="state-label">
                        <slot name="checked-state-label"></slot>
                      </div>
                    </div>
                    <div class="unchecked state">
                      <slot name="unchecked-state-icon"></slot>
                      <div class="state-label">
                        <slot name="unchecked-state-label"></slot>
                      </div>
                    </div>
                  </div>
                  ${this.hasAlert?e`<div class="alert-frame"></div>`:``}
                </div>
                ${this.hasDescription?e`<div class="description">${this.description}</div>`:``}
              </div>
            </div>
          </div>
        </div>
      </div>
    `}static{this.styles=c(f)}};u([a({type:Boolean,reflect:!0})],g.prototype,`checked`,void 0),u([a({type:String,reflect:!0})],g.prototype,`variant`,void 0),u([a({type:String,reflect:!0})],g.prototype,`size`,void 0),u([a({type:Boolean,reflect:!0})],g.prototype,`disabled`,void 0),u([a({type:Boolean})],g.prototype,`hasAlert`,void 0),u([a({type:Boolean})],g.prototype,`hasDescription`,void 0),u([a({type:String})],g.prototype,`description`,void 0),u([t()],g.prototype,`dragging`,void 0),u([t()],g.prototype,`tmpChecked`,void 0),u([l(`.button`)],g.prototype,`buttonRef`,void 0),u([l(`.button-track`)],g.prototype,`trackRef`,void 0),g=u([o(`obc-start-stop-switch`)],g);export{g as ObcStartStopSwitch,m as StartStopSwitchSize,p as StartStopSwitchVariant};