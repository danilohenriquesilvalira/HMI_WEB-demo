import{$r as e,Jr as t,Tr as n,Xr as r,Yr as i,Zr as a,ii as o,ni as s,ri as c,ti as l}from"./index-BEPnIv44.js";import"./icon-check-google-o6j2Fbjq.js";import"./icon-check-mixed-Db1sdHyA.js";import{n as u}from"./checkbox-DSdsWiQK.js";var d=l`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  max-width: 669px;
}

:host([data-group-item-not-first]) .content-container {
  border-top-width: 0;
}

:host([data-group-item-before-focused]) .content-container {
  border-bottom-width: 0;
}

:host([data-group-item-not-first][data-group-item-focused]) .content-container {
  border-top-width: 1px;
}

:host([data-group-item-focused]) .wrapper {
  z-index: 1;
}

.wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  --obc-form-item-border-radius: 0px;
}

.wrapper .content-container {
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    height: 100%;
    overflow: hidden;
    padding-inline-start: var(
      --global-size-spacing-list-item-padding-horizontal
    );
    padding-inline-end: var(--global-size-spacing-icon-icon-size-regular);
    gap: var(--global-size-spacing-list-item-padding-horizontal);
    background: var(
      --obc-form-item-bg-color,
      var(--flat-enabled-background-color)
    );
    border: 1px solid
      var(
        --obc-form-item-border-color-default,
        var(--flat-enabled-border-color)
      );
    border-radius: var(
        --obc-form-item-border-radius-top-left,
        var(--obc-form-item-border-radius)
      )
      var(
        --obc-form-item-border-radius-top-right,
        var(--obc-form-item-border-radius)
      )
      var(
        --obc-form-item-border-radius-bottom-right,
        var(--obc-form-item-border-radius)
      )
      var(
        --obc-form-item-border-radius-bottom-left,
        var(--obc-form-item-border-radius)
      );
  }

.type-inactive :is(.wrapper .content-container) {
      padding-inline: 0;
    }

.type-enabled-action-first :is(.wrapper .content-container) {
      gap: var(--global-size-spacing-target-padding);
    }

.type-enabled-action-last :is(.wrapper .content-container) {
      padding-inline-end: var(--global-size-spacing-target-padding);
    }

:host(:hover):not([disabled]) :is(.wrapper .content-container) {
      background: var(--flat-hover-background-color);
      border-color: var(--border-outline-color);
    }

:host(:focus-within):not([disabled]) :is(.wrapper .content-container) {
      background: var(--flat-focused-background-color);
      border-color: var(--flat-focused-border-color);
      border-width: var(--global-size-spacing-border-weight-focusframe, 2px);
    }

:host(:active):not([disabled]) :is(.wrapper .content-container) {
      background: var(--flat-pressed-background-color);
      border-color: var(--border-outline-color);
    }

:host([disabled]) :is(.wrapper .content-container),.type-inactive :is(.wrapper .content-container),.basic-state-disabled :is(.wrapper .content-container) {
      background: var(--flat-disabled-background-color);
      border-color: var(--normal-disabled-border-color);
      border-width: 0;
    }

.basic-state-amplified :is(.wrapper .content-container) {
      background: var(--amplified-enabled-background-color);
    }

.wrapper.has-shader .shader-container {
      position: absolute;
      inset: 0;
      pointer-events: none;
      border-radius: inherit;
      z-index: 0;
    }

.wrapper.has-shader .shader {
      position: absolute;
      inset: 0;
      border-radius: inherit;
    }

.wrapper.has-shader .divider {
      position: absolute;
      inset-inline-start: 0;
      inset-inline-end: 0;
      bottom: 0;
      height: 1px;
      display: var(--obc-form-item-divider-display, block);
      background: var(--border-divider-color);
    }

:host(:hover):not([disabled]) .wrapper.has-shader .divider,:host(:focus-within):not([disabled]) .wrapper.has-shader .divider,:host(:active):not([disabled]) .wrapper.has-shader .divider,:host([disabled]) .wrapper.has-shader .divider,.wrapper.type-inactive.has-shader .divider,.wrapper.basic-state-disabled.has-shader .divider {
    display: none;
  }

.wrapper.has-error .content-container {
      border-color: var(--alert-error-outline-color);
    }

.wrapper.has-error .divider {
      display: none;
    }

.wrapper .leading,.wrapper .trailing {
    position: relative;
    z-index: 1;
    display: inline-flex;
    align-items: center;
    gap: var(--ui-components-checkbox-label-spacing);
  }

.type-enabled-action-first :is(.wrapper .leading) {
      gap: var(--global-size-spacing-list-item-item-spacing);
    }

.type-enabled-action-first.has-icon :is(.wrapper .leading) {
      margin-inline-end: var(--global-size-spacing-list-item-item-spacing);
    }

.type-enabled-action-last :is(.wrapper .trailing) {
      margin-inline-start: calc(
        var(--global-size-spacing-list-item-item-spacing) * -1
      );
    }

.wrapper .text {
    position: relative;
    z-index: 1;
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    letter-spacing: -0.1px;
  }

.type-view :is(.wrapper .text),.type-filled-status-first :is(.wrapper .text),.type-filled-status-last :is(.wrapper .text) {
      color: var(--on-flat-neutral-color);
    }

.type-enabled-action-first :is(.wrapper .text),.type-enabled-action-last :is(.wrapper .text) {
      color: var(--on-flat-active-color);
    }

.type-inactive :is(.wrapper .text) {
      color: var(--element-inactive-color);
    }

.wrapper .icon {
    width: 24px;
    height: 24px;
    flex: 0 0 24px;
  }

.wrapper ::slotted([slot="icon"]) {
    display: block;
    width: 24px;
    height: 24px;
  }

.wrapper .status {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    color: var(--element-active-color);
  }

:is(.wrapper .status) obi-check-google,:is(.wrapper .status) obi-check-mixed {
      width: 100%;
      height: 100%;
    }

.wrapper .action {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    min-height: var(--ui-components-checkbox-touch-target-size);
    flex: 0 0 var(--ui-components-checkbox-touch-target-size);
    order: 1;
  }

.wrapper .error-text {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;

    margin: var(--global-size-spacing-target-padding) 0 0
      var(--global-size-spacing-nav-item-and-menus-padding-horizontal-list-item);
    color: var(--alert-error-outline-color);
  }
`,f=function(e){return e.View=`view`,e.EnabledActionFirst=`enabled-action-first`,e.FilledStatusFirst=`filled-status-first`,e.EnabledActionLast=`enabled-action-last`,e.FilledStatusLast=`filled-status-last`,e.Inactive=`inactive`,e}({}),p=function(e){return e.Enabled=`enabled`,e.Disabled=`disabled`,e.Amplified=`amplified`,e}({}),m=function(e){return e.Check=`check`,e.Dash=`dash`,e}({}),h=class extends r{constructor(...e){super(...e),this.type=`view`,this.itemId=``,this.hasError=!1,this.errorText=``,this.hasIcon=!1,this.basicState=`enabled`,this.hasShader=!1,this.disabled=!1,this.statusIcon=`check`,this.actionChecked=!1,this.handleActionChange=e=>{let{status:t,disabled:n}=e.detail;this.actionChecked=t===u.checked;let r=this.itemId.trim()||this.id.trim()||null;this.dispatchEvent(new CustomEvent(`action-change`,{detail:{itemId:r,status:t,disabled:n},bubbles:!0,composed:!0}))}}static{this.styles=s(d)}get isActionType(){return this.type===`enabled-action-first`||this.type===`enabled-action-last`}get hasBuiltInShader(){return this.type===`enabled-action-first`||this.type===`filled-status-first`||this.type===`enabled-action-last`||this.type===`filled-status-last`}get supportsShaderToggle(){return this.type===`view`||this.type===`inactive`}get resolvedBasicState(){switch(this.basicState){case`disabled`:return`disabled`;case`amplified`:return`amplified`;default:return`enabled`}}get actionDisabled(){return this.disabled||this.type===`inactive`||this.resolvedBasicState===`disabled`}renderIcon(){return this.hasIcon?e`
      <div class="icon" part="icon">
        <slot name="icon"></slot>
      </div>
    `:a}renderAction(){let t=this.textContent?.replace(/\s+/g,` `).trim()||`Select item`;return e`
      <div class="action" part="action">
        <obc-checkbox
          .status=${this.actionChecked?u.checked:u.unchecked}
          .disabled=${this.actionDisabled}
          aria-label=${t}
          @change=${this.handleActionChange}
        ></obc-checkbox>
      </div>
    `}renderStatus(){let t=this.statusIcon===`dash`?e`<obi-check-mixed></obi-check-mixed>`:e`<obi-check-google></obi-check-google>`;return e` <div class="status" part="status">${t}</div> `}renderLeading(){let t=[];this.type===`enabled-action-first`&&t.push(this.renderAction()),this.type===`filled-status-first`&&t.push(this.renderStatus()),t.push(this.renderIcon());let n=t.filter(e=>e!==a);return n.length===0?a:e` <div class="leading" part="leading">${n}</div> `}renderTrailing(){return this.type===`enabled-action-last`?e`
        <div class="trailing" part="trailing">${this.renderAction()}</div>
      `:this.type===`filled-status-last`?e`
        <div class="trailing" part="trailing">${this.renderStatus()}</div>
      `:a}render(){let t=this.hasBuiltInShader||this.supportsShaderToggle&&this.hasShader,r={wrapper:!0,[`basic-state-${this.resolvedBasicState}`]:!0,[`type-${this.type}`]:!0,"has-error":this.isActionType&&this.hasError,"has-icon":this.hasIcon,"has-shader":t};return e`
      <div class=${n(r)} part="wrapper">
        <div class="content-container" part="content-container">
          ${t?e`
                  <div class="shader-container" part="shader-container">
                    <div class="shader" part="shader"></div>
                    <div class="divider" part="divider"></div>
                  </div>
                `:a}
          ${this.renderLeading()}
          <div class="text" part="text">
            <slot></slot>
          </div>
          ${this.renderTrailing()}
        </div>
        ${this.isActionType&&this.hasError&&this.errorText.trim()!==``?e`<div class="error-text" part="error-text">
                ${this.errorText.trim()}
              </div>`:a}
      </div>
    `}};c([i({type:String})],h.prototype,`type`,void 0),c([i({type:String,attribute:`item-id`})],h.prototype,`itemId`,void 0),c([i({type:Boolean,reflect:!0,attribute:`has-error`})],h.prototype,`hasError`,void 0),c([i({type:String,attribute:`error-text`})],h.prototype,`errorText`,void 0),c([i({type:Boolean,attribute:`has-icon`})],h.prototype,`hasIcon`,void 0),c([i({type:String,attribute:`basic-state`})],h.prototype,`basicState`,void 0),c([i({type:Boolean,reflect:!0,attribute:`has-shader`})],h.prototype,`hasShader`,void 0),c([i({type:Boolean,reflect:!0})],h.prototype,`disabled`,void 0),c([i({type:String,attribute:`status-icon`})],h.prototype,`statusIcon`,void 0),c([t()],h.prototype,`actionChecked`,void 0),h=c([o(`obc-form-item`)],h);export{h as ObcFormItem,p as ObcFormItemBasicState,m as ObcFormItemStatusIcon,f as ObcFormItemType};