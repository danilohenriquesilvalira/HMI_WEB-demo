import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-ChT0uVmO.js";import{ModalFocusController as l}from"./modal-focus-controller-CQD6meug.js";var u=c`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
}

.wrapper {
  box-sizing: border-box;
  background: var(--container-background-color);
  border-radius: var(--app-components-modal-border-radius);
  box-shadow: var(--shadow-floating-x) var(--shadow-floating-y)
    var(--shadow-floating-blur) var(--shadow-raised-spread)
    var(--shadow-floating-color);
  border: 1px solid var(--border-outline-color);
  display: flex;
  flex-direction: column;
  width: 100%;
  height: var(--obc-modal-window-height, auto);
  max-height: 90vh;
  outline: none; /* the landing point for focus on open, not a control; the ring stays on the controls */
}

.title-container {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: space-between;
  padding-left: var(--app-components-modal-margin-vertical);
  padding-right: 0;
  align-self: stretch;
  min-height: var(--global-size-spacing-touch-target-min);
  flex-shrink: 0;
}

.title-container.without-close {
    padding-right: var(--app-components-modal-margin-vertical);
  }

.title-content {
  display: flex;
  align-items: center;
  gap: var(--app-components-modal-label-spacing);
}

.leading-icon {
  display: flex;
  width: var(--global-size-spacing-icon-icon-size-regular);
  height: var(--global-size-spacing-icon-icon-size-regular);
  flex-shrink: 0;
  color: var(--element-neutral-color);
}

.label-container {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-size: var(--global-typography-ui-overline-font-size);
  line-height: var(--global-typography-ui-overline-line-height);
  letter-spacing: var(--global-typography-ui-overline-letter-spacing);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  display: flex;
  align-items: center;
}

.title-container .divider {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background-color: var(--border-divider-color);
  margin: 0 var(--app-components-modal-padding-divider);
}

.content-area {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}

.action-container {
  display: flex;
  padding: var(--app-components-modal-padding-vertical-button-container)
    var(--app-components-modal-margin-vertical);
  border-top: 1px solid var(--border-divider-color);
  align-self: stretch;
}

.size-small {
  width: 349px;
}

.size-medium,
.size-large {
  width: 540px;
}

:is(.size-medium,.size-small) .action-container {
    flex-direction: column;
    justify-content: center;
    align-items: flex-end;
  }

:is(.size-medium,.size-small) .optional-action-container {
    display: flex;
    flex-direction: column;
    gap: 10px;
    align-self: stretch;
  }

:is(.size-medium,.size-small) .primary-action-container.without-cancel {
    width: auto;
  }

:is(:is(.size-medium,.size-small) .primary-action-container.without-cancel) obc-button {
      flex: none;
      width: auto;
    }

.size-large .action-container {
  justify-content: flex-end;
  align-items: center;
}

:is(.size-large .action-container) .optional-action-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    flex: 1 0 0;
  }

.primary-action-container {
  display: flex;
  gap: var(--app-components-modal-button-spacing);
}

.primary-action-horizontal {
  flex-direction: row;
}

.primary-action-vertical {
  flex-direction: column;
  width: 100%;
}

.size-medium .primary-action-container {
  width: 100%;
}

.size-small .primary-action-container {
    width: 100%;
    gap: 0;
  }

.size-medium .primary-action-container obc-button,
.size-small .primary-action-container obc-button {
  flex: 1;
  min-width: 0;
  width: 100%;
}
`,d=function(e){return e.Small=`small`,e.Medium=`medium`,e.Large=`large`,e}({}),f=class extends n{constructor(...e){super(...e),this.size=`large`,this.hasOptionalAction=!1,this.hasLeadingIcon=!1,this.hasCancelAction=!0,this.hasCloseAction=!0,this.closeLabel=`Close`,this.onCloseClick=()=>this.dispatchEvent(new CustomEvent(`close-click`)),this.onCancelClick=()=>this.dispatchEvent(new CustomEvent(`cancel-click`)),this.onDoneClick=()=>this.dispatchEvent(new CustomEvent(`done-click`)),this.onOptionClick=()=>this.dispatchEvent(new CustomEvent(`option-click`)),this.focusController=new l(this,()=>this.shadowRoot?.querySelector(`.wrapper`)??null)}onKeydown(e){e.key!==`Escape`||e.defaultPrevented||(this.hasCloseAction?(e.preventDefault(),this.onCloseClick()):this.hasCancelAction&&(e.preventDefault(),this.onCancelClick()))}render(){let n=this.size===`large`,r=this.size===`medium`,a=this.size===`small`,o=(a||r)&&this.hasCancelAction;return e`
      <div
        class=${t({wrapper:!0,[`size-${this.size}`]:!0})}
        role="dialog"
        aria-modal="true"
        aria-labelledby="title"
        tabindex="-1"
        @keydown=${this.onKeydown}
      >
        <div
          class=${t({"title-container":!0,"without-close":!this.hasCloseAction})}
        >
          <div class="title-content">
            ${this.hasLeadingIcon?e`<div class="leading-icon">
                    <slot name="leading-icon"></slot>
                  </div>`:i}
            <div class="label-container" id="title">
              <slot name="title">Title</slot>
            </div>
          </div>
          ${this.hasCloseAction?e`<obc-icon-button
                  variant="flat"
                  aria-label=${this.closeLabel}
                  @click=${this.onCloseClick}
                >
                  <obi-close-google></obi-close-google>
                </obc-icon-button>`:i}
          <div class="divider"></div>
        </div>

        <div class="content-area">
          <slot name="content"></slot>
        </div>

        <div class="action-container">
          <div class="divider"></div>
          ${this.hasOptionalAction?e`<div class="optional-action-container">
                  <obc-button @click=${this.onOptionClick} .fullWidth=${!0}>
                    <slot name="option-label">Option</slot>
                  </obc-button>
                </div>`:i}

          <div
            class=${t({"primary-action-container":!0,"primary-action-horizontal":n||r||!this.hasCancelAction,"primary-action-vertical":a&&this.hasCancelAction,"without-cancel":!this.hasCancelAction})}
          >
            ${this.hasCancelAction?e`<obc-button
                    @click=${this.onCancelClick}
                    .fullWidth=${o}
                  >
                    <slot name="cancel-label">Cancel</slot>
                  </obc-button>`:i}
            <obc-button
              variant="raised"
              @click=${this.onDoneClick}
              .fullWidth=${o}
            >
              <slot name="done-label">Done</slot>
            </obc-button>
          </div>
        </div>
      </div>
    `}static{this.styles=o(u)}};s([r({type:String})],f.prototype,`size`,void 0),s([r({type:Boolean})],f.prototype,`hasOptionalAction`,void 0),s([r({type:Boolean})],f.prototype,`hasLeadingIcon`,void 0),s([r({type:Boolean,attribute:!1})],f.prototype,`hasCancelAction`,void 0),s([r({type:Boolean,attribute:!1})],f.prototype,`hasCloseAction`,void 0),s([r({type:String})],f.prototype,`closeLabel`,void 0),f=s([a(`obc-modal-window`)],f);export{f as ObcModalWindow,d as ObcModalWindowSize};