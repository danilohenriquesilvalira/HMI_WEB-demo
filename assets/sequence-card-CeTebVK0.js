import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-ChT0uVmO.js";import"./icon-placeholder-L5MHir1k.js";import{SequenceOrientation as l,SequenceStyle as u,SequenceType as d,SequenceValue as f}from"./sequence-step-CZG7VM3M.js";var p=c`* {
  -webkit-tap-highlight-color: transparent;
}
.sequence-card {
  width: 320px;
  max-width: 320px;
  display: flex;
  flex-direction: column;
}
.sequence-card.full-width {
    width: 100%;
    max-width: 100%;
    min-width: 320px;
  }
.sequence-card.full-height,.sequence-card.full-height .card-container,.sequence-card.full-height .card-row,.sequence-card.full-height .card,.sequence-card.full-height .content-container-placeholder ::slotted(*) {
    height: 100%;
  }
.sequence-card .header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    padding: 0 var(--ui-components-card-padding);
    box-sizing: border-box;
  }
.sequence-card.progress-left-side {
    flex-direction: row;
    gap: var(--ui-components-card-padding);
  }
.sequence-card .card-container {
    width: 100%;
  }
.sequence-card .card-row {
    display: flex;
    align-items: center;
    width: 100%;
  }
.is-horizontal :is(.sequence-card .card-row) {
      justify-content: flex-start;
    }
.is-horizontal.progress-left-side :is(.sequence-card .card-row) {
      flex-direction: column;
      align-items: flex-start;
      gap: var(--ui-components-card-padding);
    }
.progress-left-side :is(.sequence-card .vertical-progress-container) {
      display: flex;
      gap: var(--ui-components-card-padding);
      align-self: stretch;
    }
.sequence-card .card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;
    width: 100%;
    border-radius: 12px;
    border: 1px solid var(--border-outline-color);
    background: var(--container-global-color);
    box-shadow: var(--shadow-flat-x) var(--shadow-flat-y)
      var(--shadow-flat-blur) var(--shadow-flat-spread) var(--shadow-flat-color);
  }
.state-enhanced :is(.sequence-card .card) {
      border: 1px solid var(--base-blue-200);
      background: var(--amplified-enabled-background-color);
    }
.state-flat :is(.sequence-card .card) {
      background: var(--container-background-color);
    }
.is-horizontal :is(.sequence-card .card) {
      flex-shrink: 0;
    }
.is-horizontal.is-vertical.progress-left-side :is(.sequence-card .card) {
      max-width: 75%;
    }
.sequence-card .title-container {
    display: flex;
    align-items: center;
    align-self: stretch;
    gap: var(--ui-components-card-padding);
    min-height: 48px;
    border-radius: 12px 12px 0 0;
  }
.title-two-line :is(.sequence-card .title-container) {
      min-height: 56px;
    }
.title-description :is(.sequence-card .title-container) {
      min-height: 64px;
      padding-left: var(--ui-components-card-padding); /*check*/
    }
.size-regular.progress-centered.title-two-line :is(.sequence-card .title-container),.size-regular.progress-centered.title-description :is(.sequence-card .title-container) {
      gap: 0;
    }
.size-small.title-single :is(.sequence-card .title-container) {
      min-height: 32px;
    }
.size-small.title-two-line :is(.sequence-card .title-container),.size-small.title-description :is(.sequence-card .title-container) {
      min-height: 48px;
      gap: var(--ui-components-card-padding);
    }
.size-regular.progress-centered.title-two-line :is(.sequence-card .title-container),.size-regular.progress-centered.title-description :is(.sequence-card .title-container) {
      padding-left: 0;
    }
.sequence-card .stamp-container {
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-value-small-font-size);
    line-height: var(--global-typography-instrument-value-small-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    margin-top: 25px;
    color: var(--element-inactive-color);
  }
.size-small.progress-left-side :is(.sequence-card .stamp-container) {
      margin-top: 13px;
    }
.sequence-card .content-container-placeholder {
    display: flex;
    align-items: center;
    gap: var(--ui-components-card-padding);
    padding: 0;
    width: 100%;
    height: 100%;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
    overflow: hidden;
  }
.has-actions :is(.sequence-card .content-container-placeholder) {
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }
.sequence-card .leading-icon {
    width: 24px;
    height: 24px;
    color: var(--element-neutral-color);
  }
.title-single.size-small :is(.sequence-card .leading-icon) {
      width: 16px;
      height: 16px;
    }
.title-two-line.size-regular :is(.sequence-card .leading-icon),.title-description.size-regular :is(.sequence-card .leading-icon) {
      width: 32px;
      height: 32px;
    }
.state-flat :is(.sequence-card .leading-icon) {
      color: var(--element-inactive-color);
    }
.state-enhanced :is(.sequence-card .leading-icon) {
      color: var(--element-neutral-enhanced-color);
    }
