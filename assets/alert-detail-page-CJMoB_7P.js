import{$r as e,Hr as t,Ir as n,Nr as r,Pr as i,Tr as a,Ur as o,Vr as s,Xr as c,Yr as l,Zr as u,ii as d,ni as f,ri as p,ti as m}from"./index-BM83JqvP.js";import"./icon-alert-category-a-V_ptR8gz.js";import"./icon-alert-category-b-CdJehIY3.js";import"./icon-alert-category-c-DaAw8yvP.js";var h=m`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  display: flex;
  flex-direction: column;
  background: var(--container-background-color);
  height: 100%;

  --padding-horizontal: var(--app-components-modal-margin-vertical);
  --padding-vertical: var(--app-components-modal-margin-vertical);
}

.wrapper.type-card {
    box-shadow: var(--shadow-flat);
    border-radius: var(--ui-components-card-border-radius-regular);
    --padding-horizontal: var(
      --app-components-alert-info-margin-horizontal-card
    );
    --padding-vertical: var(--app-components-alert-info-margin-vertical-card);
  }

.wrapper.type-modal {
    border-radius: var(--app-components-modal-border-radius);
    border: 1px solid var(--border-outline-color);
    box-shadow: var(--shadow-floating);
  }

.wrapper .icon.status {
    color: var(--element-neutral-color);
    margin-right: var(--app-components-alert-info-icon-spacing);
  }

.wrapper .icon.alert {
    color: var(--element-active-color);
  }

.wrapper.status-resolved .icon.alert {
    color: var(--element-inactive-color);
  }

.header {
  display: flex;
  align-items: center;

  padding-left: var(--padding-horizontal);
  min-height: var(--global-size-spacing-touch-target-min);
}

.header .icon {
    width: var(--app-components-alert-info-icon-size);
    height: var(--app-components-alert-info-icon-size);
  }

.header .title {
    padding: 0px var(--app-components-alert-info-label-spacing);
    color: var(--element-neutral-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-overline-font-weight);
    font-size: var(--global-typography-ui-overline-font-size);
    line-height: var(--global-typography-ui-overline-line-height);
    letter-spacing: var(--global-typography-ui-overline-letter-spacing);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    flex-grow: 1;
  }

.divider {
  margin: 0 var(--app-components-modal-padding-divider);
  background: var(--border-divider-color);
  height: 1px;
  border-radius: 1000px;
}

.body {
  display: grid;
  align-content: start;
  flex-grow: 1;
  padding: var(--padding-vertical) var(--padding-horizontal);

  grid-template-columns: 1fr 1fr;
  gap: var(--app-components-alert-info-info-spacing);
}

.body .description {
    color: var(--element-active-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    grid-column: 1 / -1;
  }

:is(.body .description) .label {
      color: var(--element-neutral-color);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.body .detail {
    display: flex;
    flex-direction: column;
  }

:is(.body .detail) .detail-title {
      color: var(--element-neutral-color);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(.body .detail) .detail-value {
      color: var(--element-active-color);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-font-weight);
      font-size: var(--global-typography-ui-body-font-size);
      line-height: var(--global-typography-ui-body-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(.body .detail) .detail-value.icon {
      color: var(--element-active-color);
      width: var(--app-components-alert-info-icon-size);
      height: var(--app-components-alert-info-icon-size);
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-font-weight);
      font-size: var(--global-typography-ui-body-font-size);
      line-height: var(--global-typography-ui-body-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

:is(:is(.body .detail) .detail-value.icon) ::slotted(*) {
        display: block;
        height: 100%;
        width: 100%;
      }

.body .readout-graph {
    grid-column: 1 / -1;
  }

.readout-graph-title {
  color: var(--element-active-color);
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
}

.actions {
  display: flex;
  gap: var(--app-components-alert-info-button-spacing);
  width: 100%;
  padding: var(--app-components-alert-info-padding-action-container)
    var(--padding-horizontal);
  border-top: 1px solid var(--border-divider-color);
}

.actions ::slotted(*) {
    flex-grow: 1;
    flex-basis: 0;
  }
`,g=function(e){return e.page=`page`,e.modal=`modal`,e.card=`card`,e}({}),_=class extends c{constructor(...e){super(...e),this.type=`page`,this.hasNote=!1,this.hasActions=!1,this.hasTagId=!1,this.hasCategory=!1,this.hasActivated=!1,this.hasTimer=!1,this.hasAcknowledged=!1,this.hasAcknowledgedBy=!1,this.hasRectified=!1,this.hasShelvingTimer=!1,this.hasShelvedBy=!1,this.hasReadoutGraph=!1,this.timeFormatter=e=>e.toLocaleTimeString(void 0,{hour12:!1}),this.timeSinceFormatter=s,this._interval=null}connectedCallback(){super.connectedCallback(),this._interval=window.setInterval(()=>{this.requestUpdate()},1e3)}disconnectedCallback(){super.disconnectedCallback(),this._interval&&window.clearInterval(this._interval)}get alertStatusIcon(){return this.alert.shelved?e`<obi-alerts-shelf class="icon status"></obi-alerts-shelf>`:this.alert.blocked?e`<obi-command-locked-f
        class="icon status"
      ></obi-command-locked-f>`:u}renderDetail(t,r,i,a,o={}){if(t){let t=a(this.alert),s,c=!1;return t instanceof Date?s=o.timer?this.timeSinceFormatter(t):this.timeFormatter(t):r===`category`?(c=!0,t===n.a?s=e`<obi-alert-category-a></obi-alert-category-a>`:t===n.b?s=e`<obi-alert-category-b></obi-alert-category-b>`:t===n.c&&(s=e`<obi-alert-category-c></obi-alert-category-c>`)):s=t,e`
        <div class="detail">
          <div class="detail-title">
            <slot name="${r}-label">${i}</slot>
          </div>
          <div class="detail-value ${c?`icon`:``}">
            <slot name="${r}-value"> ${s} </slot>
          </div>
        </div>
      `}return u}render(){if(!this.alert)return console.error(`Alert is not set in alert-detail-page`),u;let n=[`modal`].includes(this.type);return e`
      <div
        class=${a({wrapper:!0,[`type-${this.type}`]:!0,"status-acknowledged":t(this.alert)&&o(this.alert),"status-unacknowledged":!t(this.alert)&&o(this.alert),"status-resolved":!o(this.alert)})}
      >
        <div class="header">
          ${this.alertStatusIcon}
          <div class="icon alert">
            <obc-alert-icon
              .type=${this.alert.type}
              .acknowledged=${t(this.alert)}
              .active=${o(this.alert)}
            ></obc-alert-icon>
          </div>
          <div class="title">
            <span>${this.alert.source}</span>
          </div>
          ${n?e`<div class="close-button">
                  <obc-icon-button variant="flat" aria-label=${i(`Close`)}>
                    <obi-close-google></obi-close-google>
                  </obc-icon-button>
                </div>`:u}
        </div>
        <div class="divider"></div>
        <div class="body">
          <div class="description">
            <span>${this.alert.text}</span>
          </div>
          ${this.hasNote?e`<div class="description sub-description">
                  <div class="label">
                    <slot name="note-label">${i(`Note`)}</slot>
                  </div>
                  <slot name="note">${this.alert.note}</slot>
                </div>`:u}
          ${this.renderDetail(this.hasTagId,`tagId`,i(`Tag ID`),e=>e.tagId)}
          ${this.renderDetail(this.hasCategory,`category`,i(`Category`),e=>e.category)}
          ${this.renderDetail(this.hasActivated,`time`,i(`Activated`),e=>e.time)}
          ${this.renderDetail(this.hasTimer,`activated-timer`,i(`Alert timer`),e=>e.time,{timer:!0})}
          ${this.renderDetail(this.hasAcknowledged,`acknowledgedAt`,i(`Acknowledged`),e=>e.acknowledged&&e.acknowledged.acknowledgedAt)}
          ${this.renderDetail(this.hasRectified,`rectified`,i(`Rectified`),e=>e.active!==!0&&e.active.rectifiedTime)}
          ${this.renderDetail(this.hasAcknowledgedBy,`acknowledged-by`,i(`Acknowledged by`),e=>e.acknowledged&&e.acknowledged.acknowledgedBy)}
          ${this.renderDetail(this.hasShelvingTimer,`shelving-timer`,i(`Shelfing timer`),e=>e.shelved&&e.shelved.shelvedStartTime,{timer:!0})}
          ${this.renderDetail(this.hasShelvedBy,`shelved-by`,i(`Shelved by`),e=>e.shelved&&e.shelved.shelvedBy)}
          ${this.hasReadoutGraph?e`
                  <div class="readout-graph">
                    <div class="readout-graph-title">
                      <slot name="readout-graph-title">${i(`Readout`)}</slot>
                    </div>
                    <div class="readout-graph-container">
                      <slot name="readout-graph"></slot>
                    </div>
                  </div>
                `:u}
        </div>
        ${this.hasActions?e`<div class="actions">
                <slot name="action"></slot>
              </div>`:u}
      </div>
    `}static{this.styles=f(h)}};p([l({type:String})],_.prototype,`type`,void 0),p([l({attribute:!1})],_.prototype,`alert`,void 0),p([l({type:Boolean})],_.prototype,`hasNote`,void 0),p([l({type:Boolean})],_.prototype,`hasActions`,void 0),p([l({type:Boolean})],_.prototype,`hasTagId`,void 0),p([l({type:Boolean})],_.prototype,`hasCategory`,void 0),p([l({type:Boolean})],_.prototype,`hasActivated`,void 0),p([l({type:Boolean})],_.prototype,`hasTimer`,void 0),p([l({type:Boolean})],_.prototype,`hasAcknowledged`,void 0),p([l({type:Boolean})],_.prototype,`hasAcknowledgedBy`,void 0),p([l({type:Boolean})],_.prototype,`hasRectified`,void 0),p([l({type:Boolean})],_.prototype,`hasShelvingTimer`,void 0),p([l({type:Boolean})],_.prototype,`hasShelvedBy`,void 0),p([l({type:Boolean})],_.prototype,`hasReadoutGraph`,void 0),p([l({attribute:!1})],_.prototype,`timeFormatter`,void 0),p([l({attribute:!1})],_.prototype,`timeSinceFormatter`,void 0),_=p([r(),d(`obc-alert-detail-page`)],_);export{g as AlertDetailPageType,_ as ObcAlertDetailPage};