import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-ChT0uVmO.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: flex;
  flex: 1;
}

.button-horizontal-divider-container {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  flex: 1;
}

.button-vertical-divider-container {
  display: flex;
  align-items: center;
  flex: 1;
}

.button-vertical-divider-container:has(.touch-target.type-hug) {
  flex: 0 1 0;
}

.touch-target {
  cursor: pointer;
}

.touch-target:focus {
  outline: none;
}

.touch-target .content-container {
  border-color: var(--integration-normal-enabled-border-color);
  background-color: var(--integration-normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-normal-enabled-border-color);
  --base-background-color: var(--integration-normal-enabled-background-color);
}

.touch-target.activated .content-container {
  border-color: var(--integration-normal-activated-border-color);
  background-color: var(--integration-normal-activated-background-color);
  --base-border-color: var(--integration-normal-activated-border-color);
  --base-background-color: var(--integration-normal-activated-background-color);
}

@media (hover:hover) {

.touch-target:hover .content-container {
    border-color: color-mix(in srgb, var(--integration-normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.touch-target:active .content-container {
  border-color: var(--integration-normal-pressed-border-color);
  background-color: var(--integration-normal-pressed-background-color);
}

.touch-target:focus-visible .content-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.touch-target:disabled .content-container {
  border-color: var(--integration-normal-disabled-border-color);
  background-color: var(--integration-normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-normal-disabled-color) !important;
}

.touch-target.disabled .content-container {
  border-color: var(--integration-normal-disabled-border-color);
  background-color: var(--integration-normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-normal-disabled-color) !important;
}

.touch-target:disabled {
  cursor: not-allowed;
}

.touch-target.disabled {
  cursor: not-allowed;
}

.touch-target {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  --leading-icon-size: var(
    --app-components-integration-system-navigation-item-horizontal-icon-size
  );
  anchor-name: --touch-target;
  display: flex;
  align-items: center;
  text-align: left;
  gap: 4px;
  flex: 1;
  min-height: var(
    --app-components-integration-system-navigation-item-horizontal-touch-target
  );

  padding: 4px
    var(
      --app-components-integration-system-navigation-item-horizontal-margin-horizontal
    );
  border: none;
  background: transparent;
  appearance: none;
  color: var(--integration-on-normal-active-color);
  width: 100%;
  border-radius: var(
      --app-components-integration-system-navigation-item-horizontal-border-radius-top-left
    )
    var(
      --app-components-integration-system-navigation-item-horizontal-border-radius-top-right
    )
    var(
      --app-components-integration-system-navigation-item-horizontal-border-radius-bottom-right
    )
    var(
      --app-components-integration-system-navigation-item-horizontal-border-radius-bottom-left
    );
}

.touch-target .content-container {
    display: flex;
    flex: 1 0 0;
    align-items: center;
    min-width: 0;
    min-height: var(
      --app-components-integration-system-navigation-item-horizontal-visual-target
    );
    padding: 4px
      var(
        --app-components-integration-system-navigation-item-horizontal-padding-horizontal
      );
    gap: var(
      --app-components-integration-system-navigation-item-horizontal-label-spacing
    );

    border-radius: var(
        --app-components-integration-system-navigation-item-horizontal-border-radius-top-left
      )
      var(
        --app-components-integration-system-navigation-item-horizontal-border-radius-top-right
      )
      var(
        --app-components-integration-system-navigation-item-horizontal-border-radius-bottom-right
      )
      var(
        --app-components-integration-system-navigation-item-horizontal-border-radius-bottom-left
      );
    border-top: var(
        --app-components-integration-system-navigation-item-horizontal-stroke-weight-top
      )
      solid var(--integration-normal-enabled-border-color);
    border-right: var(
        --app-components-integration-system-navigation-item-horizontal-stroke-weight-right
      )
      solid var(--integration-normal-enabled-border-color);
    border-bottom: var(
        --app-components-integration-system-navigation-item-horizontal-stroke-weight-bottom
      )
      solid var(--integration-normal-enabled-border-color);
    border-left: var(
        --app-components-integration-system-navigation-item-horizontal-stroke-weight-left
      )
      solid var(--integration-normal-enabled-border-color);
    background: var(--integration-normal-enabled-background-color);
  }

.touch-target.type-hug .content-container {
    flex: 0 1 auto;
  }

.touch-target.type-rich .content-container {
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;
    padding: 0;
  }

.touch-target .main-container {
    display: flex;
    padding: var(
        --app-components-integration-system-navigation-item-horizontal-padding-vertical
      )
      var(
        --app-components-integration-system-navigation-item-horizontal-padding-horizontal
      )
      var(
        --app-components-integration-system-navigation-item-horizontal-padding-vertical
      )
      var(
        --app-components-integration-system-navigation-item-horizontal-padding-horizontal-large
      );
    align-items: center;
    gap: var(
      --app-components-integration-system-navigation-item-horizontal-label-spacing
    );
    align-self: stretch;
  }

.touch-target .icon-container {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
  }

.touch-target .text-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    flex-grow: 1;
    padding: 0
      var(
        --app-components-integration-system-navigation-item-horizontal-label-spacing
      );
  }

:is(.touch-target .text-container) .label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-button-font-weight);
      font-size: var(--global-typography-ui-button-font-size);
      line-height: var(--global-typography-ui-button-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      white-space: nowrap;
      height: 24px;
    }

:is(.touch-target .text-container) .status {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.touch-target .icon {
    color: var(--integration-on-normal-neutral-color);
  }

.touch-target.has-status {
    --leading-icon-size: var(
      --app-components-integration-system-navigation-item-horizontal-icon-size-large
    );
  }

.touch-target .icon.leading {
    width: var(--leading-icon-size);
    height: var(--leading-icon-size);
    min-width: var(--leading-icon-size);
    flex: 0 0 var(--leading-icon-size);
  }

:is(.touch-target .icon.leading) ::slotted(*) {
      display: block;
      width: 100%;
      height: 100%;
    }

.touch-target .icon.trailing {
    width: 28px;
    height: 24px;
  }

.touch-target .info-container {
    display: flex;
    padding: 0
      var(
        --app-components-integration-system-navigation-item-horizontal-padding-horizontal-large
      )
      var(
        --app-components-integration-system-navigation-item-horizontal-padding-vertical
      )
      var(
        --app-components-integration-system-navigation-item-horizontal-padding-horizontal-large
      );
    align-items: center;
    gap: var(
      --app-components-integration-system-navigation-item-horizontal-label-spacing
    );
    align-self: stretch;
    font-weight: var(--font-weight-regular);
  }

:is(.touch-target .info-container) .info-item {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: flex-start;
      flex-grow: 1;
    }

:is(:is(.touch-target .info-container) .info-item) .info-label {
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-label-font-weight);
        font-size: var(--global-typography-ui-label-font-size);
        line-height: var(--global-typography-ui-label-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

:is(:is(.touch-target .info-container) .info-item) .info-status {
        font-family: var(--global-typography-font-family);
        font-weight: var(--global-typography-ui-label-active-font-weight);
        font-size: var(--global-typography-ui-label-active-font-size);
        line-height: var(--global-typography-ui-label-active-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
        font-weight: var(--global-typography-ui-label-active-font-weight);
      }

.touch-target .info-readout-item {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas: "label label" "value unit";
    justify-content: flex-start;
    align-items: flex-start;
    column-gap: var(
      --app-components-integration-system-navigation-item-horizontal-label-spacing-small
    );
  }

:is(.touch-target .info-readout-item) .info-item-label {
      justify-self: flex-start;
      grid-area: label;
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(.touch-target .info-readout-item) .info-item-value {
      grid-area: value;
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-active-font-weight);
      font-size: var(--global-typography-ui-label-active-font-size);
      line-height: var(--global-typography-ui-label-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      font-weight: var(--global-typography-ui-label-active-font-weight);
    }

:is(.touch-target .info-readout-item) .info-item-unit {
      grid-area: unit;
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.touch-target.variant-normal {
  cursor: pointer;
}

.touch-target.variant-normal:focus {
  outline: none;
}

.touch-target.variant-normal .content-container {
  border-color: var(--integration-normal-enabled-border-color);
  background-color: var(--integration-normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-normal-enabled-border-color);
  --base-background-color: var(--integration-normal-enabled-background-color);
}

.touch-target.variant-normal.activated .content-container {
  border-color: var(--integration-normal-activated-border-color);
  background-color: var(--integration-normal-activated-background-color);
  --base-border-color: var(--integration-normal-activated-border-color);
  --base-background-color: var(--integration-normal-activated-background-color);
}

@media (hover:hover) {

.touch-target.variant-normal:hover .content-container {
    border-color: color-mix(in srgb, var(--integration-normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.touch-target.variant-normal:active .content-container {
  border-color: var(--integration-normal-pressed-border-color);
  background-color: var(--integration-normal-pressed-background-color);
}

.touch-target.variant-normal:focus-visible .content-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.touch-target.variant-normal:disabled .content-container {
  border-color: var(--integration-normal-disabled-border-color);
  background-color: var(--integration-normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-normal-disabled-color) !important;
}

.touch-target.variant-normal.disabled .content-container {
  border-color: var(--integration-normal-disabled-border-color);
  background-color: var(--integration-normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-normal-disabled-color) !important;
}

.touch-target.variant-normal:disabled {
  cursor: not-allowed;
}

.touch-target.variant-normal.disabled {
  cursor: not-allowed;
}

.touch-target.variant-normal:disabled {
      color: var(--integration-on-normal-disabled-color);
    }

.touch-target.variant-normal:disabled .icon {
      color: var(--integration-on-normal-disabled-color);
    }

.touch-target.variant-flat {
  cursor: pointer;
}

.touch-target.variant-flat:focus {
  outline: none;
}

.touch-target.variant-flat .content-container {
  border-color: var(--integration-flat-enabled-border-color);
  background-color: var(--integration-flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-flat-enabled-border-color);
  --base-background-color: var(--integration-flat-enabled-background-color);
}

.touch-target.variant-flat.activated .content-container {
  border-color: var(--integration-flat-activated-border-color);
  background-color: var(--integration-flat-activated-background-color);
  --base-border-color: var(--integration-flat-activated-border-color);
  --base-background-color: var(--integration-flat-activated-background-color);
}

@media (hover:hover) {

.touch-target.variant-flat:hover .content-container {
    border-color: color-mix(in srgb, var(--integration-flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.touch-target.variant-flat:active .content-container {
  border-color: var(--integration-flat-pressed-border-color);
  background-color: var(--integration-flat-pressed-background-color);
}

.touch-target.variant-flat:focus-visible .content-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.touch-target.variant-flat:disabled .content-container {
  border-color: var(--integration-flat-disabled-border-color);
  background-color: var(--integration-flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-flat-disabled-color) !important;
}

.touch-target.variant-flat.disabled .content-container {
  border-color: var(--integration-flat-disabled-border-color);
  background-color: var(--integration-flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-flat-disabled-color) !important;
}

.touch-target.variant-flat:disabled {
  cursor: not-allowed;
}

.touch-target.variant-flat.disabled {
  cursor: not-allowed;
}

.touch-target.variant-flat:disabled {
      color: var(--integration-on-flat-disabled-color);
    }

.touch-target.variant-flat:disabled .icon {
      color: var(--integration-on-flat-disabled-color);
    }

.touch-target.selected {
  cursor: pointer;
}

.touch-target.selected:focus {
  outline: none;
}

.touch-target.selected .content-container {
  border-color: var(--integration-selected-enabled-border-color);
  background-color: var(--integration-selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--integration-selected-enabled-border-color);
  --base-background-color: var(--integration-selected-enabled-background-color);
}

.touch-target.selected.activated .content-container {
  border-color: var(--integration-selected-activated-border-color);
  background-color: var(--integration-selected-activated-background-color);
  --base-border-color: var(--integration-selected-activated-border-color);
  --base-background-color: var(--integration-selected-activated-background-color);
}

@media (hover:hover) {

.touch-target.selected:hover .content-container {
    border-color: color-mix(in srgb, var(--integration-selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--integration-selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.touch-target.selected:active .content-container {
  border-color: var(--integration-selected-pressed-border-color);
  background-color: var(--integration-selected-pressed-background-color);
}

.touch-target.selected:focus-visible .content-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.touch-target.selected:disabled .content-container {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

.touch-target.selected.disabled .content-container {
  border-color: var(--integration-selected-disabled-border-color);
  background-color: var(--integration-selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--integration-on-selected-disabled-color) !important;
}

.touch-target.selected:disabled {
  cursor: not-allowed;
}

.touch-target.selected.disabled {
  cursor: not-allowed;
}

.touch-target.selected {
    color: var(--integration-on-selected-active-color);
}

.touch-target.selected .icon {
      color: var(--integration-on-selected-neutral-color);
    }
.type-hug.touch-target {
  flex: 0 0 auto;
}

.type-rich.touch-target {
  align-items: flex-start;
  padding: 0
    var(
      --app-components-integration-system-navigation-item-horizontal-margin-horizontal
    );
}

.divider-bottom {
  position: relative;
  left: 4px;
  width: calc(100% - 8px);
  margin-top: 1px;
  margin-bottom: 1px;

  height: 1px;
  background: var(--integration-border-outline);
}

.divider-right {
  width: 1px;
  height: calc(100% - 16px);
  background-color: var(--integration-border-divider);
}

.integration-vessel-menu-container {
  visibility: hidden;
  position: absolute;
  position-anchor: --touch-target;
  top: anchor(bottom);
}

.integration-vessel-menu-container.show {
  visibility: visible;
}

.touch-target:not(.selected):not(.disabled) .info-item-label {
    color: var(--integration-on-flat-neutral-color);
  }

.touch-target:not(.selected):not(.disabled) .info-item-value {
    color: var(--integration-on-flat-active-color);
  }

.touch-target:not(.selected):not(.disabled) .info-item-unit {
    color: var(--integration-on-flat-neutral-color);
  }

.touch-target:not(.selected):not(.disabled) .info-status {
    color: var(--integration-on-flat-active-color);
  }

.touch-target:not(.selected):not(.disabled) .info-label {
    color: var(--integration-on-flat-neutral-color);
  }

.touch-target:not(.selected):not(.disabled) .label {
    color: var(--integration-on-normal-active-color);
  }

.touch-target:not(.selected):not(.disabled) .icon {
    color: var(--integration-on-normal-neutral-color);
  }

.touch-target:not(.selected):not(.disabled) .status {
    color: var(--integration-on-flat-neutral-color);
  }
`,u=function(e){return e.normal=`normal`,e.flat=`flat`,e}({}),d=function(e){return e.hug=`hug`,e.regular=`regular`,e.rich=`rich`,e}({}),f=class extends n{constructor(...e){super(...e),this.hasTrailingIcon=!1,this.hasTrailingIcon2=!1,this.hasLeadingIcon=!1,this.hasStatus=!1,this.readouts=[],this.disabled=!1,this.activated=!1,this.selected=!1,this.dividerBottom=!1,this.dividerRight=!1,this.variant=`normal`,this.type=`regular`}getButtonClasses(){return{"touch-target":!0,selected:this.selected,activated:this.activated,disabled:this.disabled,"has-status":this.hasStatus,[`variant-`+this.variant]:!0,[`type-`+this.type]:!0}}onIntegrationVesselMenuClick(e){e.stopPropagation()}renderRich(){return e`
      <div class="button-horizontal-divider-container">
        <div class="button-vertical-divider-container">
          <button
            class=${t(this.getButtonClasses())}
            ?disabled=${this.disabled}
          >
            <div class="content-container">
              <div class="main-container">
                ${this.hasLeadingIcon?e`<div class="icon leading">
                        <slot name="leading-icon"></slot>
                      </div>`:i}
                <div class="text-container">
                  <div class="label"><slot name="label"></slot></div>
                  ${this.hasStatus?e`<div class="status">
                          <slot name="status"></slot>
                        </div>`:i}
                </div>
                ${this.hasTrailingIcon?e`<div class="icon-container">
                        ${this.hasTrailingIcon2?e`<slot
                                name="trailing-icon2"
                                class="icon trailing"
                              ></slot>`:i}
                        <slot name="trailing-icon" class="icon trailing"></slot>
                      </div>`:i}
              </div>
              <div class="info-container">
                <div class="info-item">
                  <slot class="info-label" name="info-label"></slot>
                  <slot class="info-status" name="info-status"></slot>
                </div>
                ${this.readouts.map(t=>e`
                    <div class="info-readout-item">
                      <div class="info-item-label">${t.label}</div>
                      <div class="info-item-value">${t.value}</div>
                      <div class="info-item-unit">${t.unit}</div>
                    </div>
                  `)}
              </div>
            </div>
          </button>
          ${this.dividerRight?e`<div class="divider-right"></div>`:e`<div
                  class="divider-right"
                  style="visibility: hidden;"
                ></div>`}
        </div>
        ${this.dividerBottom?e`<div class="divider-bottom"></div>`:i}
      </div>
      <div
        class=${t({"integration-vessel-menu-container":!0,show:this.activated})}
        @click=${this.onIntegrationVesselMenuClick}
      >
        <slot name="integration-vessel-menu"></slot>
      </div>
    `}renderRegular(){return e`
      <div class="button-vertical-divider-container">
        <button
          class=${t(this.getButtonClasses())}
          ?disabled=${this.disabled}
        >
          <div class="content-container">
            ${this.hasLeadingIcon?e`<div class="icon leading">
                    <slot name="leading-icon"></slot>
                  </div>`:i}
            <div class="text-container">
              <div class="label"><slot name="label"></slot></div>
              ${this.hasStatus?e`<div class="status"><slot name="status"></slot></div>`:i}
            </div>
            ${this.hasTrailingIcon?e`<div class="icon-container">
                    ${this.hasTrailingIcon2?e`<slot
                            name="trailing-icon2"
                            class="icon trailing"
                          ></slot>`:i}
                    <slot name="trailing-icon" class="icon trailing"></slot>
                  </div>`:i}
          </div>
        </button>
        ${this.dividerRight?e`<div class="divider-right"></div>`:e`<div
                class="divider-right"
                style="visibility: hidden;"
              ></div>`}
      </div>
      <div
        class=${t({"integration-vessel-menu-container":!0,show:this.activated})}
        @click=${this.onIntegrationVesselMenuClick}
      >
        <slot name="integration-vessel-menu"></slot>
      </div>
    `}renderHug(){return e`
      <div class="button-vertical-divider-container">
        <button
          class=${t(this.getButtonClasses())}
          ?disabled=${this.disabled}
        >
          <div class="content-container">
            ${this.hasLeadingIcon?e`<div class="icon leading">
                    <slot name="leading-icon"></slot>
                  </div>`:i}
            <div class="text-container">
              <div class="label"><slot name="label"></slot></div>
              ${this.hasStatus?e`<div class="status"><slot name="status"></slot></div>`:i}
            </div>
            ${this.hasTrailingIcon?e`<div class="icon-container">
                    ${this.hasTrailingIcon2?e`<slot
                            name="trailing-icon2"
                            class="icon trailing"
                          ></slot>`:i}
                    <slot name="trailing-icon" class="icon trailing"></slot>
                  </div>`:i}
          </div>
        </button>
        ${this.dividerRight?e`<div class="divider-right"></div>`:e`<div
                class="divider-right"
                style="visibility: hidden;"
              ></div>`}
      </div>
      <div
        class=${t({"integration-vessel-menu-container":!0,show:this.activated})}
        @click=${this.onIntegrationVesselMenuClick}
      >
        <slot name="integration-vessel-menu"></slot>
      </div>
    `}render(){switch(this.type){case`hug`:return this.renderHug();case`rich`:return this.renderRich();default:return this.renderRegular()}}static{this.styles=o(l)}updated(){let e=40;this.type===`hug`&&(e=32),this.type===`rich`&&(e=64),this.style.setProperty(`--integration-button-divider-height`,`${e}px`)}};s([r({type:Boolean})],f.prototype,`hasTrailingIcon`,void 0),s([r({type:Boolean})],f.prototype,`hasTrailingIcon2`,void 0),s([r({type:Boolean})],f.prototype,`hasLeadingIcon`,void 0),s([r({type:Boolean})],f.prototype,`hasStatus`,void 0),s([r({type:Array,attribute:!1})],f.prototype,`readouts`,void 0),s([r({type:Boolean})],f.prototype,`disabled`,void 0),s([r({type:Boolean})],f.prototype,`activated`,void 0),s([r({type:Boolean})],f.prototype,`selected`,void 0),s([r({type:Boolean})],f.prototype,`dividerBottom`,void 0),s([r({type:Boolean})],f.prototype,`dividerRight`,void 0),s([r({type:String})],f.prototype,`variant`,void 0),s([r({type:String})],f.prototype,`type`,void 0),f=s([a(`obc-integration-button`)],f);export{d as IntegrationButtonType,u as IntegrationButtonVariant,f as ObcIntegrationButton};