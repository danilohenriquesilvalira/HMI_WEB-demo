import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-ChT0uVmO.js";import{SequenceOrientation as c,SequenceStyle as l,SequenceType as u,SequenceValue as d}from"./sequence-step-CZG7VM3M.js";var f=s`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
}

/* Sequence item mirrors button tokens so its spacing matches the step component. */

.sequence-item__wrapper {
  display: flex;
  gap: var(--ui-components-button-label-spacing);
  color: var(--element-active-color);
}

.sequence-item__wrapper.orientation-vertical.label-small {
    gap: 4px;
  }

.sequence-item__wrapper.step-size-large {
    min-width: 65px;
  }

/* === Orientation Variants === */

.sequence-item__wrapper.orientation-horizontal {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

.sequence-item__wrapper.orientation-vertical {
    display: grid;
    grid-template-columns: auto auto 1fr;
    max-width: 188px;
    width: 188px;
  }

.sequence-item__wrapper.orientation-vertical.label-small .title-row,.sequence-item__wrapper.orientation-vertical.label-small .meta-row {
        padding: var(--global-size-spacing-target-padding);
      }

.sequence-item__wrapper.orientation-vertical.label-regular .title-row,.sequence-item__wrapper.orientation-vertical.label-regular .meta-row {
        padding: 4px 0;
      }

.sequence-item__wrapper.orientation-vertical.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-regular.sequence-item__wrapper--has-description {
      max-width: 188px;
      width: 188px;
    }

:is(.sequence-item__wrapper.orientation-vertical.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-regular.sequence-item__wrapper--has-description) .title-row,:is(.sequence-item__wrapper.orientation-vertical.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-regular.sequence-item__wrapper--has-description) .meta-row {
        padding: var(
            --global-size-spacing-nav-item-and-menus-padding-horizontal-list-item
          )
          0;
      }

.label-multi-line:is(.sequence-item__wrapper.orientation-vertical.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-regular.sequence-item__wrapper--has-description) .title-row,.label-multi-line:is(.sequence-item__wrapper.orientation-vertical.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.orientation-vertical.label-regular.sequence-item__wrapper--has-description) .meta-row {
          padding: 14px 0;
        }

.sequence-item__wrapper.orientation-vertical .meta-row {
      order: 1;
    }

.sequence-item__wrapper.orientation-vertical .title-row {
      order: 3;
    }

.sequence-item__wrapper.orientation-vertical .step-wrapper {
      order: 2;
      width: auto;
      height: 100%;
      max-height: 100%;
    }

.sequence-item__wrapper.orientation-vertical .step-wrapper ::slotted(obc-sequence-step),.sequence-item__wrapper.orientation-vertical .step-wrapper obc-sequence-step {
      display: flex;
      align-self: stretch;
      flex: 1;
      height: 100%;
      max-height: 100%;
    }

.sequence-item__wrapper.orientation-vertical .title,.sequence-item__wrapper.orientation-vertical .subtitle {
      text-align: left;
    }

.sequence-item__wrapper.orientation-vertical .description {
      margin-bottom: 0;
      margin-top: var(--global-size-spacing-target-padding);
    }

/* === Step wrapper & content layout === */

.sequence-item__wrapper .content {
    align-items: center;
    text-align: center;
    padding: 0 var(--global-size-spacing-target-padding);
  }

.sequence-item__wrapper .step-wrapper {
    width: 100%;
    max-width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-bottom: 0;
  }

.sequence-item__wrapper .content {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 4px;
  }

.sequence-item__wrapper .step-wrapper ::slotted(obc-sequence-step),.sequence-item__wrapper .step-wrapper obc-sequence-step {
    display: inline-flex;
    flex: 1;
  }

.sequence-item__wrapper .title-row {
    display: flex;
    gap: var(
      --global-size-spacing-nav-item-and-menus-padding-horizontal-list-item
    );
    justify-content: space-between;
    align-items: flex-start;
  }

.sequence-item__wrapper .title-block {
    flex: 1;
    min-width: 0;
  }

/* === Typography === */

.sequence-item__wrapper .title,.sequence-item__wrapper .subtitle {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    text-align: center;
    line-height: 20px;
    max-width: 100%;
    white-space: normal;
  }

.sequence-item__wrapper .title {
    color: var(--element-active-color);
  }

.sequence-item__wrapper .subtitle {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    line-height: 20px;
    color: var(--element-inactive-color);
  }

.sequence-item__wrapper .description {
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-unit-font-size);
    line-height: var(--global-typography-instrument-unit-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-inactive-color);
    margin-bottom: 0;
  }

