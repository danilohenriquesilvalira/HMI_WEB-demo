import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-thUkKZhw.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  max-width: 673px;
  --obc-form-group-border-radius: 12px;
}

.wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 4px;
}

.wrapper .title-container {
    display: flex;
    flex-direction: column;
  }

.wrapper .subtitle {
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

.type-inactive :is(.wrapper .subtitle) {
      color: var(--element-inactive-color);
    }

.wrapper .text {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;

    color: var(--element-neutral-color);
  }

.wrapper .content-container {
    border-radius: var(--obc-form-group-border-radius);
    display: flex;
    flex-direction: column;
    gap: 0;
    background: transparent;
  }

.type-enabled-action-first :is(.wrapper .content-container),.type-enabled-action-last :is(.wrapper .content-container) {
      background: var(--indent-enabled-background-color);
    }

:is(.wrapper .content-container) ::slotted(obc-form-item) {
      width: 100%;
      max-width: 100%;
      --obc-form-item-border-radius: 0px;
      --obc-form-item-border-color-default: var(--border-divider-color);
      --obc-form-item-divider-display: none;
    }

.type-enabled-action-first :is(.wrapper .content-container) ::slotted(obc-form-item),.type-enabled-action-last :is(.wrapper .content-container) ::slotted(obc-form-item) {
      --obc-form-item-bg-color: var(--container-global-color);
    }

:is(.wrapper .content-container) ::slotted(obc-form-item[data-group-item-first]) {
      --obc-form-item-border-radius-top-left: var(
        --obc-form-group-border-radius
      );
      --obc-form-item-border-radius-top-right: var(
        --obc-form-group-border-radius
      );
    }

:is(.wrapper .content-container) ::slotted(obc-form-item[data-last-group-item]) {
      --obc-form-item-border-radius-bottom-right: var(
        --obc-form-group-border-radius
      );
      --obc-form-item-border-radius-bottom-left: var(
        --obc-form-group-border-radius
      );
    }
`,l=function(e){return e.View=`view`,e.EnabledActionFirst=`enabled-action-first`,e.FilledStatusFirst=`filled-status-first`,e.EnabledActionLast=`enabled-action-last`,e.FilledStatusLast=`filled-status-last`,e.Inactive=`inactive`,e}({}),u=class extends n{constructor(...e){super(...e),this.type=`view`,this.handleSlotChange=()=>{this.syncLastItemMarker()},this.handleFocusIn=()=>{this.syncFocusedItemMarker()},this.handleFocusOut=()=>{requestAnimationFrame(()=>{this.syncFocusedItemMarker()})},this.handleItemActionChange=e=>{e.stopPropagation(),this.dispatchEvent(new CustomEvent(`action-change`,{detail:e.detail,bubbles:!0,composed:!0}))}}static{this.styles=a(c)}firstUpdated(){this.syncLastItemMarker()}getSlottedItems(){return Array.from(this.renderRoot.querySelectorAll(`slot`)).flatMap(e=>e.assignedElements({flatten:!0}).filter(e=>e instanceof HTMLElement&&e.tagName===`OBC-FORM-ITEM`))}syncLastItemMarker(){this.querySelectorAll(`obc-form-item`).forEach(e=>{e.removeAttribute(`data-last-group-item`),e.removeAttribute(`data-group-item-first`),e.removeAttribute(`data-group-item-not-first`),e.removeAttribute(`data-group-item-focused`),e.removeAttribute(`data-group-item-before-focused`)});let e=this.getSlottedItems();e.forEach((e,t)=>{t===0?e.setAttribute(`data-group-item-first`,``):e.setAttribute(`data-group-item-not-first`,``)});let t=e.length>0?e[e.length-1]:void 0;t&&t.setAttribute(`data-last-group-item`,``),this.syncFocusedItemMarker(e)}syncFocusedItemMarker(e=this.getSlottedItems()){e.forEach(e=>{e.removeAttribute(`data-group-item-focused`),e.removeAttribute(`data-group-item-before-focused`)});let t=e.find(e=>e.matches(`:focus-within`));if(!t)return;t.setAttribute(`data-group-item-focused`,``);let n=e.indexOf(t);n>0&&e[n-1].setAttribute(`data-group-item-before-focused`,``)}renderTitleContainer(){return e`
      <div class="title-container" part="title-container">
        <div class="subtitle" part="subtitle">
          <slot name="subtitle"></slot>
        </div>
        <div class="text" part="text">
          <slot name="text"></slot>
        </div>
      </div>
    `}render(){let n={wrapper:!0,[`type-${this.type}`]:!0};return e`
      <div class=${t(n)} part="wrapper">
        ${this.renderTitleContainer()}
        <div
          class="content-container"
          part="content-container"
          @action-change=${this.handleItemActionChange}
          @focusin=${this.handleFocusIn}
          @focusout=${this.handleFocusOut}
        >
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};o([r({type:String})],u.prototype,`type`,void 0),u=o([i(`obc-form-group`)],u);export{u as ObcFormGroup,l as ObcFormGroupType};