import{$r as e,Jn as t,Jr as n,Kn as r,Xr as i,Yr as a,Zr as o,ii as s,ni as c,qn as l,ri as u,ti as d}from"./index-thUkKZhw.js";import"./icon-backspace-google-DTVYOrW6.js";import"./icon-divide-B09XFVn4.js";import"./icon-down-iec-B5BGVT1X.js";import"./icon-equal-BzOa-dvx.js";import"./icon-multiply-D1oVpzlh.js";import"./icon-up-iec-D5kgdBMO.js";var f=d`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  display: flex;
  width: fit-content;
  height: fit-content;
  min-width: var(--ui-components-keyboard-numeric-component-width-min);
  flex-direction: column;
  align-items: flex-start;
  border-radius: var(--ui-components-keyboard-numeric-border-radius);
  background: var(--container-background-color);
  box-shadow: var(--shadow-floating-x) var(--shadow-floating-y)
    var(--shadow-floating-blur) var(--shadow-raised-spread)
    var(--shadow-floating-color);
}

.wrapper.type-flat {
    display: flex;
    align-items: center;
    border-top: 1px solid var(--border-outline-color);
    box-shadow: none;
  }

.top-bar {
  display: flex;
  height: var(--ui-components-keyboard-numeric-top-bar-height);
  padding-left: var(--ui-components-keyboard-numeric-section-spacing);
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  align-self: stretch;
  overflow: clip;
}

.parameter-name {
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
}

.container-content {
  display: flex;
  padding: var(--ui-components-keyboard-numeric-section-spacing);
  flex-direction: column;
  align-items: flex-start;
  gap: var(--ui-components-keyboard-numeric-section-spacing);
  flex: 1 0 0;
  align-self: stretch;
}

/* Input Field - uses obc-number-input-field component */
.input-field {
  width: 100%;
}

/* Key Container */
.key-container {
  display: flex;
  flex-direction: column;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
  align-items: flex-start;
  width: 100%;
}

/* Calculation Row */
.calculation-container {
  display: flex;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
  align-items: center;
  width: 100%;
}

.calculation-button {
  flex: 1 0 0;
  min-width: var(--ui-components-icon-button-enhanced-component-min-size);
  min-height: var(--ui-components-icon-button-enhanced-component-min-size);
}

/* Amplified style for calculation buttons */
obc-icon-button.calculation-button::part(visible-wrapper) {
  background: var(--amplified-enabled-background-color);
  border-color: var(--amplified-enabled-border-color);
  color: var(--on-amplified-active-color);
  min-height: var(--ui-components-icon-button-enhanced-component-min-size);
  padding: var(--ui-components-icon-button-enhanced-padding-vertical) 0;
}

/* Input Container (keyboard + actions) */
.input-container {
  display: flex;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
  align-items: center;
  width: 100%;
}

.keys-container {
  display: flex;
  flex: 1 0 0;
  /* Minimum size to fit 3x4 grid of keys - not defined in Figma design tokens */
  min-width: 160px;
  min-height: 216px;
  flex-direction: column;
  justify-content: flex-end;
  align-items: flex-start;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
  align-self: stretch;
}

.row {
  display: flex;
  align-items: center;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
  height: var(--ui-components-keyboard-numeric-button-size-min);
  width: 100%;
}

.key-button {
  flex: 1 0 0;
  min-width: var(--ui-components-keyboard-numeric-button-size-min);
  min-height: var(--ui-components-keyboard-numeric-button-size-min);
  height: var(--ui-components-keyboard-numeric-button-size-min);
}

obc-button.key-button::part(visible-wrapper) {
  box-sizing: border-box;
  display: flex;
  flex: 1 0 0;
  min-width: var(--ui-components-keyboard-numeric-button-size-min);
  min-height: var(--ui-components-keyboard-numeric-button-size-min);
  height: 100%;
  align-items: center;
  justify-content: center;
  align-self: stretch;
}

/* Action Container */
.action-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  align-self: stretch;
}

.function-buttons-container {
  display: flex;
  flex-direction: column;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
  align-items: flex-start;
}

.action-button {
  width: var(--ui-components-keyboard-numeric-action-button-width);
  min-width: var(--ui-components-button-touch-target-size);
  min-height: var(--ui-components-keyboard-numeric-button-size-min);
}

obc-button.action-button::part(visible-wrapper) {
  box-sizing: border-box;
  width: var(--ui-components-keyboard-numeric-action-button-width);
  min-width: var(--ui-components-button-touch-target-size);
  min-height: var(--ui-components-keyboard-numeric-button-size-min);
  height: var(--ui-components-keyboard-numeric-button-size-min);
}

obc-icon-button::part(visible-wrapper) {
  box-sizing: border-box;
  height: var(--ui-components-keyboard-button-size-min);
  min-width: var(--ui-components-button-touch-target-size);
}
`,p=function(e){return e.Floating=`floating`,e.Flat=`flat`,e}({}),m=function(e){return e.Numbers=`numbers`,e.Symbols=`symbols`,e}({}),h=[[`1`,`2`,`3`],[`4`,`5`,`6`],[`7`,`8`,`9`],[`–`,`0`,`,`]],g=[[`!`,`@`,`#`],[`$`,`%`,`&`],[`(`,`)`,`/`],[`–`,`0`,`,`]],_=`0 1 2 3 4 5 6 7 8 9 – - , . + × ÷ = ! @ # $ % & ( ) /`.split(` `),v=[`+`,`-`,`–`,`×`,`÷`,`*`,`/`],y=`^[${_.map(e=>e.replace(/[-.*+?^${}()|[\]\\]/g,`\\$&`)).join(``)}]*$`,b=class extends i{constructor(...e){super(...e),this.type=`floating`,this.hasTitleBar=!1,this.label=`Parameter name`,this.closeLabel=`Close`,this.value=``,this.hasCalculation=!1,this.has2Symbols=!1,this.helperText=``,this.hasLeadingIcon=!1,this.unit=``,this.inputFieldTextAlign=l.Right,this.validationPattern=``,this.content=`numbers`}get effectiveValidationPattern(){return this.validationPattern?`^(?=${y})(?=${this.validationPattern}).*$`:y}canAddCharacter(e){let t=this.value+e;if(this.validationPattern)return new RegExp(this.validationPattern).test(t);if(!_.includes(e))return!1;let n=this.value.slice(-1);if(e===`,`||e===`.`){let e=this.value.split(/[+\-–×÷*/]/),t=e[e.length-1]||``;return!t.includes(`,`)&&!t.includes(`.`)}return e===`–`||e===`-`||e===`+`?this.value===``||this.value===`0`||v.includes(n):!0}handleCloseClick(){this.dispatchEvent(new CustomEvent(`close-click`,{bubbles:!0,composed:!0}))}handleKeyPress(e){this.canAddCharacter(e)&&((e===`–`||e===`-`||e===`+`)&&(this.value===``||this.value===`0`)?this.value=e:this.value+=e,this.dispatchValueChange())}handleCalculationKey(e){e===`=`?this.evaluateExpression():(this.value+=e,this.dispatchValueChange())}evaluateExpression(){if(this.value)try{let e=this.value.replace(/×/g,`*`).replace(/÷/g,`/`).replace(/–/g,`-`).replace(/,/g,`.`);if(!/^[\d+\-*/().]+$/.test(e))return;let t=Function(`return (${e})`)();if(typeof t==`number`&&isFinite(t)){let e=Math.round(t*1e6)/1e6;this.value=String(e).replace(`.`,`,`),this.dispatchValueChange()}}catch{}}handleBackspace(){this.value.length>0&&(this.value=this.value.slice(0,-1),this.dispatchValueChange())}handleClear(){this.value=``,this.dispatchValueChange()}handleToggleContent(){this.content=this.content===`numbers`?`symbols`:`numbers`}handleDone(){this.evaluateExpression(),this.dispatchEvent(new CustomEvent(`done-click`,{detail:{value:this.value},bubbles:!0,composed:!0}))}dispatchValueChange(){this.dispatchEvent(new CustomEvent(`value-change`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleInput(e){let t=e.target.displayValue;this.value=t,this.dispatchValueChange()}handleInputKeydown(e){e.key===`Enter`&&(e.preventDefault(),this.handleDone())}handleKeydown(e){e.key===`Escape`&&(e.preventDefault(),this.handleCloseClick())}renderCalculationRow(){return this.hasCalculation?e`
      <div class="calculation-container">
        <obc-icon-button
          class="calculation-button"
          aria-label="Plus"
          @click=${()=>this.handleCalculationKey(`+`)}
        >
          <obi-up-iec></obi-up-iec>
        </obc-icon-button>
        <obc-icon-button
          class="calculation-button"
          aria-label="Minus"
          @click=${()=>this.handleCalculationKey(`-`)}
        >
          <obi-down-iec></obi-down-iec>
        </obc-icon-button>
        <obc-icon-button
          class="calculation-button"
          aria-label="Multiply"
          @click=${()=>this.handleCalculationKey(`×`)}
        >
          <obi-multiply></obi-multiply>
        </obc-icon-button>
        <obc-icon-button
          class="calculation-button"
          aria-label="Divide"
          @click=${()=>this.handleCalculationKey(`÷`)}
        >
          <obi-divide></obi-divide>
        </obc-icon-button>
        <obc-icon-button
          class="calculation-button"
          aria-label="Equals"
          @click=${()=>this.handleCalculationKey(`=`)}
        >
          <obi-equal></obi-equal>
        </obc-icon-button>
      </div>
    `:o}renderKeyboard(){let t=this.content===`numbers`?h:g;return e`
      <div class="keys-container">
        ${t.map(t=>e`
            <div class="row">
              ${t.map(t=>e`
                  <obc-button
                    class="key-button"
                    variant="normal"
                    @click=${()=>this.handleKeyPress(t)}
                  >
                    ${t}
                  </obc-button>
                `)}
            </div>
          `)}
      </div>
    `}renderInputField(){return e`
      <obc-number-input-field
        class="input-field"
        .value=${t(this.value)}
        .displayOverride=${this.value}
        .unit=${this.unit}
        .textAlign=${this.inputFieldTextAlign}
        .size=${r.Large}
        .helperText=${this.helperText}
        .validationPattern=${this.effectiveValidationPattern}
        ?hasLeadingIcon=${this.hasLeadingIcon}
        placeholder="00.0"
        @input=${this.handleInput}
        @keydown=${this.handleInputKeydown}
      >
        <slot name="leading-icon" slot="leading-icon"></slot>
      </obc-number-input-field>
    `}render(){let t=this.hasTitleBar&&this.type===`floating`;return e`
      <div class="wrapper type-${this.type}" @keydown=${this.handleKeydown}>
        ${t?e`
                <div class="top-bar">
                  <div class="parameter-name">${this.label}</div>
                  <obc-icon-button
                    variant="flat"
                    aria-label=${this.closeLabel}
                    @click=${this.handleCloseClick}
                  >
                    <obi-close-google></obi-close-google>
                  </obc-icon-button>
                </div>
              `:o}

        <div class="container-content">
          ${this.renderInputField()}

          <div class="key-container">
            ${this.renderCalculationRow()}

            <div class="input-container">
              ${this.renderKeyboard()}

              <div class="action-container">
                <div class="function-buttons-container">
                  <obc-button
                    class="action-button"
                    @click=${this.handleBackspace}
                    showLeadingIcon
                  >
                    <obi-backspace-google
                      slot="leading-icon"
                    ></obi-backspace-google
                    >DEL
                  </obc-button>
                  <obc-button
                    class="action-button clear"
                    @click=${this.handleClear}
                  >
                    CLEAR
                  </obc-button>
                  ${this.has2Symbols?e`
                          <obc-button
                            class="action-button symbols"
                            variant="normal"
                            @click=${this.handleToggleContent}
                          >
                            ${this.content===`numbers`?`#+=`:`123`}
                          </obc-button>
                        `:o}
                </div>
                <obc-button
                  class="action-button done"
                  variant="raised"
                  @click=${this.handleDone}
                >
                  DONE
                </obc-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `}static{this.styles=c(f)}};u([a({type:String})],b.prototype,`type`,void 0),u([a({type:Boolean})],b.prototype,`hasTitleBar`,void 0),u([a({type:String})],b.prototype,`label`,void 0),u([a({type:String})],b.prototype,`closeLabel`,void 0),u([a({type:String})],b.prototype,`value`,void 0),u([a({type:Boolean})],b.prototype,`hasCalculation`,void 0),u([a({type:Boolean})],b.prototype,`has2Symbols`,void 0),u([a({type:String})],b.prototype,`helperText`,void 0),u([a({type:Boolean})],b.prototype,`hasLeadingIcon`,void 0),u([a({type:String})],b.prototype,`unit`,void 0),u([a({type:String})],b.prototype,`inputFieldTextAlign`,void 0),u([a({type:String})],b.prototype,`validationPattern`,void 0),u([n()],b.prototype,`content`,void 0),b=u([s(`obc-keyboard-numeric`)],b);export{b as ObcKeyboardNumeric,m as ObcKeyboardNumericContent,p as ObcKeyboardNumericType};