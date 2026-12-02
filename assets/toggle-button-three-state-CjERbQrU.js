import{$r as e,Xr as t,Yn as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-BEPnIv44.js";import"./icon-check-google-o6j2Fbjq.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-flex;
  isolation: isolate;
}

obc-toggle-button-group {
  width: fit-content;
}

obc-toggle-button-option::part(icon) {
    display: flex;
    align-items: center;
    justify-content: center;
  }

obc-toggle-button-option.success {
    --selected-enabled-background-color: var(--alert-success-color);
    --selected-enabled-border-color: var(--alert-success-outline-color);
    --selected-hover-background-color: var(--alert-success-color);
    --selected-hover-border-color: var(--alert-success-outline-color);
    --selected-pressed-background-color: var(--alert-success-color);
    --selected-pressed-border-color: var(--alert-success-outline-color);
    --selected-focused-background-color: var(--alert-success-color);
    --selected-focused-border-color: var(--alert-success-outline-color);
  }

obc-toggle-button-option.error {
    --selected-enabled-background-color: var(--alert-error-color);
    --selected-enabled-border-color: var(--alert-error-outline-color);
    --selected-hover-background-color: var(--alert-error-color);
    --selected-hover-border-color: var(--alert-error-outline-color);
    --selected-pressed-background-color: var(--alert-error-color);
    --selected-pressed-border-color: var(--alert-error-outline-color);
    --selected-focused-background-color: var(--alert-error-color);
    --selected-focused-border-color: var(--alert-error-outline-color);
  }

obc-toggle-button-option.neutral {
    --selected-enabled-background-color: var(--element-active-inverted-color);
    --selected-enabled-border-color: var(--normal-enabled-border-color);
    --selected-hover-background-color: var(--element-active-inverted-color);
    --selected-hover-border-color: var(--normal-enabled-border-color);
    --selected-pressed-background-color: var(--element-active-inverted-color);
    --selected-pressed-border-color: var(--normal-enabled-border-color);
    --selected-focused-background-color: var(--element-active-inverted-color);
    --selected-focused-border-color: var(--normal-enabled-border-color);
  }

obc-toggle-button-option .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--on-normal-neutral-color);
  }
`,l=function(e){return e.noInput=`no-input`,e.success=`success`,e.error=`error`,e}({}),u=class extends t{constructor(...e){super(...e),this.state=`no-input`,this.disabled=!1}updateState(e){this.disabled||this.state===e||(this.state=e,this.dispatchEvent(new CustomEvent(`change`,{detail:{state:this.state}})))}isValidState(e){return Object.values(l).includes(e)}handleValueChange(e){if(this.disabled)return;let t=e.detail.value;this.isValidState(t)&&this.updateState(t)}render(){return e`
      <obc-toggle-button-group
        .value=${this.state}
        .type=${n.icon}
        ?disabled=${this.disabled}
        hugText
        aria-label="Three state toggle"
        @value=${this.handleValueChange}
      >
        <obc-toggle-button-option
          class="segment error"
          .value=${`error`}
          aria-label="Error"
        >
          <obi-close-google slot="icon"></obi-close-google>
        </obc-toggle-button-option>
        <obc-toggle-button-option
          class="segment neutral"
          .value=${`no-input`}
          aria-label="No input"
        >
          <span class="dot" slot="icon" aria-hidden="true"></span>
        </obc-toggle-button-option>
        <obc-toggle-button-option
          class="segment success"
          .value=${`success`}
          aria-label="Success"
        >
          <obi-check-google slot="icon"></obi-check-google>
        </obc-toggle-button-option>
      </obc-toggle-button-group>
    `}static{this.styles=a(c)}};o([r({type:String})],u.prototype,`state`,void 0),o([r({type:Boolean,reflect:!0})],u.prototype,`disabled`,void 0),u=o([i(`obc-toggle-button-three-state`)],u);export{u as ObcToggleButtonThreeState,l as ObcToggleButtonThreeStateValue};