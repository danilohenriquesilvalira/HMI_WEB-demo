import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-CmsU_36H.js";import"./icon-placeholder-SEixYv1x.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  display: inline-flex;
  position: relative;
  height: var(--ui-components-tooltip-size);
  padding: 0 var(--ui-components-tooltip-padding-vertical);
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  border-radius: var(--ui-components-tooltip-border-radius);
  background: var(--container-background-color);
  box-shadow: var(--shadow-floating-x) var(--shadow-floating-y)
    var(--shadow-floating-blur) var(--shadow-raised-spread)
    var(--shadow-floating-color);
}

.icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--ui-components-tooltip-icon-size);
  height: var(--ui-components-tooltip-icon-size);
  color: var(--on-normal-neutral-color);
  flex-shrink: 0;
}

::slotted([slot="icon"]) {
  width: 100%;
  height: 100%;
}

.label-container {
  display: flex;
  padding: 0 var(--ui-components-tooltip-label-spacing);
  justify-content: center;
  align-items: center;
}

.label-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-normal-active-color);
  white-space: nowrap;
}

.wrapper.icon {
  display: flex;
  width: var(--ui-components-tooltip-size);
  height: var(--ui-components-tooltip-size);
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  border-radius: var(--ui-components-tooltip-border-radius);
  background: var(--container-background-color);
  box-shadow: var(--shadow-floating-x) var(--shadow-floating-y)
    var(--shadow-floating-blur) var(--shadow-raised-spread)
    var(--shadow-floating-color);
  padding: 0;
}

.wrapper.normal {
  background: var(--container-background-color);
}

.wrapper.enhanced {
  background: var(--instrument-enhanced-secondary-color);
}

.wrapper.eco {
  background: var(--instrument-starboard-primary-color);
}

.wrapper.raised {
  background: var(--raised-enabled-background-color);
}

.wrapper.caution {
  background: var(--alert-caution-color);
}

.wrapper.warning {
  background: var(--alert-warning-color);
}

.wrapper.alarm {
  background: var(--alert-alarm-color);
}

.wrapper.normal .icon-container {
  color: var(--on-normal-neutral-color);
}

.wrapper.normal .label-text {
  color: var(--on-normal-active-color);
}

.wrapper.enhanced .icon-container,
.wrapper.enhanced .label-text {
  color: var(--on-selected-active-color);
}

.wrapper.eco .icon-container,
.wrapper.eco .label-text {
  color: var(--on-selected-active-color);
}

.wrapper.raised .icon-container {
  color: var(--on-raised-neutral-color);
}

.wrapper.raised .label-text {
  color: var(--on-raised-active-color);
}

.wrapper.caution .icon-container,
.wrapper.caution .label-text {
  color: var(--on-caution-color);
}

.wrapper.warning .icon-container,
.wrapper.warning .label-text {
  color: var(--on-warning-color);
}

.wrapper.alarm .icon-container,
.wrapper.alarm .label-text {
  color: var(--on-alarm-color);
}

.bottom-arrow {
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  width: 10px;
  height: 6px;
}

.bottom-arrow svg {
  display: block;
  width: 100%;
  height: 100%;
}

.wrapper.normal .bottom-arrow svg path {
  fill: var(--container-background-color);
}

.wrapper.enhanced .bottom-arrow svg path {
  fill: var(--instrument-enhanced-secondary-color);
}

.wrapper.eco .bottom-arrow svg path {
  fill: var(--instrument-starboard-primary-color);
}

.wrapper.raised .bottom-arrow svg path {
  fill: var(--raised-enabled-background-color);
}

.wrapper.caution .bottom-arrow svg path {
  fill: var(--alert-caution-color);
}

.wrapper.warning .bottom-arrow svg path {
  fill: var(--alert-warning-color);
}

.wrapper.alarm .bottom-arrow svg path {
  fill: var(--alert-alarm-color);
}
`,u=function(e){return e.icon=`icon`,e.label=`label`,e}({}),d=function(e){return e.normal=`normal`,e.raised=`raised`,e.enhanced=`enhanced`,e.eco=`eco`,e.alarm=`alarm`,e.warning=`warning`,e.caution=`caution`,e}({}),f=class extends n{constructor(...e){super(...e),this.type=`label`,this.variant=`normal`,this.label=`Label`,this.showIcon=!1}render(){let n=this.type===`icon`||this.type===`label`&&this.showIcon;return e`
      <div
        class=${t({wrapper:!0,[this.type]:!0,[this.variant]:!0})}
      >
        ${n?e`
                <div class="icon-container">
                  <slot name="icon">
                    <obi-placeholder></obi-placeholder>
                  </slot>
                </div>
              `:i}
        ${this.type===`label`?e`
                <div class="label-container">
                  <span class="label-text">${this.label}</span>
                </div>
              `:i}

        <div class="bottom-arrow">
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M5 6L0 0H10L5 6Z" fill="currentColor" />
          </svg>
        </div>
      </div>
    `}static{this.styles=o(l)}};s([r({type:String})],f.prototype,`type`,void 0),s([r({type:String})],f.prototype,`variant`,void 0),s([r({type:String})],f.prototype,`label`,void 0),s([r({type:Boolean})],f.prototype,`showIcon`,void 0),f=s([a(`obc-tooltip`)],f);export{f as ObcTooltip,u as TooltipType,d as TooltipVariant};