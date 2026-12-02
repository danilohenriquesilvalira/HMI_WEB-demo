import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-CmsU_36H.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

.rich-button {
  height: fit-content;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--ui-components-rich-button-bording-radius);
  border: 1px solid var(--normal-enabled-border-color);
  background: var(--normal-enabled-background-color);
}

.rich-button.direction-vertical {
    width: var(--ui-components-rich-button-width-max-vertical, 128px);
    padding: var(--ui-components-rich-button-margin-vertical)
      var(--ui-components-rich-button-padding-horizontal);
    flex-direction: column;
  }

.rich-button.direction-horizontal {
    display: flex;
    width: var(--ui-components-rich-button-width-max-horizontal, 240px);
    padding: var(--ui-components-rich-button-margin-horizontal);
    align-items: center;
    border-radius: var(--ui-components-rich-button-bording-radius);
    border: 1px solid var(--normal-enabled-border-color);
    background: var(--normal-enabled-background-color);
  }

.rich-button.full-width {
    width: 100%;
  }

.rich-button.full-height {
    height: 100%;
  }

.rich-button {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.rich-button:focus {
  outline: none;
}

.rich-button.activated {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

.rich-button:hover {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.rich-button:active {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

.rich-button:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.rich-button:disabled {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.rich-button.disabled {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.rich-button {
  color: var(--on-normal-active-color);
}

.rich-button.disabled .label,.rich-button.disabled .description {
      color: var(--on-normal-disabled-color);
    }

:is(.rich-button .content-container) .label,:is(.rich-button .content-container) .description {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }

/* Direction layouts */
.rich-button.direction-vertical .content-container {
  display: flex;
  padding: 0px var(--ui-components-rich-button-padding-horizontal);
  flex-direction: column;
  align-items: center;
  align-self: stretch;
}

.rich-button.direction-horizontal .content-container {
  display: flex;
  padding: 0px var(--ui-components-rich-button-padding-horizontal);
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  flex: 1 0 0;
}

.label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-normal-active-color);
  -webkit-line-clamp: 1;
}

.description {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-normal-neutral-color);
  -webkit-line-clamp: 2;
}

.icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-container .icon,.icon-container ::slotted(*) {
    height: var(--ui-components-button-icon-size);
    width: var(--ui-components-button-icon-size);
    color: var(--on-normal-neutral-color);
  }

.leading-icon {
  width: var(--ui-components-rich-button-icon-size-xlarge);
  height: var(--ui-components-rich-button-icon-size-xlarge);
}

.leading-icon ::slotted(*) {
    width: var(--ui-components-rich-button-icon-size-xlarge);
    height: var(--ui-components-rich-button-icon-size-xlarge);
  }

.trailing-icon {
  display: flex;
  padding-top: var(--ui-components-rich-button-padding-vertical-small);
  align-items: center;
  gap: 16px;
}

.trailing-icon ::slotted(*) {
    width: var(--ui-components-rich-button-icon-size);
    height: var(--ui-components-rich-button-icon-size);
  }

:is(.rich-button:disabled .icon-container) .icon,:is(.rich-button:disabled .icon-container) ::slotted(*) {
    color: var(--on-normal-disabled-color);
  }

/* Hide icons when not needed */
.rich-button:not(.has-leading-icon) .leading-icon {
  display: none;
}

.rich-button:not(.has-trailing-icon) .trailing-icon {
  display: none;
}
`,l=function(e){return e.Vertical=`vertical`,e.Horizontal=`horizontal`,e}({}),u=class extends n{constructor(...e){super(...e),this.label=``,this.description=``,this.direction=`vertical`,this.hasLeadingIcon=!1,this.hasTrailingIcon=!1,this.disabled=!1,this.fullWidth=!1,this.fullHeight=!1}handleClick(){this.disabled||this.dispatchEvent(new CustomEvent(`rich-button-click`,{detail:{label:this.label,description:this.description}}))}renderContent(){return e`
      ${this.hasLeadingIcon?e`
              <div class="icon-container leading-icon">
                <slot name="leading-icon"></slot>
              </div>
            `:``}

      <div class="content-container">
        <div class="label">${this.label}</div>
        ${this.description?e`<div class="description">${this.description}</div>`:``}
      </div>

      ${this.hasTrailingIcon?e`
              <div class="icon-container trailing-icon">
                <slot name="trailing-icon"></slot>
              </div>
            `:``}
    `}render(){return e`
      <button
        class=${t({"rich-button":!0,"direction-vertical":this.direction===`vertical`,"direction-horizontal":this.direction===`horizontal`,"has-leading-icon":this.hasLeadingIcon,"has-trailing-icon":this.hasTrailingIcon,disabled:this.disabled,"full-width":this.fullWidth,"full-height":this.fullHeight})}
        @click=${this.handleClick}
        ?disabled=${this.disabled}
      >
        ${this.renderContent()}
      </button>
    `}static{this.styles=a(c)}};o([r({type:String})],u.prototype,`label`,void 0),o([r({type:String})],u.prototype,`description`,void 0),o([r({type:String})],u.prototype,`direction`,void 0),o([r({type:Boolean})],u.prototype,`hasLeadingIcon`,void 0),o([r({type:Boolean})],u.prototype,`hasTrailingIcon`,void 0),o([r({type:Boolean})],u.prototype,`disabled`,void 0),o([r({type:Boolean})],u.prototype,`fullWidth`,void 0),o([r({type:Boolean})],u.prototype,`fullHeight`,void 0),u=o([i(`obc-rich-button`)],u);export{u as ObcRichButton,l as RichButtonDirection};