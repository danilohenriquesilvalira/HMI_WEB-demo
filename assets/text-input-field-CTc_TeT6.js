import{$r as e,Jr as t,Sr as n,Tr as r,Xr as i,Yr as a,Zr as o,ii as s,ni as c,qr as l,ri as u,ti as d}from"./index-BEPnIv44.js";import"./icon-visibility-off-google-CxjXoqJw.js";import"./icon-visibility-on-google-Bs0Pet7D.js";var f=d`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
  user-select: text;
}

.wrapper {
  cursor: pointer;
}

.wrapper:focus {
  outline: none;
}

.wrapper .input-field-container {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.wrapper.activated .input-field-container {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover .input-field-container {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active .input-field-container {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

.wrapper:focus-visible .input-field-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled .input-field-container {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper.disabled .input-field-container {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.wrapper:disabled {
  cursor: not-allowed;
}

.wrapper.disabled {
  cursor: not-allowed;
}

.wrapper {
  display: flex;
  min-height: var(
    --ui-components-input-fields-text-input-field-touch-target-size
  );
  padding: var(--ui-components-input-fields-number-input-field-padding-vertical)
    0;
  align-items: center;
  user-select: none;
  cursor: text;
  position: relative;
  width: 100%;
  /* Override mixin's cursor: pointer on input-field-container */
}

.wrapper .input-field-container {
    cursor: text;
  }

.wrapper.error .input-field-container {
    border: var(--global-size-spacing-border-weight-focusframe) solid
      var(--alert-error-color);
  }

.wrapper.disabled {
    cursor: not-allowed;
  }

.wrapper.disabled .value-input,.wrapper.disabled .unit-text {
      color: var(--on-normal-disabled-color);
      cursor: not-allowed;
    }

/* A read-only field is still focusable and selectable, but it accepts no
     edits — so it must not advertise the hover/pressed affordances that
     \`@mixin style\` renders. Zeroing --obc-can-hover makes the mixin's hover
     colour-mix collapse back onto the enabled colours; the pressed state has
     no such switch and is restored explicitly. */

.wrapper.readonly {
    --obc-can-hover: 0;
  }

.wrapper.readonly:not(.disabled):active .input-field-container {
    border-color: var(--normal-enabled-border-color);
    background: var(--normal-enabled-background-color);
  }

.wrapper.helpertext,.wrapper.haslabel {
    flex-direction: column;
    align-items: flex-start;
    flex: 1 0 0;
  }

.wrapper.empty:not(.disabled) .input-field-container {
    background: var(--container-background-color);
  }

.wrapper.readonly.empty:not(.disabled):active .input-field-container {
    background: var(--container-background-color);
  }

.wrapper.empty:not(.disabled):focus-within .input-field-container {
    background: var(--normal-enabled-background-color);
  }

@media (hover: hover) {
    .wrapper.empty:not(.disabled):hover:not(:focus-within) .input-field-container {
      background: var(--container-background-color);
    }
  }

.wrapper.size-regular .input-field-container {
    height: var(--ui-components-input-fields-number-input-field-visual-size);
  }

.wrapper.size-large .input-field-container {
    height: var(
      --ui-components-input-fields-number-input-field-visual-size-large
    );
  }

/* Shared base styles */
.label-text-container {
    display: flex;
    padding: 0
      var(--ui-components-input-fields-number-input-field-label-spacing-title)
      var(--ui-components-input-fields-number-input-field-vertical-spacer);
    align-items: center;
    gap: var(--ui-components-input-fields-text-input-field-required-dot-spacer);
    align-self: stretch;
    user-select: none;
  }
.label-text {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-neutral-color);
    user-select: none;
  }
.label-icon {
    width: var(--global-size-spacing-icon-icon-size-small);
    height: var(--global-size-spacing-icon-icon-size-small);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    fill: var(--element-neutral-color);
    color: var(--element-neutral-color);
  }
.label-text-container.label-placement-left {
    justify-content: flex-start;
  }
.label-text-container.label-placement-center {
    justify-content: center;
  }
.label-text-container.label-placement-right {
    justify-content: flex-end;
  }
.required-indicator {
    width: var(--ui-components-input-fields-text-input-field-required-dot-size);
    height: var(
      --ui-components-input-fields-text-input-field-required-dot-size
    );
    border-radius: var(--global-border-radius-border-radius-round);
    background: var(--instrument-enhanced-secondary-color);
  }
.horizontal-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    min-width: 0;
  }
.input-field-container {
    display: flex;
    height: var(--ui-components-input-fields-number-input-field-visual-size);
    padding: 0
      var(--ui-components-input-fields-number-input-field-padding-horizontal);
    justify-content: flex-end;
    align-items: center;
    align-self: stretch;
    border-radius: var(
        --ui-components-input-fields-number-input-field-border-radius-top-left
      )
      var(
        --ui-components-input-fields-number-input-field-border-radius-top-right
      )
      var(
        --ui-components-input-fields-number-input-field-border-radius-bottom-right
      )
      var(
        --ui-components-input-fields-number-input-field-border-radius-bottom-left
      );
    border-top: var(
        --ui-components-input-fields-number-input-field-stroke-weight-top
      )
      solid var(--normal-enabled-border-color);
    border-right: var(
        --ui-components-input-fields-number-input-field-stroke-weight-right
      )
      solid var(--normal-enabled-border-color);
    border-bottom: var(
        --ui-components-input-fields-number-input-field-stroke-weight-bottom
      )
      solid var(--normal-enabled-border-color);
    border-left: var(
        --ui-components-input-fields-number-input-field-stroke-weight-left
      )
      solid var(--normal-enabled-border-color);
    background: var(--normal-enabled-background-color);
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
  }
.input-field-container:has(.value-input:focus-visible) {
    outline: var(--global-size-spacing-border-weight-focusframe) solid
      var(--border-focus-color);
    border-color: var(--border-silhouette-color);
    z-index: 1;
  }
.size-regular:scope .input-field-container {
    height: var(--ui-components-input-fields-number-input-field-visual-size);
  }
.size-large:scope .input-field-container {
    height: var(
      --ui-components-input-fields-number-input-field-visual-size-large
    );
  }
.leading-icon {
    width: var(--ui-components-input-fields-text-input-field-icon-size);
    height: var(--ui-components-input-fields-text-input-field-icon-size);
    flex-shrink: 0;
    color: var(--on-normal-neutral-color);
  }
.label-container {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: var(
      --ui-components-input-fields-number-input-field-label-spacing-title
    );
    flex: 1 1 auto;
    min-width: 0;
  }
.value-input {
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-value-regular-font-size);
    line-height: var(--global-typography-instrument-value-regular-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--on-normal-neutral-color);
    background: transparent;
    border: none;
    outline: none;
    padding: 0 var(--ui-components-input-fields-text-input-field-label-spacing);
    margin: 0;
    min-width: 0;
    width: 100%;
  }
.value-input::placeholder {
    color: var(--element-inactive-color);
  }
.wrapper.disabled .value-input::placeholder {
    color: var(--on-normal-disabled-color);
  }
.helper-text,
  .error-text {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    display: flex;
    padding: var(
        --ui-components-input-fields-number-input-field-vertical-spacer
      )
      var(--ui-components-input-fields-number-input-field-label-spacing-title) 0;
    align-items: center;
    align-self: stretch;
    gap: var(--ui-components-input-fields-text-input-field-required-dot-spacer);
    user-select: none;
  }
.helper-text {
    color: var(--element-neutral-color);
  }
.wrapper.disabled .helper-text {
      color: var(--element-disabled-color);
    }
.error-text {
    color: var(--alert-error-outline-color);
  }
.helper-icon {
    width: var(--global-size-spacing-icon-icon-size-small);
    height: var(--global-size-spacing-icon-icon-size-small);
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    fill: var(--element-neutral-color);
    color: var(--element-neutral-color);
  }
.error-text .helper-icon {
    fill: var(--alert-error-outline-color);
    color: var(--alert-error-outline-color);
  }
.helper-text.helper-placement-left,
  .error-text.helper-placement-left {
    justify-content: flex-start;
  }
.helper-text.helper-placement-center,
  .error-text.helper-placement-center {
    justify-content: center;
  }
.helper-text.helper-placement-right,
  .error-text.helper-placement-right {
    justify-content: flex-end;
  }

/* Text input specific: uses body font instead of instrument font */
.value-input {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-normal-active-color);
  text-align: left;

  /* Hide native browser input decorations (clear button, etc.) */
}
.value-input::-webkit-search-cancel-button,.value-input::-webkit-search-decoration,.value-input::-webkit-search-results-button,.value-input::-webkit-search-results-decoration {
    -webkit-appearance: none;
    appearance: none;
    display: none;
  }
.value-input::-ms-clear,.value-input::-ms-reveal {
    display: none;
  }

.value-input::placeholder {
  color: var(--element-inactive-color);
}

.wrapper.disabled .value-input {
  color: var(--on-normal-disabled-color);
}

.wrapper.disabled .value-input::placeholder {
  color: var(--on-normal-disabled-color);
}

/* Alignment variants */
.wrapper.align-left .label-container {
  justify-content: flex-start;
}

.wrapper.align-center .label-container {
  justify-content: center;
}

.wrapper.align-center .value-input {
  text-align: center;
}

/* Make input-field-container the positioning context for trailing buttons */
.input-field-container {
  position: relative;
  /* Override base mixin's overflow: hidden to allow icon button touch target to extend */
  overflow: visible;
}

/* Label container needs overflow hidden to prevent text from overflowing under button */
.label-container {
  overflow: hidden;
}

/* Trailing icon button - positioned absolutely inside input-field-container */
.trailing-icon-button {
  position: absolute;
  right: calc(
    (
        var(--ui-components-icon-button-visual-target-size) -
          var(--ui-components-icon-button-touch-target-size)
      ) /
      2
  );
  top: 0%;
  bottom: 0;
  margin-top: auto;
  margin-bottom: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* When multiple trailing buttons are present, stack them horizontally */
.trailing-icon-button + .trailing-icon-button {
  right: var(--ui-components-icon-button-visual-target-size);
}

/* Add padding to input when trailing button is present to prevent text from going under button */
.wrapper.has-trailing-button .label-container {
  padding-right: var(--ui-components-icon-button-visual-target-size);
}

/* Add more padding when both password toggle and clear button are present */
.wrapper.has-two-trailing-buttons .label-container {
  padding-right: calc(var(--ui-components-icon-button-visual-target-size) * 2);
}
`,p=function(e){return e.Text=`text`,e.Password=`password`,e.Email=`email`,e.Tel=`tel`,e.Url=`url`,e.Search=`search`,e.Date=`date`,e.Time=`time`,e}({}),m=function(e){return e.Left=`left`,e.Center=`center`,e}({}),h=function(e){return e.Regular=`regular`,e.Large=`large`,e}({}),g=function(e){return e.Left=`left`,e.Center=`center`,e.Right=`right`,e}({}),_=class extends i{constructor(...e){super(...e),this.value=``,this.placeholder=``,this.type=`text`,this.textAlign=`left`,this.disabled=!1,this.readonly=!1,this.error=!1,this.errorText=``,this.rejectUpdatesOnFocus=!1,this.rejectUpdates=!1,this.rejectDuplicateUpdates=!1,this.name=``,this.size=`regular`,this.hasLeadingIcon=!1,this.hasClearButton=!1,this.helperText=``,this.label=``,this.required=!1,this.hasLabelIcon=!1,this.labelPlacement=`left`,this.hasHelperIcon=!1,this.helperPlacement=`left`,this.passwordVisible=!1,this.hasFocus=!1,this.previousValue=``,this.previousInputElementValue=``}onInput(e){this.value=e.target.value,this.previousInputElementValue=this.value}onFocus(){this.hasFocus=!0}onBlur(){this.hasFocus=!1}handleClear(e){e.stopPropagation(),this.value=``,this.inputElement.value=``,this.dispatchEvent(new CustomEvent(`clear`,{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.inputElement?.focus()}togglePasswordVisibility(e){e.stopPropagation(),this.passwordVisible=!this.passwordVisible}getInputMode(){switch(this.type){case`tel`:return`tel`;case`email`:return`email`;case`url`:return`url`;case`search`:return`search`;default:return`text`}}renderFooterText(t,n){return t?e`<div
      id="helper-text"
      class=${r({[n?`error-text`:`helper-text`]:!0,[`helper-placement-${this.helperPlacement}`]:!0})}
    >
      ${this.hasHelperIcon?e`<div class="helper-icon">
              <slot name="helper-icon"></slot>
            </div>`:o}
      ${t}
    </div>`:o}fireChangeEvent(e){let t=e.target;this.dispatchEvent(new CustomEvent(`change`,{detail:{value:t.value}}))}get shouldUpdateValue(){return!(this.rejectUpdates||this.rejectUpdatesOnFocus&&this.hasFocus||this.rejectDuplicateUpdates&&this.value===this.previousValue)}get isEmpty(){return(!this.shouldUpdateValue&&this.inputElement?this.inputElement.value:this.value).trim().length===0}willUpdate(e){e.has(`value`)&&!this.shouldUpdateValue&&this.inputElement&&(this.value=this.inputElement.value)}updated(){this.rejectDuplicateUpdates&&this.value!==this.previousValue&&(this.previousInputElementValue!==this.value||!this.hasFocus)&&(this.previousValue=this.value)}render(){let t=!!this.helperText||!!(this.error&&this.errorText),i=this.hasClearButton&&this.value.length>0&&!this.disabled&&!this.readonly,a=this.type===`password`,s=a&&!this.disabled,c=i&&!s,l=a&&this.passwordVisible?`text`:this.type,u=s||c,d=this.value;return!this.shouldUpdateValue&&this.inputElement&&(d=this.inputElement.value),e`
      <label
        class=${r({wrapper:!0,[`align-${this.textAlign}`]:!0,[`size-${this.size}`]:!0,error:this.error,disabled:this.disabled,readonly:this.readonly,empty:this.isEmpty,helpertext:t,haslabel:!!this.label,"has-trailing-button":u})}
      >
        ${this.label?e`<div
                class=${r({"label-text-container":!0,[`label-placement-${this.labelPlacement}`]:!0})}
              >
                ${this.hasLabelIcon?e`<div class="label-icon">
                        <slot name="label-icon"></slot>
                      </div>`:o}
                <span class="label-text">${this.label}</span>
                ${this.required?e`<div class="required-indicator"></div>`:o}
              </div>`:o}

        <div class="horizontal-container">
          <div class="input-field-container">
            ${this.hasLeadingIcon?e`<div class="leading-icon">
                    <slot name="leading-icon"></slot>
                  </div>`:o}
            <div class="label-container">
              <input
                type=${l}
                inputmode=${this.getInputMode()}
                class="value-input"
                .value=${d}
                @focus=${this.onFocus}
                @blur=${this.onBlur}
                .placeholder=${this.placeholder}
                name=${n(this.name||void 0)}
                ?disabled=${this.disabled}
                ?readonly=${this.readonly}
                ?required=${this.required}
                maxlength=${n(this.maxlength)}
                minlength=${n(this.minlength)}
                aria-invalid=${this.error?`true`:`false`}
                aria-describedby=${n(t?`helper-text`:void 0)}
                autocomplete="off"
                @input=${this.onInput}
                @change=${this.fireChangeEvent}
              />
            </div>
            ${s?e`<obc-icon-button
                    variant="flat"
                    class="trailing-icon-button"
                    @click=${this.togglePasswordVisibility}
                    aria-label=${this.passwordVisible?`Hide password`:`Show password`}
                  >
                    ${this.passwordVisible?e`<obi-visibility-on-google></obi-visibility-on-google>`:e`<obi-visibility-off-google></obi-visibility-off-google>`}
                  </obc-icon-button>`:o}
            ${c?e`<obc-icon-button
                    variant="flat"
                    class="trailing-icon-button"
                    @click=${this.handleClear}
                    aria-label="Clear input"
                  >
                    <obi-close-google></obi-close-google>
                  </obc-icon-button>`:o}
          </div>
        </div>

        ${this.error&&this.errorText?this.renderFooterText(this.errorText,!0):this.renderFooterText(this.helperText,!1)}
      </label>
    `}static{this.styles=c(f)}};u([a({type:String})],_.prototype,`value`,void 0),u([a({type:String})],_.prototype,`placeholder`,void 0),u([a({type:String})],_.prototype,`type`,void 0),u([a({type:String})],_.prototype,`textAlign`,void 0),u([a({type:Boolean,reflect:!0})],_.prototype,`disabled`,void 0),u([a({type:Boolean,reflect:!0})],_.prototype,`readonly`,void 0),u([a({type:Boolean,reflect:!0})],_.prototype,`error`,void 0),u([a({type:String})],_.prototype,`errorText`,void 0),u([a({type:Boolean})],_.prototype,`rejectUpdatesOnFocus`,void 0),u([a({type:Boolean})],_.prototype,`rejectUpdates`,void 0),u([a({type:Boolean})],_.prototype,`rejectDuplicateUpdates`,void 0),u([a({type:String})],_.prototype,`name`,void 0),u([a({type:Number})],_.prototype,`maxlength`,void 0),u([a({type:Number})],_.prototype,`minlength`,void 0),u([a({type:String})],_.prototype,`size`,void 0),u([a({type:Boolean})],_.prototype,`hasLeadingIcon`,void 0),u([a({type:Boolean})],_.prototype,`hasClearButton`,void 0),u([a({type:String})],_.prototype,`helperText`,void 0),u([a({type:String})],_.prototype,`label`,void 0),u([a({type:Boolean})],_.prototype,`required`,void 0),u([a({type:Boolean})],_.prototype,`hasLabelIcon`,void 0),u([a({type:String})],_.prototype,`labelPlacement`,void 0),u([a({type:Boolean})],_.prototype,`hasHelperIcon`,void 0),u([a({type:String})],_.prototype,`helperPlacement`,void 0),u([t()],_.prototype,`passwordVisible`,void 0),u([t()],_.prototype,`hasFocus`,void 0),u([t()],_.prototype,`previousValue`,void 0),u([t()],_.prototype,`previousInputElementValue`,void 0),u([l(`.value-input`)],_.prototype,`inputElement`,void 0),_=u([s(`obc-text-input-field`)],_);export{p as HTMLInputTypeAttribute,_ as ObcTextInputField,g as ObcTextInputFieldPlacement,h as ObcTextInputFieldSize,m as ObcTextInputFieldTextAlign};