.sequence-item__wrapper .meta-row {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: var(--element-inactive-color);
    text-align: center;
  }

.sequence-item__wrapper .meta {
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-value-small-font-size);
    line-height: var(--global-typography-instrument-value-small-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    display: flex;
    flex-direction: column;
    gap: var(--ui-components-badge-label-spacing);
  }

/* === Label Variants === */

.sequence-item__wrapper.label-multi-line .title,.sequence-item__wrapper.label-multi-line .subtitle,.sequence-item__wrapper.label-small .title,.sequence-item__wrapper.label-small .subtitle {
    white-space: normal;
    max-width: 100%;
  }

.sequence-item__wrapper.orientation-horizontal .title-row {
    width: 100%;
    max-width: 100%;
  }

/* === State Overrides === */

.sequence-item__wrapper.state-active .title {
      font-weight: 570;
    }

.sequence-item__wrapper.state-active .subtitle,.sequence-item__wrapper.state-active .meta-row,.sequence-item__wrapper.state-active .description {
      color: var(--element-active-color);
    }

.sequence-item__wrapper.state-active.label-small .title {
      font-weight: 570;
    }

.sequence-item__wrapper.state-active.label-small .title,.sequence-item__wrapper.state-active.label-small .subtitle {
        font-family: var(--global-typography-font-family);
        font-size: var(--global-typography-instrument-value-small-font-size);
        line-height: var(--global-typography-instrument-value-small-line-height);
        font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      }

/* === Small Label Adjustments === */

