import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-CmsU_36H.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  width: 100%;
}

.wrapper {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--global-size-spacing-touch-target-min);
  min-height: var(--global-size-spacing-touch-target-min);
  max-height: var(--global-size-spacing-touch-target-min);
  width: 100%;
  padding: var(--global-size-spacing-list-item-padding-vertical)
    var(--global-size-spacing-list-item-padding-horizontal)
    var(--global-size-spacing-list-item-padding-vertical)
    calc(
      var(--global-size-spacing-list-item-padding-horizontal) +
        var(--global-size-spacing-list-item-item-spacing)
    );
  gap: var(--global-size-spacing-list-item-item-spacing);
  border-bottom: 1px solid var(--border-outline-color);
}

.wrapper .left {
    display: flex;
    align-items: center;
    gap: var(--global-size-spacing-list-item-item-spacing);
    min-width: 0;
    flex: 1 1 auto;
  }

.wrapper .icon {
    width: var(--global-size-spacing-visual-target-min);
    height: var(--global-size-spacing-visual-target-min);
    flex: 0 0 var(--global-size-spacing-visual-target-min);
    color: var(--element-neutral-color);
  }

.wrapper ::slotted([slot="icon"]) {
    display: block;
    width: var(--global-size-spacing-visual-target-min);
    height: var(--global-size-spacing-visual-target-min);
  }

.wrapper .text {
    display: flex;
    align-items: center;
    gap: var(--global-size-spacing-list-item-item-spacing);
    min-width: 0;
  }

.wrapper .title {
    font-family: var(--global-typography-font-family);
    font-weight: var(--font-weight-bold);
    font-size: var(--global-typography-ui-title-font-size);
    line-height: var(--global-typography-ui-title-line-height);
    letter-spacing: var(--global-typography-ui-title-letter-spacing);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;

    color: var(--element-active-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

.wrapper .label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;

    color: var(--element-neutral-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

.wrapper .actions {
    display: flex;
    align-items: center;
    flex: 0 0 auto;
  }

.wrapper ::slotted([slot="actions"]) {
    display: block;
    color: var(--on-flat-neutral-color);
  }

.wrapper.state-inactive .icon,.wrapper.state-inactive .title,.wrapper.state-inactive .label {
      color: var(--element-inactive-color);
    }

.wrapper.state-inactive ::slotted([slot="actions"]) {
      color: var(--element-inactive-color);
      --on-flat-neutral-color: var(--element-inactive-color);
    }
`,l=function(e){return e.Enabled=`enabled`,e.Inactive=`inactive`,e}({}),u=class extends n{constructor(...e){super(...e),this.state=`enabled`,this.titleValue=``,this.label=``,this.boundActionElements=new Set,this.syncActionElementListeners=()=>{for(let e of this.boundActionElements)e.removeEventListener(`click`,this.handleAssignedActionClick);this.boundActionElements.clear();for(let e of this.resolvedActionElements)e.addEventListener(`click`,this.handleAssignedActionClick),this.boundActionElements.add(e)},this.handleAssignedActionClick=e=>{if(this.isInactive)return;let t=e.currentTarget;if(!(t instanceof HTMLElement))return;let n=this.resolvedActionElements.indexOf(t);n!==-1&&this.dispatchAction(n+1)}}static{this.styles=a(c)}get isInactive(){return this.state.toLowerCase()===`inactive`}get resolvedActionElements(){let e=this.renderRoot.querySelector(`slot[name="actions"]`);return e?e.assignedElements({flatten:!0}).filter(e=>e instanceof HTMLElement):[]}dispatchAction(e){this.dispatchEvent(new CustomEvent(`action-click`,{detail:{action:e},bubbles:!0,composed:!0}))}disconnectedCallback(){super.disconnectedCallback();for(let e of this.boundActionElements)e.removeEventListener(`click`,this.handleAssignedActionClick);this.boundActionElements.clear()}render(){let n={wrapper:!0,[`state-${this.state}`]:!0};return e`
      <div class=${t(n)} part="wrapper">
        <div class="left" part="left">
          <div class="icon" part="icon">
            <slot name="icon"></slot>
          </div>
          <div class="text" part="text">
            <span class="title" part="title">
              <slot name="title">${this.titleValue}</slot>
            </span>
            <span class="label" part="label">
              <slot name="label">${this.label}</slot>
            </span>
          </div>
        </div>
        <div class="actions" part="actions">
          <slot
            name="actions"
            @slotchange=${this.syncActionElementListeners}
          ></slot>
        </div>
      </div>
    `}};o([r({type:String})],u.prototype,`state`,void 0),o([r({type:String,attribute:`title-value`})],u.prototype,`titleValue`,void 0),o([r({type:String})],u.prototype,`label`,void 0),u=o([i(`obc-title-container`)],u);export{u as ObcTitleContainer,l as ObcTitleContainerState};