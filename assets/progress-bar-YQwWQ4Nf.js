import{$r as e,Bn as t,Tr as n,Xr as r,Xt as i,Yr as a,Zr as o,ii as s,mr as c,ni as l,ri as u,ti as d}from"./index-BEPnIv44.js";import"./icon-placeholder-DoYstdpi.js";import{t as f}from"./style-map-gEDlvn2w.js";var p=d`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
  width: 100%;
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: var(
      --ui-components-progressbars-progress-bar-linear-padding-vertical,
      4px
    )
    var(
      --ui-components-progressbars-progress-bar-linear-padding-horizontal,
      8px
    );
  box-sizing: border-box;
}

.label-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  box-sizing: border-box;
  gap: var(--ui-components-progressbars-progress-bar-linear-label-spacing, 2px);
}

.value-frame {
  display: flex;
  align-items: center;
  gap: var(--ui-components-progressbars-progress-bar-linear-label-spacing, 2px);
}

.value-number {
  font-family: var(--global-typography-font-family);
  font-size: var(--global-typography-instrument-value-regular-font-size);
  line-height: var(--global-typography-instrument-value-regular-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--instrument-enhanced-secondary-color, #335483);
}

.value-unit {
  font-family: var(--global-typography-font-family);
  font-size: var(--global-typography-instrument-label-font-size);
  line-height: var(--global-typography-instrument-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--instrument-regular-secondary-color, #707070);
}

.state {
  font-family: var(--global-typography-font-family);
  font-size: var(--global-typography-instrument-label-font-size);
  line-height: var(--global-typography-instrument-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--instrument-regular-secondary-color, #707070);
}

.loading-text {
  font-family: var(--global-typography-font-family);
  font-size: var(--global-typography-instrument-value-regular-font-size);
  line-height: var(--global-typography-instrument-value-regular-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--instrument-regular-primary-color);
  flex: 1 0 0;
  flex-grow: 1;
  text-align: center;
}

.bar {
  position: relative;
  width: 100%;
  height: var(--ui-components-progressbars-progress-bar-linear-bar-height, 8px);
  background-color: var(--container-backdrop-color);
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
}

.loaded {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  background-color: var(--instrument-enhanced-secondary-color);
  border-radius: 8px;
  transition: width 0.3s ease-in-out;
}

.bar.priority-regular .loaded {
  background-color: var(--instrument-regular-secondary-color);
}

.indeterminate-track {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0%;
  right: 0%;
  background-color: var(--instrument-enhanced-secondary-color);
  border-radius: 8px;
  animation: indeterminate-slide 1.5s ease-in-out infinite;
}

.bar.priority-regular .indeterminate-track {
  background-color: var(--instrument-regular-secondary-color);
}

@keyframes indeterminate-slide {
    0% {
      transform: translateX(-100%);
    }
    60% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(100%);
    }
  }

.description-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.description-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  white-space: nowrap;
}

.circular-wrapper {
  position: relative;
  width: var(--global-size-spacing-touch-target-min);
  height: var(--global-size-spacing-touch-target-min);
  display: inline-block;
}

obc-circular-progress {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.circular-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.circular-label-container {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0;
}

.circular-value {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-button-font-weight);
  font-size: var(--global-typography-ui-button-font-size);
  line-height: var(--global-typography-ui-button-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-active-color);
}

.circular-unit {
  font-family: var(--global-typography-font-family);
  font-size: var(--global-typography-instrument-unit-font-size);
  line-height: var(--global-typography-instrument-unit-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
}

.circular-icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--global-size-spacing-icon-icon-size-regular);
  height: var(--global-size-spacing-icon-icon-size-regular);
  color: var(--element-active-color);
}

.circular-icon-container ::slotted(*),
.circular-icon-container obi-placeholder {
  width: var(--global-size-spacing-icon-icon-size-regular);
  height: var(--global-size-spacing-icon-icon-size-regular);
}
`,m=function(e){return e.linear=`linear`,e.circular=`circular`,e}({}),h=function(e){return e.determinate=`determinate`,e.indeterminate=`indeterminate`,e}({}),g=function(e){return e.determinate=`determinate`,e.indeterminate=`indeterminate`,e.icon=`icon`,e}({}),_=class extends r{constructor(...e){super(...e),this.type=`linear`,this.mode=`determinate`,this.circularState=`determinate`,this.priority=t.enhanced,this.value=0,this.showValue=!1,this.showUnit=!1,this.hasDescription=!1,this.description=`Description text`,this.showState=!1,this.stateLabel=`Open`,this.progressiveIndeterminate=!1}render(){return this.type===`circular`?this.renderCircularProgress():this.renderLinearProgress()}getCircularProgressMode(){return this.progressiveIndeterminate?i.progressiveIndeterminate:this.circularState===`icon`?i.determinate:this.circularState===`indeterminate`?i.indeterminate:i.determinate}renderCircularProgress(){let t=this.circularState===`icon`?100:this.value;return e`
      <div class="circular-wrapper">
        <obc-circular-progress
          .mode=${this.getCircularProgressMode()}
          .value=${t}
          .viewBoxSize=${48}
          .strokeWidth=${4}
        ></obc-circular-progress>

        <div class="circular-content">${this.renderCircularContent()}</div>
      </div>
    `}renderCircularContent(){return this.progressiveIndeterminate||this.circularState===`determinate`?e`
        <div class="circular-label-container">
          <span class="circular-value">${Math.round(this.value)}</span>
          ${this.showUnit?e`<span class="circular-unit">%</span>`:o}
        </div>
      `:this.circularState===`indeterminate`?e`
        <div class="circular-label-container">
          <span class="circular-value">
            <slot name="icon">...</slot>
          </span>
        </div>
      `:e`
        <div class="circular-icon-container">
          <slot name="icon">
            <obi-placeholder></obi-placeholder>
          </slot>
        </div>
      `}renderLinearProgress(){let r=`${c(this.value,0,100)}%`,i={bar:!0,"priority-regular":this.priority===t.regular};return e`
      <div class="wrapper">
        ${this.showValue?this.renderLabel():``}

        <div class=${n(i)}>
          ${this.mode===`determinate`?e`
                  <div
                    class="loaded"
                    style=${f({width:r})}
                  ></div>
                `:e` <div class="indeterminate-track"></div> `}
        </div>

        ${this.hasDescription?e`
                <div class="description-container">
                  <span class="description-text">${this.description}</span>
                </div>
              `:o}
      </div>
    `}renderLabel(){return this.mode===`determinate`?e`
        <div class="label-container">
          <div class="value-frame">
            <span class="value-number">${Math.round(this.value)}</span>
            <span class="value-unit">%</span>
          </div>
          ${this.showState?e` <span class="state">${this.stateLabel}</span> `:o}
        </div>
      `:e`
        <div class="label-container">
          <span class="loading-text">Loading</span>
        </div>
      `}static{this.styles=l(p)}};u([a({type:String})],_.prototype,`type`,void 0),u([a({type:String})],_.prototype,`mode`,void 0),u([a({type:String})],_.prototype,`circularState`,void 0),u([a({type:String})],_.prototype,`priority`,void 0),u([a({type:Number})],_.prototype,`value`,void 0),u([a({type:Boolean})],_.prototype,`showValue`,void 0),u([a({type:Boolean})],_.prototype,`showUnit`,void 0),u([a({type:Boolean})],_.prototype,`hasDescription`,void 0),u([a({type:String})],_.prototype,`description`,void 0),u([a({type:Boolean})],_.prototype,`showState`,void 0),u([a({type:String})],_.prototype,`stateLabel`,void 0),u([a({type:Boolean})],_.prototype,`progressiveIndeterminate`,void 0),_=u([s(`obc-progress-bar`)],_);export{g as CircularProgressState,_ as ObcProgressBar,t as Priority,h as ProgressBarMode,m as ProgressBarType};