.sequence-card .time-stamp {
    display: flex;
    gap: var(--ui-components-card-padding);
    padding-right: var(--ui-components-card-padding);
    justify-content: flex-end;
    align-items: flex-end;
  }
.title-two-line :is(.sequence-card .time-stamp) {
      gap: 0;
      flex-direction: column-reverse;
      align-items: flex-end;
    }
.sequence-card .header-right {
    display: flex;
    align-items: center;
    gap: 12px;
  }
.sequence-card .text-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex: 1 0 0;
  }
:is(.sequence-card .text-container) .title-text {
      font-family: var(--global-typography-font-family);
      font-weight: var(
    --global-typography-instrument-value-regular-font-weight-active
  );
      font-size: var(--global-typography-instrument-value-regular-font-size);
      line-height: var(--global-typography-instrument-value-regular-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }
.size-small :is(:is(.sequence-card .text-container) .title-text) {
        font-size: var(--global-typography-instrument-label-font-size);
      }
.state-flat :is(:is(.sequence-card .text-container) .title-text) {
        color: var(--element-neutral-color);
      }
:is(.sequence-card .text-container) .text-wrapper {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
    }
:is(.sequence-card .text-container) .subtitle-text {
      font-family: var(--global-typography-font-family);
      font-size: var(--global-typography-instrument-value-small-font-size);
      line-height: var(--global-typography-instrument-value-small-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--element-neutral-color);
    }
.title-description :is(:is(.sequence-card .text-container) .subtitle-text) {
        font-size: var(--global-typography-instrument-value-regular-font-size);
      }
.size-small :is(:is(.sequence-card .text-container) .subtitle-text) {
        font-size: var(--global-typography-instrument-label-font-size);
      }
:is(.state-flat :is(.sequence-card .text-container)) .title-text {
        font-weight: var(
          --global-typography-instrument-value-regular-font-weight-regular
        );
      }
:is(.state-flat :is(.sequence-card .text-container)) .subtitle-text {
        color: var(--element-inactive-color);
      }
.title-description :is(.sequence-card .text-container) {
      align-items: flex-start;
    }
.sequence-card .time-label {
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-label-font-size);
    line-height: var(--global-typography-instrument-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-inactive-color);
  }
.sequence-card .time-value {
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-value-regular-font-size);
    line-height: var(--global-typography-instrument-value-regular-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-inactive-color);
    text-align: center;
    font-weight: var(--font-weight-regular);
  }
.size-small :is(.sequence-card .time-value) {
      font-size: var(--global-typography-instrument-value-small-font-size);
      line-height: var(--global-typography-instrument-value-small-line-height);
    }
.sequence-card .action-container {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--ui-components-card-padding);
    padding: 0 var(--ui-components-card-padding);
    width: 100%;
    border-top: 1px solid var(--base-purple-100);
    border-radius: 0 0 12px 12px;
    box-sizing: border-box;
  }
:is(.sequence-card .action-container)  > slot {
      display: contents;
    }
.sequence-card.progress-left-side .progress-container {
      display: flex;
      align-self: stretch;
    }
:is(.sequence-card.progress-left-side .progress-container) obc-sequence-step,:is(.sequence-card.progress-left-side .progress-container) obc-sequence-step::part(wrapper) {
        height: 100%;
      }
:is(.sequence-card.progress-left-side .progress-container) obc-sequence-step::part(output) {
        height: 100%;
      }
.sequence-card.progress-left-side:not(.is-horizontal) ::part(connector input) {
      min-height: 25px;
    }
.sequence-card.size-small.progress-left-side:not(.is-horizontal) ::part(connector input) {
      min-height: 16px;
    }
.sequence-card.progress-left-side:not(.is-vertical) ::part(connector input) {
      max-width: 25px;
    }
.sequence-card.size-small.progress-left-side:not(.is-vertical) ::part(connector input) {
      max-width: 16px;
    }
.sequence-card .horizontal-left-rail {
    width: 100%;
  }
.is-horizontal .progress-left-side :is(.sequence-card .horizontal-left-rail) {
      width: 100%;
    }
