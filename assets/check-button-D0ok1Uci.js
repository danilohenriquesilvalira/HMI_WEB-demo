import{Sr as e,Tr as t,Xr as n,Yr as r,cr as i,ii as a,ni as o,ri as s,ti as c}from"./index-BM83JqvP.js";import"./icon-checkbox-checked-filled-B6RrPMSn.js";import"./icon-checkbox-uncheck-google-MDhJUo-9.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}
.wrapper {
  user-select: none;
  background: transparent;
  appearance: none;
  border: none;
  padding: 0;
  margin: 0;

  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  height: var(--ui-components-check-button-touch-target-size);
  cursor: pointer;
}
.wrapper .visible-wrapper {
    display: flex;
    height: var(--ui-components-check-button-visual-size);
    box-sizing: border-box;
    padding: 0px var(--ui-components-check-button-padding-horizontal);
    justify-content: center;
    align-items: center;
    flex: 1 0 0;
    border-radius: var(--ui-components-check-button-border-radius);
    width: fit-content;
    min-width: fit-content;
  }
.wrapper.full-width {
    width: 100%;
  }
.wrapper.full-width.has-custom-width {
      width: var(--custom-width, auto);
    }
.wrapper:not(.full-width) {
    width: fit-content;
  }
.wrapper .content-container {
    display: flex;
    padding: 0px var(--ui-components-check-button-padding-horizontal);
    align-items: center;
  }
.wrapper .label-container {
    display: flex;
    padding: 0px var(--ui-components-check-button-label-spacing);
    align-items: center;
  }
.wrapper .icon-container {
    width: var(--ui-components-check-button-icon-size);
    height: var(--ui-components-check-button-icon-size);
  }
.wrapper.state-checked {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }
.wrapper.state-unchecked {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }
.wrapper:disabled {
    cursor: not-allowed;
  }
.wrapper .icon-container:empty {
    display: none;
    width: 0;
  }
.wrapper:not(.hasIcon) .icon {
    display: none;
    width: 0;
  }
.wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated) {
  cursor: pointer;
}
.wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated):focus {
  outline: none;
}
.wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated) .visible-wrapper {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}
.wrapper.type-checkbox.state-unchecked.activated:not(.checkbox-appearance-updated) .visible-wrapper {
  border-color: var(--indent-activated-border-color);
  background-color: var(--indent-activated-background-color);
  --base-border-color: var(--indent-activated-border-color);
  --base-background-color: var(--indent-activated-background-color);
}
@media (hover:hover) {
  .wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated):hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--indent-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--indent-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
.wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated):active .visible-wrapper {
  border-color: var(--indent-pressed-border-color);
  background-color: var(--indent-pressed-background-color);
}
.wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated):focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
.wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated):disabled .visible-wrapper {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}
.wrapper.type-checkbox.state-unchecked.disabled:not(.checkbox-appearance-updated) .visible-wrapper {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}
.wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated):disabled {
  cursor: not-allowed;
}
.wrapper.type-checkbox.state-unchecked.disabled:not(.checkbox-appearance-updated) {
  cursor: not-allowed;
}
.wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated):not(:disabled) .icon-container {
        color: var(--on-normal-neutral-color);
      }
.wrapper.type-checkbox.state-unchecked:not(.checkbox-appearance-updated):not(:disabled) .label-container {
        color: var(--on-normal-active-color);
      }
.wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated) {
  cursor: pointer;
}
.wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated):focus {
  outline: none;
}
.wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated) .visible-wrapper {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}
.wrapper.type-checkbox.state-checked.activated:not(.checkbox-appearance-updated) .visible-wrapper {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}
@media (hover:hover) {
  .wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated):hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
.wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated):active .visible-wrapper {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}
.wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated):focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
.wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated):disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}
.wrapper.type-checkbox.state-checked.disabled:not(.checkbox-appearance-updated) .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}
.wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated):disabled {
  cursor: not-allowed;
}
.wrapper.type-checkbox.state-checked.disabled:not(.checkbox-appearance-updated) {
  cursor: not-allowed;
}
.wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated):not(:disabled) .icon-container {
        color: var(--instrument-enhanced-secondary-color);
      }
