import{$r as e,Xr as t,Yr as n,Zr as r,ii as i,mr as a,ni as o,qn as s,ri as c,ti as l}from"./index-CmsU_36H.js";import"./icon-down-iec-De_7FLa4.js";import"./icon-up-iec-D6a6mjrR.js";import{t as u}from"./focus-CeAptUEL.js";var d=l`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
}

.wrapper {
  display: flex;
  flex-direction: column;
}

.wrapper .display {
    display: flex;
  }

.wrapper .field-wrapper {
    display: flex;
    min-width: 0;
    width: 100px;
    max-width: 100%;
    flex: 1;
  }

:is(.wrapper .field-wrapper) obc-number-input-field {
      display: block;
      min-width: 0;
      width: 100%;
    }

.wrapper .helper-text {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    text-align: center;
    margin-top: calc(
      -1 * var(--ui-components-input-fields-text-input-field-label-spacing)
    );
    color: var(--element-neutral-color);
  }

:host([disabled]) .helper-text {
  color: var(--element-disabled-color);
}
`,f=function(e){return e.upDown=`up-down`,e.leftRight=`left-right`,e.plusMinus=`plus-minus`,e}({}),p=class extends t{constructor(...e){super(...e),this.type=`plus-minus`,this.disabled=!1,this.value=1,this.stepUp=1,this.stepDown=1,this.unit=``,this.helperText=``,this.placeholder=``,this.readonly=!1,this.decrementLabel=`Decrease`,this.incrementLabel=`Increase`}get downDisabled(){return this.disabled||this.readonly||this.value==null||this.value<=(this.min??-1/0)}get upDisabled(){return this.disabled||this.readonly||this.value==null||this.value>=(this.max??1/0)}connectedCallback(){super.connectedCallback(),this.syncDisabledAccessibility()}updated(e){e.has(`disabled`)&&this.syncDisabledAccessibility()}syncDisabledAccessibility(){this.disabled?this.setAttribute(`aria-disabled`,`true`):this.removeAttribute(`aria-disabled`)}clamp(e){return a(e,this.min??-1/0,this.max??1/0)}normalizedStep(e){return!Number.isFinite(e)||e<=0?1:e}get leftIcon(){return this.type===`up-down`?e`<obi-chevron-down-google></obi-chevron-down-google>`:this.type===`left-right`?e`<obi-chevron-left-google></obi-chevron-left-google>`:e`<obi-down-iec></obi-down-iec>`}get rightIcon(){return this.type===`up-down`?e`<obi-chevron-up-google></obi-chevron-up-google>`:this.type===`left-right`?e`<obi-chevron-right-google></obi-chevron-right-google>`:e`<obi-up-iec></obi-up-iec>`}render(){let t=!!this.helperText;return e`
      <div class="wrapper" @keydown=${this.handleKeydown}>
        <div class="display">
          <obc-icon-button
            cornerleft
            .showDivider=${!1}
            aria-label=${this.decrementLabel}
            ?disabled=${this.downDisabled}
            @click=${()=>this.down()}
          >
            ${this.leftIcon}
          </obc-icon-button>
          <div class="field-wrapper">
            <obc-number-input-field
              squared
              .value=${this.value==null?NaN:Number(this.value)}
              .unit=${this.unit}
              .placeholder=${this.placeholder}
              .textAlign=${s.Center}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              @input=${this.onNumberFieldInput}
            ></obc-number-input-field>
          </div>
          <obc-icon-button
            cornerright
            .showDivider=${!1}
            aria-label=${this.incrementLabel}
            ?disabled=${this.upDisabled}
            @click=${()=>this.up()}
          >
            ${this.rightIcon}
          </obc-icon-button>
        </div>
        ${t?e`<div class="helper-text">${this.helperText}</div>`:r}
      </div>
    `}onNumberFieldInput(e){let t=e.target.value;if(this.dispatchEvent(new CustomEvent(`input`,{detail:{value:t},bubbles:!0,composed:!0})),t.trim()===``)return;let n=Number(t);if(!Number.isFinite(n))return;let r=this.value;this.value=n,r!==this.value&&this.dispatchChange(this.value)}handleKeydown(e){if(e.altKey||e.ctrlKey||e.metaKey)return;let t=e.composedPath().some(e=>e instanceof HTMLInputElement);switch(e.key){case`ArrowUp`:e.preventDefault(),this.up();break;case`ArrowDown`:e.preventDefault(),this.down();break;case`Home`:if(t)return;e.preventDefault(),this.toBound(this.min);break;case`End`:if(t)return;e.preventDefault(),this.toBound(this.max);break;default:return}this.keepFocusInside()}async keepFocusInside(){await this.updateComplete;let e=this.shadowRoot.activeElement;if(e&&!e.hasAttribute(`disabled`))return;let t=u(this.shadowRoot);(t.find(e=>e instanceof HTMLInputElement)??t[0])?.focus()}toBound(e){e===void 0||this.disabled||this.readonly||this.value==null||this.value===e||(this.value=e,this.dispatchChange(e))}dispatchChange(e){this.dispatchEvent(new CustomEvent(`change`,{detail:{value:e},bubbles:!0,composed:!0}))}down(){if(this.downDisabled)return;let e=this.value,t=this.clamp(e-this.normalizedStep(this.stepDown));this.value=t,this.dispatchEvent(new CustomEvent(`down`,{detail:{value:t},bubbles:!0,composed:!0})),this.dispatchChange(t)}up(){if(this.upDisabled)return;let e=this.value,t=this.clamp(e+this.normalizedStep(this.stepUp));this.value=t,this.dispatchEvent(new CustomEvent(`up`,{detail:{value:t},bubbles:!0,composed:!0})),this.dispatchChange(t)}static{this.styles=o(d)}};c([n({type:String})],p.prototype,`type`,void 0),c([n({type:Boolean,reflect:!0})],p.prototype,`disabled`,void 0),c([n({type:Number})],p.prototype,`value`,void 0),c([n({type:Number})],p.prototype,`min`,void 0),c([n({type:Number})],p.prototype,`max`,void 0),c([n({type:Number})],p.prototype,`stepUp`,void 0),c([n({type:Number})],p.prototype,`stepDown`,void 0),c([n({type:String})],p.prototype,`unit`,void 0),c([n({type:String})],p.prototype,`helperText`,void 0),c([n({type:String})],p.prototype,`placeholder`,void 0),c([n({type:Boolean})],p.prototype,`readonly`,void 0),c([n({type:String})],p.prototype,`decrementLabel`,void 0),c([n({type:String})],p.prototype,`incrementLabel`,void 0),p=c([i(`obc-stepper-box`)],p);export{p as ObcStepperBox,f as ObcStepperBoxType};