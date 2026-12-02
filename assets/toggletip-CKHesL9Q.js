import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-thUkKZhw.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

*,
*::after,
*::before {
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  position: relative;
  width: 400px;
  flex-direction: column;
  align-items: center;
  border-radius: var(--ui-components-toggletip-border-radius);
  flex-shrink: 0;
  box-shadow: 0 4px 16px 0 rgba(0, 0, 0, 0.3);
}

.container {
  display: flex;
  flex-direction: column;
  border-radius: var(--ui-components-toggletip-border-radius);
  width: 100%;
  background: var(--container-background-color, #f7f7f7);
}

/* Header Styles */
.container-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top-left-radius: var(--ui-components-toggletip-border-radius);
  border-top-right-radius: var(--ui-components-toggletip-border-radius);
  padding: var(--ui-components-toggletip-header-padding-vertical-top)
    var(--ui-components-toggletip-header-padding-horizontal-right)
    var(--ui-components-toggletip-header-padding-vertical-bottom)
    var(--ui-components-toggletip-header-padding-horizontal-left);
}

.title-container {
  display: flex;
  align-items: center;
  flex: 1 0 0;
}

.leading-icon,
.trailing-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: var(--ui-components-toggletip-icon-size);
  height: var(--ui-components-toggletip-icon-size);
}

::slotted([slot="leading-icon"]),
::slotted([slot="trailing-icon"]) {
  height: 24px;
  width: 24px;
}

.container-title {
  display: flex;
  padding: 0 var(--ui-components-toggletip-label-spacing);
  justify-content: center;
  align-items: center;
}