.wrapper.type-checkbox.state-checked:not(.checkbox-appearance-updated):not(:disabled) .label-container {
        color: var(--on-normal-active-color);
      }
.wrapper.type-checkbox.checkbox-appearance-updated {
    --ui-components-check-button-visual-size: var(
      --ui-components-checkbox-visual-target-size
    );
    --ui-components-check-button-icon-size: var(
      --ui-components-checkbox-visual-target-size
    );
    --ui-components-check-button-padding-horizontal: 0px;
    --ui-components-check-button-label-spacing: 0px;
    --ui-components-check-button-border-radius: var(
      --ui-components-checkbox-border-radius,
      4px
    );
  }
.wrapper.type-checkbox.checkbox-appearance-updated .visible-wrapper {
      background: transparent;
      border: none;
      box-shadow: none;
      outline: none;
    }
.wrapper.type-checkbox.checkbox-appearance-updated .checkbox-appearance-updated-icon {
      display: block;
      width: var(--ui-components-checkbox-visual-target-size);
      height: var(--ui-components-checkbox-visual-target-size);
      line-height: 0;
    }
.wrapper.type-checkbox.checkbox-appearance-updated .checkbox-appearance-updated-icon svg {
      display: block;
      width: 100%;
      height: 100%;
    }
.wrapper.type-checkbox.checkbox-appearance-updated.state-unchecked {
      --on-normal-neutral-color: var(--element-symbol-color);
      --obc-check-button-checkbox-unchecked-background: var(
        --indent-enabled-background-color
      );
      --obc-check-button-checkbox-unchecked-border: var(--element-symbol-color);
    }
