import{$r as e,Jr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,qr as s,ri as c,ti as l}from"./index-BM83JqvP.js";import"./icon-backspace-google-DHDwKbmU.js";import"./icon-shift-lock-BH9o1Ipq.js";import{n as u}from"./events-CWaU2IYv.js";import{HTMLInputTypeAttribute as d,ObcTextInputFieldSize as f}from"./text-input-field-CmjU2oHg.js";import"./check-button-D0ok1Uci.js";var p=l`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  display: flex;
  width: 100%;
  min-width: var(--ui-components-keyboard-component-width-min);
  max-height: var(--ui-components-keyboard-component-height);
  flex-direction: column;
  align-items: center;
  border-radius: var(--ui-components-keyboard-border-radius);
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
  height: var(--ui-components-keyboard-top-bar-height);
  padding-left: var(--ui-components-keyboard-numeric-section-spacing);
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  align-self: stretch;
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
  padding: var(--ui-components-keyboard-section-spacing);
  flex-direction: column;
  align-items: center;
  gap: var(--ui-components-keyboard-section-spacing);
  align-self: stretch;
}

.input-container {
  display: flex;
  align-items: center;
  gap: var(--ui-components-keyboard-section-spacing);
  width: 100%;
}

.input-field {
  align-items: center;
  min-height: var(
    --ui-components-input-fields-text-input-field-touch-target-size,
    48px
  );
  width: 100%;
  flex: 1;
}

obc-input::part(wrapper) {
  padding: 0;
  min-height: var(
    --ui-components-input-fields-text-input-field-touch-target-size,
    48px
  );
}

obc-input::part(input) {
  height: var(--ui-components-input-fields-text-input-field-visual-size-large);
  min-height: var(
    --ui-components-input-fields-text-input-field-touch-target-size,
    48px
  );
}

.container-keyboard {
  display: flex;
  gap: var(--ui-components-keyboard-section-spacing);
  align-self: stretch;
}

.container-left {
  display: flex;
  flex-direction: column;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
  flex: 1 0 0;
}

.keys-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ui-components-keyboard-button-spacing);
  align-self: stretch;
}

.row {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
  min-height: var(--ui-components-keyboard-button-size-min);
  width: 100%;
}

.key-button {
  display: flex;
  flex: 1 0 0;
  min-width: var(--ui-components-keyboard-button-size-min);
  min-height: var(--ui-components-keyboard-button-size-min);
}

obc-button.key-button::part(wrapper) {
  width: 100%;
}

obc-button.key-button::part(visible-wrapper) {
  box-sizing: border-box;
  display: flex;
  width: 100%;
  min-width: var(--ui-components-keyboard-button-size-min);
  min-height: var(--ui-components-keyboard-button-size-min);
  align-items: center;
  justify-content: center;
  align-self: stretch;
  padding: 0;
}

.key-button-placeholder {
  height: var(--ui-components-keyboard-button-size-min);
  min-width: var(--ui-components-keyboard-button-size-min);
  flex: 1 0 0;
  user-select: none;
}

.space-button {
  min-height: var(--ui-components-keyboard-numeric-button-size-min);
}

obc-button.space-button::part(visible-wrapper) {
  min-height: var(--ui-components-keyboard-numeric-button-size-min);
}

obc-icon-button::part(visible-wrapper) {
  box-sizing: border-box;
  height: var(--ui-components-keyboard-button-size-min);
  min-width: var(--ui-components-button-touch-target-size);
}

.container-right {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
  align-self: stretch;
}

.number-row-container {
  display: flex;
  gap: var(--ui-components-keyboard-section-spacing);
  align-items: center;
  align-self: stretch;
}

.cursor-navigation-number-row {
  display: flex;
  flex-direction: column;
  gap: var(--ui-components-keyboard-numeric-button-spacing);
}

.navigation-buttons-container {
  display: flex;
  width: var(--ui-components-keyboard-action-button-width);
  align-items: center;
}

.navigation-buttons-container
  obc-icon-button:first-child::part(visible-wrapper) {
  border-right: none;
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
}

obc-check-button.action-button::part(visible-wrapper) {
  height: 100%;
}

.row-2 {
  padding-left: var(--ui-components-keyboard-numeric-padding-spacer);
  padding-right: var(--ui-components-keyboard-numeric-padding-spacer);
}
`,m=function(e){return e.Floating=`floating`,e.Flat=`flat`,e}({}),h=function(e){return e.ABC=`abc`,e.Numbers=`123`,e.Symbols=`symbols`,e.SymbolsWithNumberRow=`symbols-with-number-row`,e}({}),g=class extends n{constructor(...e){super(...e),this.type=`floating`,this.closeLabel=`Close`,this.showTopBar=!1,this.parameterName=`Parameter name`,this.value=``,this.placeholder=`Placeholder`,this.showNumberRow=!1,this.inputSize=f.Large,this.inputType=d.Text,this.mode=`abc`,this.capsLock=!1,this.numberRow=[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`0`],this.qwertyLayout=[[`Q`,`W`,`E`,`R`,`T`,`Y`,`U`,`I`,`O`,`P`],[`A`,`S`,`D`,`F`,`G`,`H`,`J`,`K`,`L`],[`Z`,`X`,`C`,`V`,`B`,`N`,`M`,`.`,`-`]],this.symbolsWithNumberRowLayout=[[`$`,`[`,`]`,`{`,`}`,`#`,`^`,`*`,`=`],[`"`,`+`,`(`,`)`,`/`,`\\`,`&`,`%`,`@`],[`'`,`?`,`!`,`;`,`:`,`"`,`,`,`.`,`-`]],this.numbersLayout=[[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`0`],[`"`,`+`,`(`,`)`,`/`,`\\`,`&`,`%`,`@`],[`'`,`?`,`!`,`;`,`:`,`"`,`,`,`.`,`-`]],this.symbolsLayout=[[`§`,`[`,`]`,`{`,`}`,`#`,`^`,`*`,`=`],[`~`,`_`,`|`,`<`,`>`,`$`,`€`,`£`],[`"`,`'`,`?`,`!`,`;`,`:`,`,`,`.`,`-`]],this.onKeydown=e=>{e.key===`Escape`&&(e.preventDefault(),this.onCloseClick())},this.onCloseClick=()=>{this.dispatchEvent(new CustomEvent(`close-click`,{bubbles:!0,composed:!0}))},this.preventFocusLoss=e=>{e.preventDefault()},this.onKeyPress=async e=>{let t=this.inputField?.shadowRoot?.querySelector(`input`);if(t&&t.selectionStart!==null){let n=t.selectionStart;this.value=this.value.slice(0,n)+e+this.value.slice(n),this.dispatchValueChange(),await this.updateComplete,t.focus(),t.setSelectionRange(n+1,n+1)}else this.value+=e,this.dispatchValueChange()},this.onBackspace=async()=>{let e=this.inputField?.shadowRoot?.querySelector(`input`);if(e&&e.selectionStart!==null&&e.selectionStart>0){let t=e.selectionStart;this.value=this.value.slice(0,t-1)+this.value.slice(t),this.dispatchValueChange(),await this.updateComplete,e.focus(),e.setSelectionRange(t-1,t-1)}else this.value.length>0&&!e&&(this.value=this.value.slice(0,-1),this.dispatchValueChange())},this.onSpace=async()=>{let e=this.inputField?.shadowRoot?.querySelector(`input`);if(e&&e.selectionStart!==null){let t=e.selectionStart;this.value=this.value.slice(0,t)+` `+this.value.slice(t),this.dispatchValueChange(),await this.updateComplete,e.focus(),e.setSelectionRange(t+1,t+1)}else this.value+=` `,this.dispatchValueChange()},this.onToggleCaps=()=>{this.capsLock=!this.capsLock},this.onToggleMode=e=>{this.mode=e},this.onCursorLeft=()=>{let e=this.inputField?.shadowRoot?.querySelector(`input`);if(e&&(e.focus(),e.selectionStart!==null)){let t=Math.max(0,e.selectionStart-1);e.setSelectionRange(t,t)}},this.onCursorRight=()=>{let e=this.inputField?.shadowRoot?.querySelector(`input`);if(e&&(e.focus(),e.selectionStart!==null)){let t=Math.min(this.value.length,e.selectionStart+1);e.setSelectionRange(t,t)}},this.onDone=()=>{this.dispatchEvent(new CustomEvent(`done-click`,{detail:{value:this.value},bubbles:!0,composed:!0}))},this.dispatchValueChange=()=>{this.dispatchEvent(new CustomEvent(`value-change`,{detail:{value:this.value},bubbles:!0,composed:!0}))},this.onInputFieldValueChanged=e=>{this.value=e.target.value,this.dispatchValueChange()}}letterKeyLabel(e){return this.capsLock?e.toUpperCase():e.toLowerCase()}renderCursorNavigation(){return e`
      <div class="navigation-buttons-container">
        <obc-icon-button
          variant="normal"
          cornerLeft
          @mousedown=${this.preventFocusLoss}
          aria-label="Move cursor left"
          @click=${this.onCursorLeft}
        >
          <obi-arrow-left-google></obi-arrow-left-google>
        </obc-icon-button>
        <obc-icon-button
          variant="normal"
          cornerRight
          @mousedown=${this.preventFocusLoss}
          aria-label="Move cursor right"
          @click=${this.onCursorRight}
        >
          <obi-arrow-right-google></obi-arrow-right-google>
        </obc-icon-button>
      </div>
    `}renderModeButton(){return this.showNumberRow?this.mode===`abc`?e`
            <obc-button
              class="action-button mode-button"
              variant="normal"
              @mousedown=${this.preventFocusLoss}
              @click=${()=>this.onToggleMode(`symbols-with-number-row`)}
            >
              #+=
            </obc-button>
          `:e`
            <obc-button
              class="action-button mode-button"
              variant="normal"
              @mousedown=${this.preventFocusLoss}
              @click=${()=>this.onToggleMode(`abc`)}
            >
              ABC
            </obc-button>
          `:this.mode===`abc`?e`
        <obc-button
          class="action-button mode-button"
          variant="normal"
          @mousedown=${this.preventFocusLoss}
          @click=${()=>this.onToggleMode(`123`)}
        >
          123
        </obc-button>
      `:this.mode===`123`?e`
        <obc-button
          class="action-button mode-button"
          variant="normal"
          @mousedown=${this.preventFocusLoss}
          @click=${()=>this.onToggleMode(`symbols`)}
        >
          #+=
        </obc-button>
      `:e`
      <obc-button
        class="action-button mode-button"
        variant="normal"
        @mousedown=${this.preventFocusLoss}
        @click=${()=>this.onToggleMode(`abc`)}
      >
        ABC
      </obc-button>
    `}renderKeyboard(){if(this.showNumberRow)return this.mode===`symbols-with-number-row`?this.renderSymbolsWithNumberRowKeyboard():this.renderABCKeyboard();switch(this.mode){case`abc`:return this.renderABCKeyboard();case`123`:return this.renderNumbersKeyboard();case`symbols`:return this.renderSymbolsKeyboard();default:return this.renderABCKeyboard()}}renderABCKeyboard(){return e`
      <div class="container-left">
        <div class="keys-container">
          ${this.showNumberRow?e`
                  <div class="row row-numbers">
                    ${this.numberRow.map(t=>e`
                        <obc-button
                          class="key-button"
                          variant="raised"
                          @mousedown=${this.preventFocusLoss}
                          @click=${()=>this.onKeyPress(t)}
                        >
                          ${t}
                        </obc-button>
                      `)}
                  </div>
                `:i}
          ${this.qwertyLayout.map((t,n)=>e`
              <div class="row row-${n+1}">
                ${n===2&&t.length<10?Array(10-t.length).fill(0).map(()=>e`<div class="key-button-placeholder"></div>`):i}
                ${t.map(t=>{let n=this.letterKeyLabel(t);return e`
                    <obc-button
                      class="key-button"
                      variant="normal"
                      @mousedown=${this.preventFocusLoss}
                      @click=${()=>this.onKeyPress(n)}
                    >
                      ${n}
                    </obc-button>
                  `})}
              </div>
            `)}
        </div>
        <obc-button
          ?fullWidth=${!0}
          class="space-button"
          @mousedown=${this.preventFocusLoss}
          @click=${this.onSpace}
        >
          SPACE
        </obc-button>
      </div>
    `}renderSymbolsWithNumberRowKeyboard(){return e`
      <div class="container-left">
        <div class="keys-container">
          <div class="row row-numbers">
            ${this.numberRow.map(t=>e`
                <obc-button
                  class="key-button"
                  variant="raised"
                  @mousedown=${this.preventFocusLoss}
                  @click=${()=>this.onKeyPress(t)}
                >
                  ${t}
                </obc-button>
              `)}
          </div>
          ${this.symbolsWithNumberRowLayout.map((t,n)=>e`
              <div class="row row-${n+1}">
                ${t.map(t=>e`
                    <obc-button
                      class="key-button"
                      variant="normal"
                      @mousedown=${this.preventFocusLoss}
                      @click=${()=>this.onKeyPress(t)}
                    >
                      ${t}
                    </obc-button>
                  `)}
              </div>
            `)}
        </div>
        <obc-button
          ?fullWidth=${!0}
          class="space-button"
          @mousedown=${this.preventFocusLoss}
          @click=${this.onSpace}
        >
          SPACE
        </obc-button>
      </div>
    `}renderNumbersKeyboard(){return e`
      <div class="container-left">
        <div class="keys-container">
          ${this.numbersLayout.map((t,n)=>e`
              <div class="row row-${n+1}">
                ${t.map(t=>e`
                    <obc-button
                      class="key-button"
                      variant="normal"
                      @mousedown=${this.preventFocusLoss}
                      @click=${()=>this.onKeyPress(t)}
                    >
                      ${t}
                    </obc-button>
                  `)}
              </div>
            `)}
        </div>
        <obc-button
          ?fullWidth=${!0}
          class="space-button"
          @mousedown=${this.preventFocusLoss}
          @click=${this.onSpace}
        >
          SPACE
        </obc-button>
      </div>
    `}renderSymbolsKeyboard(){return e`
      <div class="container-left">
        <div class="keys-container">
          ${this.symbolsLayout.map((t,n)=>e`
              <div class="row row-${n+1}">
                ${t.map(t=>e`
                    <obc-button
                      class="key-button"
                      variant="normal"
                      @mousedown=${this.preventFocusLoss}
                      @click=${()=>this.onKeyPress(t)}
                    >
                      ${t}
                    </obc-button>
                  `)}
              </div>
            `)}
        </div>
        <obc-button
          ?fullWidth=${!0}
          class="space-button"
          @mousedown=${this.preventFocusLoss}
          @click=${this.onSpace}
        >
          SPACE
        </obc-button>
      </div>
    `}render(){return e`
      <div class="wrapper type-${this.type}" @keydown=${this.onKeydown}>
        ${this.showTopBar?e`
                <div class="top-bar">
                  <div class="parameter-name">${this.parameterName}</div>
                  <obc-icon-button
                    variant="flat"
                    aria-label=${this.closeLabel}
                    @click=${this.onCloseClick}
                  >
                    <obi-close-google></obi-close-google>
                  </obc-icon-button>
                </div>
              `:i}

        <div class="container-content">
          <div class="input-container">
            <obc-text-input-field
              class="input-field"
              .value=${this.value}
              .placeholder=${this.placeholder}
              .size=${this.inputSize}
              .type=${this.inputType}
              @input=${this.onInputFieldValueChanged}
              @change=${u}
              @clear=${u}
            >
            </obc-text-input-field>

            ${this.showNumberRow?i:this.renderCursorNavigation()}
          </div>

          <div class="container-keyboard">
            ${this.renderKeyboard()}

            <div class="container-right">
              ${this.showNumberRow?this.renderCursorNavigation():i}

              <obc-button
                class="action-button delete-button"
                @mousedown=${this.preventFocusLoss}
                @click=${this.onBackspace}
                showLeadingIcon
              >
                <obi-backspace-google slot="leading-icon"></obi-backspace-google
                >DEL
              </obc-button>

              <obc-check-button
                class="action-button caps-button"
                type="regular"
                ?checked=${this.capsLock}
                @mousedown=${this.preventFocusLoss}
                @click=${this.onToggleCaps}
                ?showIcon=${!0}
              >
                <obi-shift-lock slot="icon"></obi-shift-lock>
                CAPS
              </obc-check-button>

              ${this.renderModeButton()}

              <obc-button
                class="action-button done-button"
                variant="raised"
                @mousedown=${this.preventFocusLoss}
                @click=${this.onDone}
              >
                DONE
              </obc-button>
            </div>
          </div>
        </div>
      </div>
    `}static{this.styles=o(p)}};c([r({type:String})],g.prototype,`type`,void 0),c([r({type:String})],g.prototype,`closeLabel`,void 0),c([r({type:Boolean})],g.prototype,`showTopBar`,void 0),c([r({type:String})],g.prototype,`parameterName`,void 0),c([r({type:String})],g.prototype,`value`,void 0),c([r({type:String})],g.prototype,`placeholder`,void 0),c([r({type:Boolean})],g.prototype,`showNumberRow`,void 0),c([r({type:String})],g.prototype,`inputSize`,void 0),c([r({type:String})],g.prototype,`inputType`,void 0),c([t()],g.prototype,`mode`,void 0),c([t()],g.prototype,`capsLock`,void 0),c([s(`obc-text-input-field`)],g.prototype,`inputField`,void 0),g=c([a(`obc-keyboard-full`)],g);export{g as ObcKeyboardFull,h as ObcKeyboardFullMode,m as ObcKeyboardFullType};