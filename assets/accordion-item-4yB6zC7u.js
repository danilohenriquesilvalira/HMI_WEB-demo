import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-thUkKZhw.js";import{i as c}from"./focus-D5x8581v.js";var l=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  /* TODO(designer): confirm the expand duration and curve. */
  --_expand-duration: var(--obc-accordion-expand-duration, 200ms);
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  padding: 0;
  position: relative;
  width: 100%;
}

.content-button {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.content-button:focus {
  outline: none;
}

.content-button.activated {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.content-button:hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.content-button:active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.content-button:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.content-button:disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.content-button.disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.content-button {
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
  background: var(--flat-enabled-background-color);
  border: 1px solid var(--flat-enabled-border-color);
  border-radius: var(--ui-components-accordion-item-border-radius);
  width: 100%;
  height: var(--ui-components-accordion-item-touch-target-size);
  padding: 0 var(--ui-components-accordion-item-padding-horizontal);
  margin: 0;
  cursor: pointer;
  overflow: hidden;
  position: relative;
  /* The bottom corners square on open; without this they round again while
     the panel is still sliding away. */
  transition: border-radius var(--_expand-duration) ease;
}

.content {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  height: 100%;
}

.leading-content-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0;
  min-width: 0;
  min-height: 1px;
  padding: 0;
}

.label-frame {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0;
  min-width: 0;
  min-height: 1px;
  padding: 0 var(--ui-components-accordion-item-label-spacing);
  gap: 10px;
}

.title {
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
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0;
  min-width: 0;
  min-height: 1px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: left;
  letter-spacing: var(--global-typography-ui-overline-letter-spacing);
}

.trailing-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--menu-navigation-components-navigation-item-icon-size);
  height: var(--menu-navigation-components-navigation-item-icon-size);
  flex-shrink: 0;
  position: relative;
  transition: transform var(--_expand-duration) ease;
}

.divider {
  height: 1px;
  width: 100%;
  color: var(--border-divider-color);
  fill: var(--border-divider-color);
  background-color: var(--border-divider-color);
  position: absolute;
  bottom: 0px;
}

.wrapper.open-true .trailing-icon {
  transform: rotate(-180deg);
}

.panel {
  display: grid;
  /* 0fr to 1fr is the only track that eases to content height in every engine. */
  grid-template-rows: 0fr;
  width: 100%;
  transition: grid-template-rows var(--_expand-duration) ease;
}

.wrapper.open-true .panel {
  grid-template-rows: 1fr;
}

.panel-inner {
  /* The grid item cannot carry the frame: its border is left out of the open
     track and clipped off. It clips here, the frame sits one level down. */
  min-height: 0;
  overflow: hidden;
}

.content-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  background: var(--container-background-color);
  border: 1px solid var(--flat-enabled-border-color);
  border-top: none;
  border-bottom-left-radius: var(--ui-components-accordion-item-border-radius);
  border-bottom-right-radius: var(--ui-components-accordion-item-border-radius);
}

.wrapper.open-true .content-button {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}

.wrapper.state-disabled .content-button {
  cursor: not-allowed;
}

.wrapper.state-disabled .title,
.wrapper.state-disabled .trailing-icon {
  color: var(--element-disabled-color);
}

@media (prefers-reduced-motion: reduce) {
  .panel,
  .content-button,
  .trailing-icon {
    transition: none;
  }
}
`,u=class extends n{constructor(...e){super(...e),this.title=``,this.open=!1,this.disabled=!1,this.showDivider=!1}handleToggle(){this.disabled||(this.open=!this.open,this.dispatchEvent(new CustomEvent(`accordion-item-toggle`,{detail:{open:this.open,title:this.title}})))}willUpdate(e){if(!e.has(`open`)||this.open)return;let t=this.shadowRoot?.querySelector(`.panel`);t&&c(t,this.shadowRoot?.querySelector(`.content-button`),this.shadowRoot?.querySelector(`.wrapper`))}renderContent(){return e`
      <div class="content">
        <div class="leading-content-container">
          <div class="label-frame">
            <div class="title">${this.title}</div>
          </div>
        </div>
        <div class="trailing-icon">
          <obi-chevron-down-google></obi-chevron-down-google>
        </div>
      </div>
    `}renderExpandedContent(){return e`
      <div class="panel" id="accordion-content" ?inert=${!this.open}>
        <div class="panel-inner">
          <div class="content-container">
            <slot name="expanded-content"></slot>
          </div>
        </div>
      </div>
    `}renderDivider(){return this.showDivider?e`<div class="divider"></div>`:``}render(){return e`
      <div
        tabindex="-1"
        class=${t({wrapper:!0,"state-disabled":this.disabled,"open-true":this.open,"open-false":!this.open})}
      >
        <button
          class="content-button"
          @click=${this.handleToggle}
          ?disabled=${this.disabled}
          aria-expanded=${this.open}
          aria-controls="accordion-content"
        >
          ${this.renderContent()}
        </button>

        ${this.renderExpandedContent()} ${this.renderDivider()}
      </div>
    `}static{this.styles=a(l)}};o([r({type:String})],u.prototype,`title`,void 0),o([r({type:Boolean})],u.prototype,`open`,void 0),o([r({type:Boolean})],u.prototype,`disabled`,void 0),o([r({type:Boolean})],u.prototype,`showDivider`,void 0),u=o([i(`obc-accordion-item`)],u);export{u as ObcAccordionItem};