.sequence-item__wrapper.label-small .title,.sequence-item__wrapper.label-small .subtitle {
      font-family: var(--global-typography-font-family);
      font-size: var(--global-typography-instrument-value-small-font-size);
      line-height: var(--global-typography-instrument-value-small-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.sequence-item__wrapper.label-small .meta-row {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      font-size: 11.5px;
      line-height: 16px;
    }

.sequence-item__wrapper.label-small .content {
      gap: var(--global-size-spacing-target-padding);
    }

.sequence-item__wrapper.label-regular .meta-row {
      width: fit-content;
      max-width: 30px;
    }

.sequence-item__wrapper.label-regular .meta {
      font-size: 11.5px;
      line-height: 16px;
      font-weight: 370;
    }

.sequence-item__wrapper.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-regular.sequence-item__wrapper--has-description {
    max-width: 146px;
    width: 146px;
  }

:is(.sequence-item__wrapper.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-regular.sequence-item__wrapper--has-description) .title,:is(.sequence-item__wrapper.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-regular.sequence-item__wrapper--has-description) .subtitle,:is(.sequence-item__wrapper.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-regular.sequence-item__wrapper--has-description) .description {
      text-align: left;
    }

:is(.sequence-item__wrapper.label-multi-line.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-small.sequence-item__wrapper--has-description,.sequence-item__wrapper.label-regular.sequence-item__wrapper--has-description) .meta-row {
      align-self: flex-start;
    }
`,p=function(e){return e.vertical=`vertical`,e.horizontal=`horizontal`,e}({}),m=function(e){return e.regular=`regular`,e.multiLine=`multi-line`,e.small=`small`,e}({}),h=function(e){return e.enabled=`enabled`,e.active=`active`,e}({}),g=class extends n{constructor(...e){super(...e),this.orientation=`vertical`,this.labelType=`regular`,this.state=`enabled`,this.title=``,this.hasSubtitle=!1,this.subtitle=``,this.hasDescription=!1,this.description=``,this.hasStamp=!1,this.hasTimeStamp=!1,this.timeStamp=``,this.hasDistanceStamp=!1,this.distanceStamp=``,this.stepLabel=``,this.stepType=u.small,this.stepStyle=l.point,this.showStepInputConnector=!0,this.showStepOutputConnector=!0,this.stepHasIcon=!1}static{this.styles=a(f)}get hasMeta(){return this.hasStamp?this.hasTimeStamp||this.hasDistanceStamp:!1}get resolvedStepValue(){return d.notStarted}get resolvedStepOrientation(){return this.orientation===`vertical`?c.vertical:c.horizontal}get resolvedStepLabel(){return this.stepLabel?this.stepLabel:this.title?this.title:`Label`}get shouldExtendInputConnector(){return this.hasDescription}get shouldInlineDescription(){return this.orientation===`vertical`&&this.hasDescription}renderStep(){let n={"label-multi-line":this.labelType===`multi-line`};return e`
      <obc-sequence-step
        class=${t(n)}
        .type=${u.small}
        .styleType=${l.point}
        .value=${this.resolvedStepValue}
        .orientation=${this.resolvedStepOrientation}
        .hasIcon=${!1}
        .inputConnectorExtended=${this.shouldExtendInputConnector}
      >
        ${this.resolvedStepLabel}
      </obc-sequence-step>
    `}renderTitleRow(){return e`
      <div class="title-row" part="title-row content">
        <slot name="title">
          <div class="title-block" part="title-block">
            <div class="title" part="title">${this.title}</div>
            ${this.hasSubtitle?e`<div class="subtitle" part="subtitle">
                    ${this.subtitle}
                  </div>`:``}
            ${this.shouldInlineDescription?e`<div class="description" part="description">
                    ${this.description}
                  </div>`:``}
          </div>
        </slot>
      </div>
    `}renderDescription(){return!this.hasDescription||this.shouldInlineDescription?``:e`
      <slot name="description">
        <div class="description" part="description content">
          ${this.description}
        </div>
      </slot>
    `}renderMeta(){return this.hasMeta?e`
      <slot name="meta">
        <div class="meta-row" part="meta-row">
          ${this.hasTimeStamp?e`<div class="meta timestamp" part="timestamp">
                  ${this.timeStamp}
                </div>`:``}
          ${this.hasDistanceStamp?e`<div class="meta distance" part="distance">
                  ${this.distanceStamp}
                </div>`:``}
        </div>
      </slot>
    `:``}render(){let n={"sequence-item__wrapper":!0,[`orientation-${this.orientation}`]:!0,...this.labelType?{[`label-${this.labelType}`]:!0}:{"label-regular":!0},...this.state?{[`state-${this.state}`]:!0}:{},...this.stepType?{[`step-size-${this.stepType}`]:!0}:{},"sequence-item__wrapper--multi-line":this.labelType===`multi-line`,"sequence-item__wrapper--has-description":this.hasDescription,"sequence-item__wrapper--no-input-connector":!this.showStepInputConnector,"sequence-item__wrapper--no-output-connector":!this.showStepOutputConnector},r=this.renderMeta(),i=e`${this.renderTitleRow()}
    ${this.renderDescription()}
    ${this.orientation===`horizontal`?r:null}`;return e`
      <div class=${t(n)} part="wrapper">
        ${this.orientation===`vertical`?r:null}
        <div class="step-wrapper" part="indicator">
          <slot name="step">${this.renderStep()}</slot>
        </div>
        ${this.orientation===`horizontal`?e`<div class="content" part="content">${i}</div>`:i}
      </div>
    `}};o([r({type:String})],g.prototype,`orientation`,void 0),o([r({type:String})],g.prototype,`labelType`,void 0),o([r({type:String})],g.prototype,`state`,void 0),o([r({type:String})],g.prototype,`title`,void 0),o([r({type:Boolean})],g.prototype,`hasSubtitle`,void 0),o([r({type:String})],g.prototype,`subtitle`,void 0),o([r({type:Boolean})],g.prototype,`hasDescription`,void 0),o([r({type:String})],g.prototype,`description`,void 0),o([r({type:Boolean})],g.prototype,`hasStamp`,void 0),o([r({type:Boolean})],g.prototype,`hasTimeStamp`,void 0),o([r({type:String})],g.prototype,`timeStamp`,void 0),o([r({type:Boolean})],g.prototype,`hasDistanceStamp`,void 0),o([r({type:String})],g.prototype,`distanceStamp`,void 0),o([r({type:String})],g.prototype,`stepLabel`,void 0),o([r({type:String})],g.prototype,`stepType`,void 0),o([r({type:String})],g.prototype,`stepStyle`,void 0),o([r({type:String})],g.prototype,`stepValue`,void 0),o([r({type:Boolean,attribute:!1})],g.prototype,`showStepInputConnector`,void 0),o([r({type:Boolean,attribute:!1})],g.prototype,`showStepOutputConnector`,void 0),o([r({type:Boolean})],g.prototype,`stepHasIcon`,void 0),g=o([i(`obc-sequence-item`)],g);export{g as ObcSequenceItem,m as SequenceItemLabelType,p as SequenceItemOrientation,h as SequenceItemState};