.title {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-size: var(--global-typography-ui-overline-font-size);
  line-height: var(--global-typography-ui-overline-line-height);
  letter-spacing: var(--global-typography-ui-overline-letter-spacing);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Content Container */
.content-container {
  display: flex;
  position: relative;
  padding: var(--ui-components-toggletip-label-spacing)
    var(--ui-components-toggletip-content-padding-horizontal);
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: var(--ui-components-toggletip-content-spacing-vertical);
  align-self: stretch;
  border-radius: var(--ui-components-toggletip-border-radius);
}

.description {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  align-self: stretch;
}

/* Content Slot / Placeholder */
.content {
  width: 100%;
  position: relative;
}

/* Ensure slotted content respects container bounds */
.content ::slotted(*) {
  display: block;
}

.trailing-icon ::slotted(*),
.leading-icon ::slotted(*) {
  width: 100%;
  height: 100%;
}

/* Action Container */
.action-container {
  display: flex;
  align-items: flex-start;
  gap: var(--ui-components-toggletip-button-spacing);
  align-self: stretch;
}

.action-button {
  width: 100%;
}

/* Bottom Arrow */
.bottom-arrow {
  position: absolute;
  bottom: calc(var(--ui-components-toggletip-pointer-height) * -1 + 1px);
  left: 50%;
  transform: translateX(-50%);
  width: var(--ui-components-toggletip-pointer-width);
  height: var(--ui-components-toggletip-pointer-height);
  border-style: solid;
  border-width: var(--ui-components-toggletip-pointer-height)
    calc(var(--ui-components-toggletip-pointer-width) / 2) 0
    calc(var(--ui-components-toggletip-pointer-width) / 2);
  z-index: 1;
}

/* Variant Styles */

/* Normal variant */
.normal .container {
  background: var(--container-background-color, #f7f7f7);
}

.normal .container-header {
  background: var(--container-background-color, #f7f7f7);
}

.normal .title {
  color: var(--element-active-color, #3d3d3d);
}

.normal .leading-icon,
.normal .trailing-icon {
  color: var(--element-neutral-color, #535353);
}

.normal .content-container {
  border: 2px solid transparent;
}

.normal .bottom-arrow {
  border-color: var(--container-background-color, #f7f7f7) transparent
    transparent transparent;
}

/* Raised variant */
.raised .container {
  background: var(--element-neutral-color, #535353);
}

.raised .container-header {
  background: var(--element-neutral-color, #535353);
}

.raised .title {
  color: var(--element-active-inverted-color, #ffffff);
}

.raised .leading-icon,
.raised .trailing-icon {
  color: var(--element-active-inverted-color, #ffffff);
}

.raised .content-container {
  border: 2px solid var(--element-neutral-color, #535353);
  background-color: var(--container-background-color);
}

.raised .bottom-arrow {
  border-color: var(--element-neutral-color, #535353) transparent transparent
    transparent;
}

/* Enhanced variant */
.enhanced .container {
  background: var(--instrument-enhanced-secondary-color, #335483);
}

.enhanced .container-header {
  background: var(--instrument-enhanced-secondary-color, #335483);
}

.enhanced .title {
  color: var(--on-selected-active-color, #ffffff);
}

.enhanced .leading-icon,
.enhanced .trailing-icon {
  color: var(--on-selected-active-color, #ffffff);
}

.enhanced .content-container {
  border: 2px solid var(--instrument-enhanced-secondary-color, #335483);
  background-color: var(--container-background-color);
}

.enhanced .bottom-arrow {
  border-color: var(--instrument-enhanced-secondary-color, #335483) transparent
    transparent transparent;
}

/* Eco-feedback variant */
.eco-feedback .container {
  background: var(--instrument-starboard-primary-color, #00805f);
}

.eco-feedback .container-header {
  background: var(--instrument-starboard-primary-color, #00805f);
}

.eco-feedback .title {
  color: var(--on-selected-active-color, #ffffff);
}

.eco-feedback .leading-icon,
.eco-feedback .trailing-icon {
  color: var(--on-selected-active-color, #ffffff);
}

.eco-feedback .content-container {
  border: 2px solid var(--instrument-starboard-primary-color, #00805f);
  background-color: var(--container-background-color);
}

.eco-feedback .bottom-arrow {
  border-color: var(--instrument-starboard-primary-color, #00805f) transparent
    transparent transparent;
}

/* Caution variant */
.caution .container {
  background: var(--alert-caution-color);
}

.caution .container-header {
  background: var(--caution-enabled-background-color, #ffdb37);
}

.caution .title {
  color: var(--on-caution-active-color, #3d3d3d);
}

.caution .leading-icon,
.caution .trailing-icon {
  color: var(--on-caution-active-color, #3d3d3d);
}

.caution .content-container {
  border: var(--ui-components-toggletip-stroke-weight) solid
    var(--alert-caution-color);
  background: var(--container-background-color);
}

.caution .bottom-arrow {
  border-color: var(--caution-enabled-background-color, #ffdb37) transparent
    transparent transparent;
}

/* Warning variant */
.warning .container {
  background: var(--warning-enabled-background-color, #fe9413);
}

.warning .container-header {
  background: var(--warning-enabled-background-color, #fe9413);
}

.warning .title {
  color: var(--on-warning-active-color, #1a1a1a);
}

.warning .leading-icon,
.warning .trailing-icon {
  color: var(--on-warning-active-color, #1a1a1a);
}

.warning .content-container {
  background-color: var(--container-background-color);
  border: 2px solid var(--warning-enabled-background-color, #fe9413);
}

.warning .bottom-arrow {
  border-color: var(--warning-enabled-background-color, #fe9413) transparent
    transparent transparent;
}

/* Alarm variant */
.alarm .container {
  background: var(--alarm-enabled-background-color, #e30019);
}

.alarm .container-header {
  background: var(--alarm-enabled-background-color, #e30019);
}

.alarm .title {
  color: var(--on-alarm-active-color, #ffffff);
}

.alarm .leading-icon,
.alarm .trailing-icon {
  color: var(--on-alarm-active-color, #ffffff);
}

.alarm .content-container {
  background-color: var(--container-background-color);
  border: 2px solid var(--alarm-enabled-background-color, #e30019);
}

.alarm .bottom-arrow {
  border-color: var(--alarm-enabled-background-color, #e30019) transparent
    transparent transparent;
}
`,u=function(e){return e.normal=`normal`,e.raised=`raised`,e.enhanced=`enhanced`,e.ecoFeedback=`eco-feedback`,e.caution=`caution`,e.warning=`warning`,e.alarm=`alarm`,e}({}),d=class extends n{constructor(...e){super(...e),this.variant=`normal`,this.title=``,this.hasContent=!1,this.hasActions=!1,this.hasLeadingIcon=!1,this.hasTrailingIcon=!1,this.primaryButtonLabel=`Label`,this.secondaryButtonLabel=`Label`}handlePrimaryAction(){this.dispatchEvent(new CustomEvent(`primary-action`,{detail:{label:this.primaryButtonLabel},bubbles:!0,composed:!0}))}handleSecondaryAction(){this.dispatchEvent(new CustomEvent(`secondary-action`,{detail:{label:this.secondaryButtonLabel},bubbles:!0,composed:!0}))}renderLeadingIcon(){switch(this.variant){case`alarm`:return e`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <path
              d="M5.29694 1.72622L1.05702 9.32693C0.838739 9.71823 0.729598 9.91388 0.748108 10.0741C0.764257 10.2138 0.83853 10.3403 0.952704 10.4225C1.08357 10.5167 1.3076 10.5167 1.75567 10.5167H10.233C10.6809 10.5167 10.9049 10.5167 11.0357 10.4225C11.1499 10.3403 11.2242 10.2139 11.2404 10.0741C11.2589 9.914 11.1498 9.71837 10.9317 9.3271L6.69433 1.7264C6.46616 1.31712 6.35207 1.11247 6.20181 1.04447C6.07082 0.985194 5.92064 0.985175 5.78964 1.04442C5.63936 1.11238 5.52522 1.317 5.29694 1.72622Z"
              fill="currentColor"
            />
          </svg>
        `;case`warning`:return e`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <circle
              cx="6"
              cy="6"
              r="4.5"
              fill="currentColor"
              stroke="currentColor"
            />
          </svg>
        `;case`caution`:return e`
          <svg width="100%" height="100%" viewBox="0 0 12 12" fill="none">
            <path
              d="M2.2998 2H9.7002C9.848 2 9.92907 2.00015 9.9873 2.00488C9.98955 2.00507 9.99213 2.0047 9.99414 2.00488C9.99436 2.0072 9.9949 2.01006 9.99512 2.0127C9.99985 2.07093 10 2.152 10 2.2998V9.7002C10 9.848 9.99985 9.92907 9.99512 9.9873C9.99493 9.98958 9.99433 9.9921 9.99414 9.99414C9.9921 9.99433 9.98958 9.99493 9.9873 9.99512C9.92907 9.99985 9.848 10 9.7002 10H2.2998C2.152 10 2.07093 9.99985 2.0127 9.99512C2.01006 9.9949 2.0072 9.99436 2.00488 9.99414C2.0047 9.99213 2.00507 9.98955 2.00488 9.9873C2.00015 9.92907 2 9.848 2 9.7002V2.2998L2.00488 2.0127C2.0051 2.01009 2.00467 2.00718 2.00488 2.00488C2.00718 2.00467 2.01009 2.0051 2.0127 2.00488L2.2998 2Z"
              fill="currentColor"
              stroke="currentColor"
            />
          </svg>
        `;case`eco-feedback`:return e`
          <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none">
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M12 20C11.0667 20 10.1875 19.8542 9.3625 19.5625C8.5375 19.2708 7.78333 18.8583 7.1 18.325L5.7 19.7C5.51667 19.8833 5.28333 19.975 5 19.975C4.71667 19.975 4.48333 19.8833 4.3 19.7C4.11667 19.5167 4.025 19.2833 4.025 19C4.025 18.7167 4.11667 18.4833 4.3 18.3L5.675 16.925C5.14167 16.2417 4.72917 15.4833 4.4375 14.65C4.14583 13.8167 4 12.9333 4 12C4 9.76667 4.775 7.875 6.325 6.325C7.875 4.775 9.76667 4 12 4H20V12C20 14.2333 19.225 16.125 17.675 17.675C16.125 19.225 14.2333 20 12 20ZM16.25 16.25C15.0833 17.4167 13.6667 18 12 18C11.35 18 10.7292 17.9042 10.1375 17.7125C9.54583 17.5208 9.00833 17.25 8.525 16.9L13.7 11.725C13.9 11.525 14 11.2875 14 11.0125C14 10.7375 13.9 10.5 13.7 10.3C13.5167 10.1167 13.2833 10.025 13 10.025C12.7167 10.025 12.4833 10.1167 12.3 10.3L7.125 15.475C6.775 14.9917 6.5 14.4542 6.3 13.8625C6.1 13.2708 6 12.65 6 12C6 10.3333 6.58333 8.91667 7.75 7.75C8.91667 6.58333 10.3333 6 12 6H18V12C18 13.6667 17.4167 15.0833 16.25 16.25Z"
              fill="currentColor"
            />
          </svg>
        `;default:return e`<slot name="leading-icon"></slot>`}}render(){let n=this.customWidth?`width: ${this.customWidth}px`:``;return e`
      <div
        class=${t({wrapper:!0,[this.variant]:!0})}
        style=${n}
      >
        <div class="container">
          ${this.title.length>0?e`
                  <div class="container-header">
                    <div class="title-container">
                      ${this.hasLeadingIcon?e`
                              <div class="leading-icon">
                                ${this.renderLeadingIcon()}
                              </div>
                            `:``}
                      <div class="container-title">
                        <div class="title">${this.title}</div>
                      </div>
                    </div>
                    ${this.hasTrailingIcon?e`
                            <div class="trailing-icon">
                              <slot name="trailing-icon"></slot>
                            </div>
                          `:``}
                  </div>
                `:i}

          <div class="content-container">
            ${this.description===void 0?i:e` <div class="description">${this.description}</div> `}
            ${this.hasContent?e`
                    <div class="content">
                      <slot name="content"> </slot>
                    </div>
                  `:i}
            ${this.hasActions?e`
                    <div class="action-container">
                      <div class="action-button">
                        <obc-button
                          ?fullWidth=${!0}
                          @click=${this.handlePrimaryAction}
                          >${this.primaryButtonLabel}</obc-button
                        >
                      </div>
                      <div class="action-button">
                        <obc-button
                          ?fullWidth=${!0}
                          @click=${this.handleSecondaryAction}
                          >${this.secondaryButtonLabel}</obc-button
                        >
                      </div>
                    </div>
                  `:i}
          </div>
        </div>

        <div class="bottom-arrow"></div>
      </div>
    `}static{this.styles=o(l)}};s([r({type:String})],d.prototype,`variant`,void 0),s([r({type:String})],d.prototype,`title`,void 0),s([r({type:String})],d.prototype,`description`,void 0),s([r({type:Boolean})],d.prototype,`hasContent`,void 0),s([r({type:Boolean})],d.prototype,`hasActions`,void 0),s([r({type:Boolean})],d.prototype,`hasLeadingIcon`,void 0),s([r({type:Boolean})],d.prototype,`hasTrailingIcon`,void 0),s([r({type:Number})],d.prototype,`customWidth`,void 0),s([r({type:String})],d.prototype,`primaryButtonLabel`,void 0),s([r({type:String})],d.prototype,`secondaryButtonLabel`,void 0),d=s([a(`obc-toggletip`)],d);export{d as ObcToggletip,u as ToggletipVariant};