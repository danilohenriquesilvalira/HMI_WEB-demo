import{$r as e,Jr as t,Sr as n,Tr as r,Xr as i,Yr as a,Zr as o,ii as s,ni as c,qr as l,ri as u,ti as d}from"./index-ChT0uVmO.js";var f=d`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  user-select: none;
}

:host {
  display: block;
  width: 100%;
  --slide-button-reset-duration: 0.25s;
}

.slide-button-container {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--ui-components-slide-button-touch-target-size);
  width: 100%;
}

.hug-content {
  width: fit-content;
  justify-content: flex-start;
}

.hug-content .visual-container {
    display: flex;
    width: fit-content;
    align-items: center;
  }

.hug-content .slide-button {
    width: fit-content;
  }

.hug-content .button-touch-target {
    position: relative;
    width: fit-content;
  }

.hug-content .trailing-icon-area {
    position: relative;
    flex: 0 0 var(--global-size-spacing-touch-target-min);
  }

.slide-button-container.disabled {
  cursor: not-allowed;
}

.slide-button-container.disabled .visual-container {
    border-radius: var(--global-border-radius-border-radius-base);
    border-color: var(--indent-disabled-border-color);
    background: var(--indent-disabled-background-color);
  }

.slide-button-container.disabled .button-touch-target {
    pointer-events: none;
  }

.slide-button-container.disabled .button-label {
    color: var(--on-normal-disabled-color);
  }

.slide-button-container.disabled .trailing-icon-area {
    color: var(--on-indent-disabled-color);
  }

.slide-button-container.disabled .leading-icon {
    color: var(--on-normal-disabled-color);
  }

.slide-button-container.disabled .slide-button {
    background-color: var(--normal-disabled-background-color);
    border-color: var(--normal-disabled-border-color);
    color: var(--on-normal-disabled-color);
    cursor: not-allowed;
  }

:is(.slide-button-container.disabled .slide-button):hover,:is(.slide-button-container.disabled .slide-button):active {
      background-color: var(--normal-disabled-background-color);
      border-color: var(--normal-disabled-border-color);
      color: var(--on-normal-disabled-color);
    }

.visual-container {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  height: var(--ui-components-slide-button-visual-size);
  box-sizing: border-box;
  border-radius: var(--global-border-radius-border-radius-base);
  isolation: isolate;
  z-index: 1;
}

.visual-container {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}

.button-touch-target {
  cursor: pointer;
}

.button-touch-target:focus {
  outline: none;
}

.button-touch-target .slide-button {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.button-touch-target.activated .slide-button {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

.button-touch-target:hover .slide-button {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.button-touch-target:active .slide-button {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

.button-touch-target:focus-visible .slide-button {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.button-touch-target:disabled .slide-button {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.button-touch-target.disabled .slide-button {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.button-touch-target:disabled {
  cursor: not-allowed;
}

.button-touch-target.disabled {
  cursor: not-allowed;
}

.button-touch-target {
  position: absolute;
  display: flex;
  align-items: center;
  min-width: fit-content;
  width: calc(100% - var(--global-size-spacing-touch-target-min));
  height: var(--ui-components-slide-button-touch-target-size);
  left: -1px;
  z-index: 3;
}

.slide-button {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px var(--ui-components-button-padding-horizontal);
  border-radius: var(--global-border-radius-border-radius-base);
  min-width: fit-content;
  width: 100%;
  height: var(--ui-components-slide-button-visual-size);
}

.slide-button-container.dragging .slide-button {
  border-color: var(--normal-activated-border-color);
}

.button-content {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 0 var(--ui-components-slide-button-padding-horizontal, 4px);
}

.leading-icon {
  width: var(--global-size-spacing-icon-icon-size-regular);
  height: var(--global-size-spacing-icon-icon-size-regular);
  color: var(--on-normal-neutral-color);
  flex-shrink: 0;
}

.button-label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  display: flex;
  align-items: flex-start;
  padding: 0 var(--ui-components-button-label-spacing);
  color: var(--on-normal-active-color);
  white-space: nowrap;
}

.trailing-icon-area {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--global-size-spacing-touch-target-min);
  align-self: stretch;
  z-index: 2;
  color: var(--on-indent-neutral-color);
}

.trailing-icon {
  width: var(--global-size-spacing-icon-icon-size-regular);
  height: var(--global-size-spacing-icon-icon-size-regular);
  flex-shrink: 0;
}

.animating-back .button-touch-target {
  transition: left var(--slide-button-reset-duration) ease-out;
  transform: translateX(0);
}
`,p=class extends i{constructor(...e){super(...e),this.disabled=!1,this.hasLeadingIcon=!1,this.hugContent=!1,this.autoDisable=!1,this.dragging=!1,this.animatingBack=!1,this.dragStartX=0,this.dragCurrentX=0,this.dragOffset=0,this.trackWidth=0,this.buttonWidth=0,this.slideThreshold=.8,this.onDragStart=e=>{this.disabled||(this.dragging=!0,this.dragStartX=e instanceof MouseEvent?e.clientX:e.touches[0].clientX,this.dragCurrentX=this.dragStartX,this.trackWidth=this.visualContainerRef?.offsetWidth||0,this.buttonWidth=this.buttonRef?.offsetWidth||0,window.addEventListener(`mousemove`,this.onDragMove),window.addEventListener(`touchmove`,this.onDragMove,{passive:!1}),window.addEventListener(`mouseup`,this.onDragEnd),window.addEventListener(`touchend`,this.onDragEnd))},this.onDragMove=e=>{if(!this.dragging)return;let t;e instanceof MouseEvent?t=e.clientX:(t=e.touches[0].clientX,e.preventDefault()),this.dragCurrentX=t,this.dragOffset=(this.dragCurrentX-this.dragStartX)/(this.currentCSSZoom??1),this.requestUpdate()},this.onDragEnd=()=>{if(!this.dragging)return;this.dragging=!1,this.animatingBack=!0;let e=this.trackWidth-this.buttonWidth;Math.max(0,this.dragOffset)/e>=this.slideThreshold&&this.completeSlide(),this.dragOffset=0,this.requestUpdate(),setTimeout(()=>{this.animatingBack=!1,this.requestUpdate()},this.getResetDurationMs()),window.removeEventListener(`mousemove`,this.onDragMove),window.removeEventListener(`touchmove`,this.onDragMove),window.removeEventListener(`mouseup`,this.onDragEnd),window.removeEventListener(`touchend`,this.onDragEnd)},this.handleKeydown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.disabled||(this.completeSlide(),this.playKeyboardFeedback()))},this.keyboardFeedbackTimeouts=[]}getResetDurationMs(){let e=getComputedStyle(this).getPropertyValue(`--slide-button-reset-duration`);return parseFloat(e)*1e3}completeSlide(){this.dispatchEvent(new CustomEvent(`slide`,{detail:{completed:!0}})),this.autoDisable&&setTimeout(()=>{this.disabled=!0,this.requestUpdate()},this.getResetDurationMs())}playKeyboardFeedback(){this.keyboardFeedbackTimeouts.forEach(clearTimeout),this.keyboardFeedbackTimeouts=[],this.trackWidth=this.visualContainerRef?.offsetWidth||0,this.buttonWidth=this.buttonRef?.offsetWidth||0,this.dragOffset=this.trackWidth-this.buttonWidth,this.animatingBack=!0,this.requestUpdate();let e=this.getResetDurationMs();this.keyboardFeedbackTimeouts.push(setTimeout(()=>{this.dragOffset=0,this.requestUpdate(),this.keyboardFeedbackTimeouts.push(setTimeout(()=>{this.animatingBack=!1,this.requestUpdate()},e))},e))}getButtonStyle(){if(!this.dragging&&!this.animatingBack)return``;let e=this.trackWidth-this.buttonWidth+1,t=Math.max(-1,this.dragOffset-1);return t=Math.min(t,e-1),`left: ${t}px;`}firstUpdated(){let e=new ResizeObserver(()=>{this.trackWidth=this.visualContainerRef?.offsetWidth||0,this.buttonWidth=this.buttonRef?.offsetWidth||0});this.visualContainerRef&&e.observe(this.visualContainerRef),this.buttonRef&&e.observe(this.buttonRef)}render(){let t={"slide-button-container":!0,dragging:this.dragging,"animating-back":this.animatingBack,disabled:this.disabled,"hug-content":this.hugContent},i={"visual-container":!0},a={"slide-button":!0,"has-leading-icon":this.hasLeadingIcon},s=this.getAttribute(`aria-label`)??void 0;return e`
      <div class=${r(t)}>
        <div class=${r(i)}>
          <div
            class="button-touch-target"
            style=${this.getButtonStyle()}
            role="button"
            tabindex=${this.disabled?`-1`:`0`}
            aria-disabled=${this.disabled?`true`:`false`}
            aria-label=${n(s)}
            @mousedown=${this.onDragStart}
            @touchstart=${this.onDragStart}
            @keydown=${this.handleKeydown}
          >
            <div class=${r(a)}>
              <div class="button-content">
                ${this.hasLeadingIcon?e`
                        <div class="leading-icon">
                          <slot name="leading-icon"></slot>
                        </div>
                      `:o}
                <div class="button-label">
                  <slot name="label"></slot>
                </div>
              </div>
            </div>
          </div>
          <div class="trailing-icon-area">
            <obi-chevron-double-right-google
              class="trailing-icon"
              aria-hidden="true"
            ></obi-chevron-double-right-google>
          </div>
        </div>
      </div>
    `}static{this.styles=c(f)}};u([a({type:Boolean})],p.prototype,`disabled`,void 0),u([a({type:Boolean})],p.prototype,`hasLeadingIcon`,void 0),u([a({type:Boolean})],p.prototype,`hugContent`,void 0),u([a({type:Boolean})],p.prototype,`autoDisable`,void 0),u([t()],p.prototype,`dragging`,void 0),u([t()],p.prototype,`animatingBack`,void 0),u([l(`.slide-button`)],p.prototype,`buttonRef`,void 0),u([l(`.visual-container`)],p.prototype,`visualContainerRef`,void 0),p=u([s(`obc-slide-button`)],p);export{p as ObcSlideButton};