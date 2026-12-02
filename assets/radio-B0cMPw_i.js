import{$r as e,Dr as t,Er as n,Or as r,Qr as i,Tr as a,Xr as o,Yr as s,Zr as c,ai as l,ii as u,nr as d,ri as f,ti as p,tr as m}from"./index-BEPnIv44.js";var h=p`* {
  -webkit-tap-highlight-color: transparent;
}
.obc-radio-button {
  user-select: none;

  /** styles when not in elevated card */
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)) {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):focus {
  outline: none;
}
.activated:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)) {
  border-color: var(--indent-activated-border-color);
  background-color: var(--indent-activated-background-color);
  --base-border-color: var(--indent-activated-border-color);
  --base-background-color: var(--indent-activated-background-color);
}
@media (hover:hover) {
  :is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):hover {
    border-color: color-mix(in srgb, var(--indent-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--indent-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):active {
  border-color: var(--indent-pressed-border-color);
  background-color: var(--indent-pressed-background-color);
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):disabled {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}
.disabled:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)) {
  border-color: var(--indent-disabled-border-color);
  background-color: var(--indent-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-indent-disabled-color) !important;
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)),:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):hover,:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):focus,:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):active {
        border-color: var(--element-inactive-color);
      }
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):checked {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):checked:focus {
  outline: none;
}
.activated:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):checked {
  border-color: var(--selected-activated-border-color);
  background-color: var(--selected-activated-background-color);
  --base-border-color: var(--selected-activated-border-color);
  --base-background-color: var(--selected-activated-background-color);
}
@media (hover:hover) {
  :is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):checked:hover {
    border-color: color-mix(in srgb, var(--selected-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--selected-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):checked:active {
  border-color: var(--selected-pressed-border-color);
  background-color: var(--selected-pressed-background-color);
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):checked:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):checked:disabled {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}
.disabled:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):checked {
  border-color: var(--selected-disabled-border-color);
  background-color: var(--selected-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-selected-disabled-color) !important;
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):checked:disabled {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
          background-color: var(--element-disabled-color);
          border-color: var(--element-disabled-color);
}
:is(.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button) input,input.obc-radio-button:not(obc-elevated-card-radio .obc-radio-button)):disabled {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
        cursor: not-allowed;
}

/** styles when not in elevated card, disables hover effects, as these are in the card */
:is(:is(obc-elevated-card-radio .obc-radio-button) input,input:is(obc-elevated-card-radio .obc-radio-button)) {
  border-color: var(--indent-enabled-border-color);
  background-color: var(--indent-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--indent-enabled-border-color);
  --base-background-color: var(--indent-enabled-background-color);
}
:is(obc-elevated-card-radio .obc-radio-button) input,input:is(obc-elevated-card-radio .obc-radio-button) {
      cursor: pointer;
    }
:is(:is(obc-elevated-card-radio .obc-radio-button) input,input:is(obc-elevated-card-radio .obc-radio-button)),:is(:is(obc-elevated-card-radio .obc-radio-button) input,input:is(obc-elevated-card-radio .obc-radio-button)):hover,:is(:is(obc-elevated-card-radio .obc-radio-button) input,input:is(obc-elevated-card-radio .obc-radio-button)):focus,:is(:is(obc-elevated-card-radio .obc-radio-button) input,input:is(obc-elevated-card-radio .obc-radio-button)):active {
        border-color: var(--element-inactive-color);
      }
:is(:is(obc-elevated-card-radio .obc-radio-button) input,input:is(obc-elevated-card-radio .obc-radio-button)):checked {
  border-color: var(--selected-enabled-border-color);
  background-color: var(--selected-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--selected-enabled-border-color);
  --base-background-color: var(--selected-enabled-background-color);
}
[disabled]:is(:is(obc-elevated-card-radio .obc-radio-button) input,input:is(obc-elevated-card-radio .obc-radio-button)) {
        cursor: not-allowed;
      }
input.obc-radio-button,.obc-radio-button input {
    box-sizing: border-box;
    appearance: none;
    width: var(--ui-components-radio-button-selection-size);
    height: var(--ui-components-radio-button-selection-size);
    margin: 0;
    border-radius: 100%;

    display: flex;
    justify-content: center;
    align-items: center;

    position: relative;
  }
:is(input.obc-radio-button,.obc-radio-button input):checked::before {
        display: block;
        position: absolute;
        content: "";
        width: var(--ui-components-radio-button-thumb-size);
        height: var(--ui-components-radio-button-thumb-size);
        background-color: var(--on-selected-active-color);
        border-radius: 100%;
      }
.has-label :is(input.obc-radio-button,.obc-radio-button input):focus-visible {
      outline: none;
    }
.obc-radio-button .label {
    padding: 0px var(--ui-components-radio-button-label-spacing);
  }
label.obc-radio-button {
    box-sizing: border-box;
  }
label.obc-radio-button {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}
label.obc-radio-button:focus {
  outline: none;
}
label.obc-radio-button.activated {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}
@media (hover:hover) {
  label.obc-radio-button:hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}
label.obc-radio-button:active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}
label.obc-radio-button:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}
label.obc-radio-button:disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}
label.obc-radio-button.disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}
label.obc-radio-button {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-active-color);

    display: flex;
    width: 100%;
    height: var(--ui-components-radio-button-touch-target-size);
    padding: 0 var(--ui-components-radio-button-padding-horizontal);
    border-radius: var(--ui-components-radio-button-border-radius);

    align-items: center;
    flex-shrink: 0;
}
label.obc-radio-button:has(input:focus-visible) {
      outline-color: var(--border-focus-color);
      outline-width: var(--global-size-spacing-border-weight-focusframe);
      outline-style: solid;
    }
label.obc-radio-button.disabled,label.obc-radio-button.disabled:hover,label.obc-radio-button.disabled:focus,label.obc-radio-button.disabled:active {
      color: var(--element-disabled-color);
      cursor: not-allowed;
    }
label.obc-radio-button.disabled .label,label.obc-radio-button.disabled:hover .label,label.obc-radio-button.disabled:focus .label,label.obc-radio-button.disabled:active .label {
      color: var(--element-disabled-color);
    }
label.obc-radio-button:has(input:checked) {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-active-font-weight);
      font-size: var(--global-typography-ui-body-active-font-size);
      line-height: var(--global-typography-ui-body-active-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }
label.obc-radio-button[disabled],label.obc-radio-button[disabled]:hover,label.obc-radio-button[disabled]:focus,label.obc-radio-button[disabled]:active {
      color: var(--element-disabled-color);
      cursor: not-allowed;
    }
`,g=n(class extends t{constructor(e){if(super(e),e.type!==r.PROPERTY&&e.type!==r.ATTRIBUTE&&e.type!==r.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!d(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===i||t===c)return t;let n=e.element,a=e.name;if(e.type===r.PROPERTY){if(t===n[a])return i}else if(e.type===r.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(a))return i}else if(e.type===r.ATTRIBUTE&&n.getAttribute(a)===t+``)return i;return m(e),t}}),_=l({ObcRadio:()=>y}),v,y=class extends o{static{v=this}constructor(...e){super(...e),this.checked=!1,this.disabled=!1,this.required=!1,this.inputId=``}static{this.stylesInjected=!1}static{this.adoptedRoots=new Set}disconnectedCallback(){super.disconnectedCallback();let e=this.getRootNode();e instanceof ShadowRoot&&v.adoptedRoots.delete(e)}connectedCallback(){super.connectedCallback(),this.injectStyles()}injectStyles(){this.injectGlobalStyles(),this.injectIntoShadowDOM()}injectGlobalStyles(){if(v.stylesInjected)return;let e=`obc-radio-global-styles`;if(document.head.querySelector(`#${e}`)){v.stylesInjected=!0;return}let t=document.createElement(`style`);t.id=e,t.textContent=this.getCSSText(),document.head.appendChild(t),v.stylesInjected=!0}injectIntoShadowDOM(){let e=this.getRootNode();if(e instanceof ShadowRoot)this.adoptStylesIntoShadowRoot(e);else if(e===document){let e=this.parentElement;for(;e;){if(e.shadowRoot){this.adoptStylesIntoShadowRoot(e.shadowRoot);break}e=e.parentElement}}}adoptStylesIntoShadowRoot(e){if(v.adoptedRoots.has(e))return;let t=document.createElement(`style`);t.textContent=this.getCSSText(),e.appendChild(t),v.adoptedRoots.add(e)}getCSSText(){return typeof h==`string`?h:h&&typeof h==`object`&&`cssText`in h?h.cssText:String(h)}createRenderRoot(){return this}onClick(){this.disabled||this.renderRoot.querySelector(`input`)?.click()}onChange(e){e.stopPropagation();let t=e.target;this.dispatchEvent(new CustomEvent(`change`,{detail:{value:t.value,checked:t.checked}}))}render(){if(this.label!==void 0){let t={"has-label":!0,"obc-radio-button":!0,disabled:this.disabled};return e`
        <label
          for=${this.inputId}
          class=${a(t)}
          @click=${this.onClick}
        >
          <input
            type="radio"
            .name=${this.name||``}
            .value=${this.value||``}
            .id=${this.inputId}
            ?checked=${g(this.checked)}
            ?disabled=${this.disabled}
            ?required=${this.required}
            @change=${this.onChange}
          />
          <span class="label">${this.label}</span>
        </label>
      `}return e`
        <input
          class="obc-radio-button"
          type="radio"
          .name=${this.name||``}
          .value=${this.value||``}
          .id=${this.inputId}
          ?checked=${g(this.checked)}
          ?disabled=${this.disabled}
          ?required=${this.required}
          @change=${this.onChange}
        />
      `}};f([s({type:String})],y.prototype,`label`,void 0),f([s({type:String})],y.prototype,`name`,void 0),f([s({type:String})],y.prototype,`value`,void 0),f([s({type:Boolean})],y.prototype,`checked`,void 0),f([s({type:Boolean})],y.prototype,`disabled`,void 0),f([s({type:Boolean})],y.prototype,`required`,void 0),f([s({type:String})],y.prototype,`inputId`,void 0),y=v=f([u(`obc-radio`)],y);export{_ as t};