`,m=function(e){return e.Small=`small`,e.Regular=`regular`,e}({}),h=function(e){return e.Single=`single`,e.TwoLine=`two-line`,e.Description=`description`,e}({}),g=function(e){return e.Centered=`centered`,e.LeftSide=`left-side`,e}({}),_=function(e){return e.Active=`active`,e.Flat=`flat`,e.Enhanced=`enhanced`,e}({}),v=class extends n{get showSubtitle(){return this.titleType!==`single`&&this.subtitle.trim()!==``}get isLeftSide(){return this.progressType===`left-side`}get stepIndicatorStyle(){return this.size===`regular`?u.regular:u.point}get stepIndicatorValue(){return f.notStarted}get stepIndicatorLabel(){let e=this.titleType===`single`&&this.indicatorTypeOverride!==void 0;if(this.progressType!==`centered`||this.titleType===`single`&&!e)return``;let t=this.progressLabel.trim();return t===``?`1`:t}get verticalConnectorType(){return d.small}get horizontalConnectorType(){return this.size===`small`?d.small:d.medium}constructor(){super(),this.size=`regular`,this.titleType=`single`,this.progressType=`centered`,this.state=`active`,this.fullWidth=!1,this.fullHeight=!1,this.horizontal=!1,this.showConnector=!1,this.hasLeadingIcon=!1,this.cardTitle=`Title`,this.subtitle=`Subtitle`,this.hasTimeStamp=!1,this.timeLabel=`TWOL`,this.time=`00:00:00`,this.hasContent=!1,this.hasActions=!1,this.progressLabel=`1`,this.progressValue=f.regular,this.leftTime=`00:00`,this.showConnector=!0}getResolvedIndicatorType(e){return this.size===`small`?e?d.medium:d.small:this.progressType===`left-side`?d.small:e?d.large:d.small}renderStepIndicator(){let t=this.progressType===`centered`&&(this.titleType===`two-line`||this.titleType===`description`),n=this.indicatorTypeOverride??this.getResolvedIndicatorType(t),r=this.indicatorStyleOverride??(t?u.point:this.stepIndicatorStyle);return e`
      <obc-sequence-step
        .type=${n}
        .styleType=${r}
        .value=${this.stepIndicatorValue}
        .showStepInputConnector=${!1}
        .showStepOutputConnector=${!1}
        .hasIcon=${!1}
      >
        ${this.stepIndicatorLabel}
      </obc-sequence-step>
    `}render(){let n={"sequence-card":!0,[`size-${this.size}`]:!0,[`title-${this.titleType}`]:!0,[`progress-${this.progressType}`]:!0,[`state-${this.state}`]:!0,"full-width":this.fullWidth,"full-height":this.fullHeight,"is-vertical":!this.horizontal,"is-horizontal":this.horizontal,"has-leading-icon":this.hasLeadingIcon,"has-time-stamp":this.hasTimeStamp,"has-content":this.hasContent,"has-actions":this.hasActions},r=this.isLeftSide&&!this.horizontal,a=this.isLeftSide&&this.horizontal,o=this.progressType===`centered`&&!this.horizontal&&this.showConnector,s=this.horizontal&&!this.isLeftSide&&this.showConnector,c=e`
      <div class="vertical-progress-container">
        ${this.hasTimeStamp?e`
                <div class="stamp-container">
                  <slot name="left-time-stamp">${this.leftTime}</slot>
                </div>
              `:i}
        <div class="progress-container">
          <obc-sequence-step
            .orientation=${l.vertical}
            .type=${this.getResolvedIndicatorType(!1)}
            .styleType=${this.stepIndicatorStyle}
            .value=${this.stepIndicatorValue}
            .showStepInputConnector=${!0}
            .showStepOutputConnector=${!0}
            .inputConnectorExtended=${!0}
            .hasIcon=${!1}
          >
            ${this.stepIndicatorLabel}
          </obc-sequence-step>
        </div>
      </div>
    `,d=e`
      <div class="horizontal-left-rail">
        <obc-sequence-step
          .orientation=${l.horizontal}
          .type=${this.getResolvedIndicatorType(!1)}
          .styleType=${this.stepIndicatorStyle}
          .value=${this.stepIndicatorValue}
          .showStepInputConnector=${!0}
          .showStepOutputConnector=${!0}
          .hasIcon=${!1}
        >
          ${this.stepIndicatorLabel}
        </obc-sequence-step>
      </div>
    `;return e`
      <div class=${t(n)}>
        ${r?c:i}
        <div class="card-container">
          ${this.horizontal?e`
                  <div class="card-row">
                    ${a?d:i}
                    <div class="card">
                      <div class="header-row">
                        <div class="title-container" part="title-container">
                          ${r||a?i:this.renderStepIndicator()}
                          <div class="content-container-placeholder">
                            ${this.hasLeadingIcon?e`
                                    <div class="leading-icon">
                                      <slot name="leading-icon"></slot>
                                    </div>
                                  `:i}
                            <div class="text-container">
                              <div class="text-wrapper">
                                <div class="title-text" part="title-text">
                                  <slot name="title">${this.cardTitle}</slot>
                                </div>
                                ${this.showSubtitle?e`
                                        <div class="subtitle-text">
                                          <slot name="subtitle"
                                            >${this.subtitle}</slot
                                          >
                                        </div>
                                      `:i}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="header-right">
                          ${this.hasTimeStamp?e`
                                  <div class="time-stamp">
                                    <slot name="time-stamp">
                                      <div class="time-label">
                                        ${this.timeLabel}
                                      </div>
                                      <div class="time-value">${this.time}</div>
                                    </slot>
                                  </div>
                                `:i}
                          <slot name="header-actions"></slot>
                        </div>
                      </div>
                      ${this.hasContent?e`
                              <div class="content-container-placeholder">
                                <slot></slot>
                              </div>
                            `:i}
                      ${this.hasActions?e`
                              <div
                                class="action-container"
                                part="action-container"
                              >
                                <slot name="actions"></slot>
                              </div>
                            `:i}
                    </div>

                    ${s?e`
                            <div class="horizontal-progress-container">
                              <obc-sequence-step
                                .orientation=${l.horizontal}
                                .type=${this.horizontalConnectorType}
                                .styleType=${u.connector}
                                .value=${this.progressValue}
                                .showStepInputConnector=${!1}
                                .showStepOutputConnector=${!0}
                                .hasIcon=${!1}
                              ></obc-sequence-step>
                            </div>
                          `:i}
                  </div>
                `:e`
                  <div class="card">
                    <div class="header-row">
                      <div class="title-container" part="title-container">
                        ${r||a?i:this.renderStepIndicator()}
                        <div class="content-container-placeholder">
                          ${this.hasLeadingIcon?e`
                                  <div class="leading-icon">
                                    <slot name="leading-icon"></slot>
                                  </div>
                                `:i}
                          <div class="text-container">
                            <div class="text-wrapper">
                              <div class="title-text" part="title-text">
                                <slot name="title">${this.cardTitle}</slot>
                              </div>
                              ${this.showSubtitle?e`
                                      <div class="subtitle-text">
                                        <slot name="subtitle"
                                          >${this.subtitle}</slot
                                        >
                                      </div>
                                    `:i}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div class="header-right">
                        ${this.hasTimeStamp?e`
                                <div class="time-stamp">
                                  <slot name="time-stamp">
                                    <div class="time-label">
                                      ${this.timeLabel}
                                    </div>
                                    <div class="time-value">${this.time}</div>
                                  </slot>
                                </div>
                              `:i}
                        <slot name="header-actions"></slot>
                      </div>
                    </div>
                    ${this.hasContent?e`
                            <div class="content-container-placeholder">
                              <slot></slot>
                            </div>
                          `:i}
                    ${this.hasActions?e`
                            <div
                              class="action-container"
                              part="action-container"
                            >
                              <slot name="actions"></slot>
                            </div>
                          `:i}
                  </div>
                `}
        </div>
        ${o?e`
                <div class="vertical-progress-container is-centered">
                  <obc-sequence-step
                    .orientation=${l.vertical}
                    .type=${this.verticalConnectorType}
                    .styleType=${u.connector}
                    .value=${this.progressValue}
                    .showStepInputConnector=${!0}
                    .showStepOutputConnector=${!0}
                    .inputConnectorExtended=${!0}
                    .hasIcon=${!1}
                  ></obc-sequence-step>
                </div>
              `:i}
      </div>
    `}static{this.styles=o(p)}};s([r({type:String})],v.prototype,`size`,void 0),s([r({type:String})],v.prototype,`titleType`,void 0),s([r({type:String})],v.prototype,`progressType`,void 0),s([r({type:String})],v.prototype,`state`,void 0),s([r({type:Boolean})],v.prototype,`fullWidth`,void 0),s([r({type:Boolean})],v.prototype,`fullHeight`,void 0),s([r({type:Boolean})],v.prototype,`horizontal`,void 0),s([r({type:Boolean})],v.prototype,`showConnector`,void 0),s([r({type:Boolean})],v.prototype,`hasLeadingIcon`,void 0),s([r({type:String})],v.prototype,`cardTitle`,void 0),s([r({type:String})],v.prototype,`subtitle`,void 0),s([r({type:Boolean})],v.prototype,`hasTimeStamp`,void 0),s([r({type:String})],v.prototype,`timeLabel`,void 0),s([r({type:String})],v.prototype,`time`,void 0),s([r({type:Boolean})],v.prototype,`hasContent`,void 0),s([r({type:Boolean})],v.prototype,`hasActions`,void 0),s([r({type:String})],v.prototype,`progressLabel`,void 0),s([r({type:String})],v.prototype,`progressValue`,void 0),s([r({type:String})],v.prototype,`leftTime`,void 0),s([r({type:String})],v.prototype,`indicatorTypeOverride`,void 0),s([r({type:String})],v.prototype,`indicatorStyleOverride`,void 0),v=s([a(`obc-sequence-card`)],v);export{v as ObcSequenceCard,g as ObcSequenceCardProgressType,m as ObcSequenceCardSize,_ as ObcSequenceCardState,h as ObcSequenceCardTitleType};