.wrapper.type-checkbox.checkbox-appearance-updated.state-unchecked:not(:disabled) .icon-container {
        color: var(--on-normal-neutral-color);
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-unchecked:not(:disabled) .label-container {
        color: var(--on-normal-active-color);
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-unchecked:not(:disabled):hover {
        --obc-check-button-checkbox-unchecked-background: var(
          --indent-hover-background-color
        );
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-unchecked:not(:disabled):active {
        --on-normal-neutral-color: var(--indent-pressed-border-color);
        --obc-check-button-checkbox-unchecked-background: var(
          --indent-pressed-background-color
        );
        --obc-check-button-checkbox-unchecked-border: var(
          --indent-pressed-border-color
        );
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-unchecked:not(:disabled):focus,.wrapper.type-checkbox.checkbox-appearance-updated.state-unchecked:not(:disabled):focus-visible {
        --on-normal-neutral-color: var(--border-focus-color);
        --obc-check-button-checkbox-unchecked-background: var(
          --indent-enabled-background-color
        );
        --obc-check-button-checkbox-unchecked-border: var(--border-focus-color);
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-unchecked:disabled {
        --on-normal-neutral-color: var(--indent-disabled-border-color);
        --obc-check-button-checkbox-unchecked-background: var(
          --indent-disabled-background-color
        );
        --obc-check-button-checkbox-unchecked-border: var(
          --indent-disabled-border-color
        );
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-checked {
      --obc-check-button-checkbox-checked-background: var(
        --selected-enabled-background-color
      );
      --obc-check-button-checkbox-checked-border: var(
        --selected-enabled-border-color
      );
    }
.wrapper.type-checkbox.checkbox-appearance-updated.state-checked:not(:disabled) .icon-container {
        color: var(--instrument-enhanced-secondary-color);
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-checked:not(:disabled) .label-container {
        color: var(--on-normal-active-color);
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-checked:not(:disabled):hover {
        --obc-check-button-checkbox-checked-background: var(
          --selected-hover-background-color
        );
        --obc-check-button-checkbox-checked-border: var(
          --selected-hover-border-color
        );
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-checked:not(:disabled):active {
        --obc-check-button-checkbox-checked-background: var(
          --selected-pressed-background-color
        );
        --obc-check-button-checkbox-checked-border: var(
          --selected-pressed-border-color
        );
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-checked:not(:disabled):focus,.wrapper.type-checkbox.checkbox-appearance-updated.state-checked:not(:disabled):focus-visible {
        --obc-check-button-checkbox-checked-background: var(
          --selected-focused-background-color
        );
        --obc-check-button-checkbox-checked-border: var(
          --selected-focused-border-color
        );
      }
.wrapper.type-checkbox.checkbox-appearance-updated.state-checked:disabled {
        --obc-check-button-checkbox-checked-background: var(
          --selected-disabled-background-color
        );
        --obc-check-button-checkbox-checked-border: var(
          --selected-disabled-border-color
        );
      }
.wrapper.type-regular.state-unchecked {
  cursor: pointer;
}
.wrapper.type-regular.state-unchecked:focus {
  outline: none;
}
.wrapper.type-regular.state-unchecked .visible-wrapper {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}
.wrapper.type-regular.state-unchecked.activated .visible-wrapper {
  border-color: var(--indent-activated-border-color);
  background-color: var(--indent-activated-background-color);
  --base-border-color: var(--indent-activated-border-color);
  --base-background-color: var(--indent-activated-background-color);
}
@media (hover:hover) {
  .wrapper.type-regular.state-unchecked:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--indent-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--indent-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
.wrapper.type-regular.state-unchecked:active .visible-wrapper {
  border-color: var(--indent-pressed-border-color);
  background-color: var(--indent-pressed-background-color);
}
.wrapper.type-regular.state-unchecked:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
.wrapper.type-regular.state-unchecked:disabled .visible-wrapper {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}
.wrapper.type-regular.state-unchecked.disabled .visible-wrapper {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}
.wrapper.type-regular.state-unchecked:disabled {
  cursor: not-allowed;
}
.wrapper.type-regular.state-unchecked.disabled {
  cursor: not-allowed;
}
.wrapper.type-regular.state-unchecked:not(:disabled) .icon-container {
        color: var(--on-indent-neutral-color);
      }
.wrapper.type-regular.state-unchecked:not(:disabled) .label-container {
        color: var(--on-indent-active-color);
      }
.wrapper.type-regular.state-checked {
  cursor: pointer;
}
.wrapper.type-regular.state-checked:focus {
  outline: none;
}
.wrapper.type-regular.state-checked .visible-wrapper {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}
.wrapper.type-regular.state-checked.activated .visible-wrapper {
  border-color: var(--selected-activated-border-color);
  background-color: var(--selected-activated-background-color);
  --base-border-color: var(--selected-activated-border-color);
  --base-background-color: var(--selected-activated-background-color);
}
@media (hover:hover) {
  .wrapper.type-regular.state-checked:hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
.wrapper.type-regular.state-checked:active .visible-wrapper {
  border-color: var(--selected-pressed-border-color);
  background-color: var(--selected-pressed-background-color);
}
.wrapper.type-regular.state-checked:focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
.wrapper.type-regular.state-checked:disabled .visible-wrapper {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}
.wrapper.type-regular.state-checked.disabled .visible-wrapper {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}
.wrapper.type-regular.state-checked:disabled {
  cursor: not-allowed;
}
.wrapper.type-regular.state-checked.disabled {
  cursor: not-allowed;
}
.wrapper.type-regular.state-checked .content-container {
        color: var(--on-selected-active-color);
      }
.wrapper.type-regular.state-checked:not(:disabled) .icon-container {
        color: var(--on-selected-active-color);
      }
.wrapper.type-regular.state-checked .label-container {
        color: var(--on-selected-active-color);
      }
`,u=function(e){return e.regular=`regular`,e.checkbox=`checkbox`,e}({}),d=function(e){return e.default=`default`,e.updated=`updated`,e}({}),f=class extends n{constructor(...e){super(...e),this.type=`regular`,this.checked=!1,this.disabled=!1,this.fullWidth=!1,this.width=``,this.showIcon=!1,this.hasCheckedIcon=!1,this.hasUncheckedIcon=!1,this.checkboxAppearance=`default`}get isUpdatedCheckboxAppearance(){return this.type===`checkbox`&&this.checkboxAppearance===`updated`}get customWidthStyle(){return!this.fullWidth||this.width===``?``:`--custom-width: ${this.width}`}handleClick(){this.disabled||(this.checked=!this.checked,this.dispatchEvent(new CustomEvent(`check-button-click`,{detail:{checked:this.checked,type:this.type}})))}renderIcon(){return this.type===`checkbox`?i`
        <div class="icon-container">
          ${this.checked?this.renderCheckedIcon():this.renderUncheckedIcon()}
        </div>
      `:this.type===`regular`&&this.showIcon?i`
        <div class="icon-container">
          <slot name="icon"></slot>
        </div>
      `:i``}renderCheckedIcon(){return this.isUpdatedCheckboxAppearance&&!this.hasCheckedIcon?this.renderUpdatedCheckedIcon():this.hasCheckedIcon?i`<slot name="checked-icon"></slot>`:i`<obi-checkbox-checked-filled></obi-checkbox-checked-filled>`}renderUncheckedIcon(){return this.isUpdatedCheckboxAppearance&&!this.hasUncheckedIcon?this.renderUpdatedUncheckedIcon():this.hasUncheckedIcon?i`<slot name="unchecked-icon"></slot>`:i`<obi-checkbox-uncheck-google></obi-checkbox-uncheck-google>`}renderUpdatedUncheckedIcon(){return i`
      <span class="checkbox-appearance-updated-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="23"
            rx="3.5"
            fill="var(--obc-check-button-checkbox-unchecked-background, var(--indent-enabled-background-color))"
            stroke="var(--obc-check-button-checkbox-unchecked-border, var(--element-symbol-color))"
          />
        </svg>
      </span>
    `}renderUpdatedCheckedIcon(){return i`
      <span class="checkbox-appearance-updated-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="0.5"
            y="0.5"
            width="23"
            height="23"
            rx="3.5"
            fill="var(--obc-check-button-checkbox-checked-background, var(--selected-enabled-background-color))"
            stroke="var(--obc-check-button-checkbox-checked-border, var(--selected-enabled-border-color))"
          />
          <path
            d="M8.99991 16.17L4.82991 12L3.40991 13.41L8.99991 19L20.9999 7L19.5899 5.59L8.99991 16.17Z"
            fill="var(--on-selected-active-color)"
          />
        </svg>
      </span>
    `}render(){return i`
      <button
        class=${t({wrapper:!0,"state-checked":this.checked,"state-unchecked":!this.checked,"type-regular":this.type===`regular`,"type-checkbox":this.type===`checkbox`,"checkbox-appearance-updated":this.isUpdatedCheckboxAppearance,hasIcon:this.type===`checkbox`||this.type===`regular`&&this.showIcon,"full-width":this.fullWidth,"has-custom-width":this.fullWidth&&this.width!==``})}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
        part="wrapper"
        style=${this.customWidthStyle}
        aria-checked=${e(this.type===`checkbox`?this.checked?`true`:`false`:void 0)}
        aria-pressed=${e(this.type===`regular`?this.checked?`true`:`false`:void 0)}
      >
        <div class="visible-wrapper" part="visible-wrapper">
          <div class="content-container">
            ${this.renderIcon()}
            <span class="label-container" part="label">
              <slot></slot>
            </span>
          </div>
        </div>
      </button>
    `}static{this.styles=o(l)}};s([r({type:String})],f.prototype,`type`,void 0),s([r({type:Boolean})],f.prototype,`checked`,void 0),s([r({type:Boolean})],f.prototype,`disabled`,void 0),s([r({type:Boolean})],f.prototype,`fullWidth`,void 0),s([r({type:String})],f.prototype,`width`,void 0),s([r({type:Boolean})],f.prototype,`showIcon`,void 0),s([r({type:Boolean})],f.prototype,`hasCheckedIcon`,void 0),s([r({type:Boolean})],f.prototype,`hasUncheckedIcon`,void 0),s([r({type:String,attribute:`checkbox-appearance`})],f.prototype,`checkboxAppearance`,void 0),f=s([a(`obc-check-button`)],f);export{d as CheckButtonCheckboxAppearance,u as CheckButtonType,f as ObcCheckButton};