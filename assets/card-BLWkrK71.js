import{Jr as e,Tr as t,Xr as n,Yr as r,Zr as i,cr as a,ii as o,ni as s,or as c,qr as l,ri as u,ti as d}from"./index-thUkKZhw.js";var f=d`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
}

* {
  box-sizing: border-box;
  user-select: none;
}

.wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border: 1px solid var(--border-outline-color);
  background: var(--container-background-color);
  height: 100%;
  width: 100%;
  border-radius: var(--ui-components-card-border-radius-regular);
  overflow: hidden;
  anchor-name: --card;
}

.wrapper.has-dialog {
  appearance: none;
  padding: 0;
  margin: 0;
  /* prettier-ignore */
}

.wrapper.has-dialog {
  cursor: pointer;
}

.wrapper.has-dialog:focus {
  outline: none;
}

.wrapper.has-dialog ::after {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper.has-dialog.activated ::after {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper.has-dialog:hover ::after {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper.has-dialog:active ::after {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper.has-dialog:focus-visible ::after {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper.has-dialog:disabled ::after {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.has-dialog.disabled ::after {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.has-dialog:disabled {
  cursor: not-allowed;
}

.wrapper.has-dialog.disabled {
  cursor: not-allowed;
}

.wrapper.has-dialog {
  box-shadow: var(--shadow-flat);
  isolation: isolate;
}

.wrapper.has-dialog > .header,
.wrapper.has-dialog > .content {
  position: relative;
  z-index: 1;
}

.wrapper.has-dialog::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.wrapper.has-dialog:hover::after {
    border-color: var(--flat-hover-border-color);
    background-color: var(--flat-hover-background-color);
  }

.wrapper.has-dialog:active::after {
    border-color: var(--flat-pressed-border-color);
    background-color: var(--flat-pressed-background-color);
  }

.wrapper.has-dialog:focus-visible::after {
    outline-color: var(--border-focus-color);
    outline-width: var(--global-size-spacing-border-weight-focusframe);
    outline-style: solid;
    border-color: var(--container-global-color);
  }

.header {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.header .actions {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    align-items: center;
  }

.header .title {
    align-self: unset;
  }

.icon {
  width: 24px;
  height: 24px;
  color: var(--element-neutral-color);
}

.title {
  flex-shrink: 0;
  height: var(--ui-components-card-heading-container-height);
  padding: 0 4px;
  gap: 8px;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  display: flex;
  align-items: center;
  justify-content: center;
}

.content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

.dialog-wrapper {
  position: fixed; /* absolute lets the open dialog grow its own containing block past the viewport in Chromium */
  position-anchor: --card;
  left: anchor(left);
  top: anchor(top);
  max-width: 100vw;
  max-height: 100vh;
  position-area: right;
  z-index: 2;
  border-radius: 8px;
  background: var(--container-global-color, #fcfcfc);
  /* Shadow/Floating */
  box-shadow: var(--shadow-floating);
  border-radius: 0;
  overflow: hidden;
  flex-shrink: 0;
  border-radius: 12px;
  padding: 0;
  margin: 0;
  border: 1px solid var(--border-outline-color);
  background: var(--container-background-color);
  box-shadow: var(--shadow-overlay-x) var(--shadow-overlay-y)
    var(--shadow-overlay-blur) var(--shadow-overlay-spread)
    var(--shadow-overlay-color);
}

.dialog-wrapper .header {
    border-bottom: 1px solid var(--border-outline-color);
  }

.dialog-wrapper::backdrop {
  background-color: transparent;
}

.close-action {
  position: relative;
  display: grid;
  place-items: center;
  min-width: var(--ui-components-button-touch-target-size);
  min-height: var(--ui-components-button-touch-target-size);
}

.close-action > obc-icon-button {
  grid-area: 1 / 1;
  z-index: 1;
}

.dialog-timer {
  grid-area: 1 / 1;
  z-index: 2;
  width: 40px;
  height: 40px;
  pointer-events: none;
}
`,p=class extends n{constructor(...e){super(...e),this.showTitle=!0,this.hasDialog=!1,this.dialogTimeOutSeconds=20,this.dialogVisibleTimerSeconds=10,this.countdownSeconds=0,this.showCountdown=!1}render(){let e=this.hasDialog?c`button`:c`section`;return a`
      <${e} class=${t({wrapper:!0,"has-dialog":this.hasDialog})} @click=${this.openDialog}>
        ${this.showTitle?a`<div class="header">
                <div></div>
                <div class="title">
                  <slot name="title"></slot>
                </div>
                ${this.hasDialog?a`
                        <obi-chevron-right-google
                          class="icon"
                        ></obi-chevron-right-google>
                      `:a`<div></div>`}
              </div>`:i}
        <div class="content">
          <slot></slot>
        </div>
      </${e}>
      ${this.hasDialog?a`
              <dialog class="dialog-wrapper" closedby="any" popover>
                <div class="header">
                  <div></div>
                  <div class="title">
                    <slot name="dialog-title"></slot>
                  </div>
                  <div class="actions">
                    <div class="close-action">
                      ${this.showCountdown?this.dialogTimerIndicator:i}
                      <obc-icon-button
                        @click=${this.closeDialog}
                        variant="flat"
                        aria-label="Close"
                      >
                        <obi-close-google></obi-close-google>
                      </obc-icon-button>
                    </div>
                  </div>
                </div>

                <div class="content">
                  <slot name="dialog-content"></slot>
                </div>
              </dialog>
            `:``}
    `}get dialogTimerIndicator(){let e=this.getProgressDashPercentage();return a`
      <svg
        class="dialog-timer"
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="var(--container-backdrop-color)"
          stroke-width="4"
          fill="none"
        />
        <circle
          cx="20"
          cy="20"
          r="18"
          stroke="var(--instrument-enhanced-secondary-color)"
          stroke-width="4"
          stroke-linecap="round"
          stroke-dasharray="${e} 100"
          pathLength="100"
          transform="rotate(-90 20 20)"
          fill="none"
        />
      </svg>
    `}closeDialog(e){e.stopPropagation(),this.clearAllTimers(),this.removeUserActivityListeners(),this.dialog.close()}openDialog(){this.dialog&&(this.dialog.showModal(),this.dialogTimeOutSeconds>0&&(this.startDialogTimer(),this.addUserActivityListeners()))}get dialogTimeOutMs(){return this.dialogTimeOutSeconds*1e3}get effectiveVisibleTimerSeconds(){return this.dialogVisibleTimerSeconds<=0||this.dialogTimeOutSeconds<=0?0:Math.min(this.dialogVisibleTimerSeconds,this.dialogTimeOutSeconds)}get effectiveVisibleTimerMs(){return this.effectiveVisibleTimerSeconds*1e3}startDialogTimer(){if(this.dialogTimeOutSeconds<=0)return;this.clearAllTimers();let e=Math.max(0,this.dialogTimeOutMs-this.effectiveVisibleTimerMs);this.effectiveVisibleTimerSeconds>0&&(this.countdownStartTimer=window.setTimeout(()=>{this.startCountdown()},e)),this.dialogTimer=window.setTimeout(()=>{this.dialog.close(),this.clearAllTimers(),this.removeUserActivityListeners()},this.dialogTimeOutMs)}startCountdown(){this.showCountdown=!0;let e=performance.now(),t=this.effectiveVisibleTimerMs,n=r=>{let i=r-e,a=Math.max(0,t-i);this.countdownSeconds=a/1e3,a<=0?this.clearAllTimers():this.countdownTimer=requestAnimationFrame(n)};this.countdownTimer=requestAnimationFrame(n)}clearAllTimers(){this.dialogTimer&&=(clearTimeout(this.dialogTimer),void 0),this.countdownTimer&&=(cancelAnimationFrame(this.countdownTimer),void 0),this.countdownStartTimer&&=(clearTimeout(this.countdownStartTimer),void 0),this.showCountdown=!1,this.countdownSeconds=0}getProgressPercentage(){if(this.effectiveVisibleTimerSeconds<=0)return 0;let e=this.countdownSeconds/this.effectiveVisibleTimerSeconds*100;return Math.max(0,e)}getProgressDashPercentage(){let e=Math.min(this.getProgressPercentage(),100);return e===100?100:e*.95}addUserActivityListeners(){this.userActivityHandler=()=>{this.resetDialogTimer()},window.addEventListener(`pointerdown`,this.userActivityHandler),window.addEventListener(`keydown`,this.userActivityHandler)}removeUserActivityListeners(){this.userActivityHandler&&=(window.removeEventListener(`pointerdown`,this.userActivityHandler),window.removeEventListener(`keydown`,this.userActivityHandler),void 0)}resetDialogTimer(){this.dialogTimeOutSeconds<=0||(this.clearAllTimers(),this.startDialogTimer())}disconnectedCallback(){super.disconnectedCallback(),this.clearAllTimers(),this.removeUserActivityListeners()}static{this.styles=s(f)}};u([r({type:Boolean,attribute:!1})],p.prototype,`showTitle`,void 0),u([r({type:Boolean})],p.prototype,`hasDialog`,void 0),u([r({type:Number})],p.prototype,`dialogTimeOutSeconds`,void 0),u([r({type:Number})],p.prototype,`dialogVisibleTimerSeconds`,void 0),u([l(`dialog`)],p.prototype,`dialog`,void 0),u([e()],p.prototype,`countdownSeconds`,void 0),u([e()],p.prototype,`showCountdown`,void 0),p=u([o(`obc-card`)],p);export{p as ObcCard};