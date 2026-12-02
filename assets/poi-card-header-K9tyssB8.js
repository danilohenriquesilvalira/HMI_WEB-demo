import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-ChT0uVmO.js";import"./poi-object-vessel-CQSuD27T.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  display: flex;
  position: relative;
  width: 100%;
  user-select: none;
}

.tag-container {
  display: flex;
  flex: 1 0 0;
  justify-content: center;
  min-height: var(--maneuvering-components-poi-id-tag-container-height);
}

.wrapper.variant-condensed {
  background-color: var(--overlay-container-global-color);
  border-bottom: 1px solid var(--border-outline-color);
  height: var(--global-size-spacing-selection-size-min, 24px);
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.wrapper.variant-regular {
  background-color: var(--overlay-container-global-color);
  border-bottom: 1px solid var(--border-outline-color);
  align-items: flex-start;
  gap: 8px;
}

.wrapper.variant-regular .leading-icon {
    color: var(--element-neutral-color);
  }

.wrapper.variant-detailed {
  background-color: var(--container-global-color);
  border-bottom: 1px solid var(--indent-enabled-border-color);
  align-items: center;
}

.id-container {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  z-index: 1;
  left: 8px;
  top: 0;
  bottom: 0;
}

.wrapper.variant-detailed .id-container {
  top: 4px;
  bottom: auto;
  height: var(--global-size-spacing-visual-target-min, 32px);
  align-items: flex-start;
}

.index-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: var(--normal-enabled-background-color);
  border: 1px solid var(--normal-enabled-border-color);
  border-radius: 50%;
  width: var(--maneuvering-components-poi-id-tag-min-size);
  height: var(--maneuvering-components-poi-id-tag-min-size);
}

.index-badge.tag-style {
  box-sizing: border-box;
  background-color: var(--overlay-container-global-color);
  border: 1px solid rgba(0, 0, 0, 0.3);
  min-width: var(--maneuvering-components-poi-id-tag-min-size);
}

.index-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-active-font-weight);
  font-size: var(--global-typography-ui-label-active-font-size);
  line-height: var(--global-typography-ui-label-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-active-color);
  text-align: center;
}

.header-container {
  display: flex;
  flex: 1 0 0;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.wrapper.variant-condensed .header-container {
  padding-right: 8px;
}

.wrapper.variant-regular .header-container {
  height: 32px;
}

.icon-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 0;
  flex-shrink: 0;
}

.icon-container ::slotted(*) {
  width: var(--global-size-spacing-icon-icon-size-regular, 24px);
  height: var(--global-size-spacing-icon-icon-size-regular, 24px);
}

.title {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-active-color);
  text-align: center;
  flex-shrink: 0;
}

.title.detailed-title {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-active-font-weight);
  font-size: var(--global-typography-ui-body-active-font-size);
  line-height: var(--global-typography-ui-body-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  letter-spacing: 0;
  text-align: left;
}

.source-badge {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--indent-enabled-background-color);
  border: 1px solid var(--indent-enabled-border-color);
  border-radius: 2px;
  min-width: 40px;
  padding: 0 8px;
  flex-shrink: 0;
}

.wrapper.variant-regular .source-badge,
.wrapper.variant-condensed .source-badge {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.wrapper.variant-regular .source-badge {
  right: 8px;
}

.wrapper.variant-condensed .source-badge {
  right: 4px;
}

.source-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-active-font-weight);
  font-size: var(--global-typography-ui-label-active-font-size);
  line-height: var(--global-typography-ui-label-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  text-align: center;
}

.wrapper.variant-regular .source-text,
.wrapper.variant-condensed .source-text {
  color: var(--element-active-color);
}

.wrapper.variant-detailed .source-text {
  color: var(--element-neutral-color);
}

.detailed-content {
  display: flex;
  flex: 1 0 0;
  align-items: center;
  min-height: 0;
  min-width: 0;
  padding: 0 8px;
}

.poi-container {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.text-container {
  display: flex;
  flex-direction: column;
  flex: 1 0 0;
  align-items: flex-start;
  min-height: 0;
  min-width: 0;
  padding-right: 16px;
  white-space: nowrap;
  text-align: center;
}

.description {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  padding-right: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.meta-container {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex-shrink: 0;
  width: 40px;
}

.meta-container .source-badge {
  margin: 4px 0;
}

.timestamp {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  text-align: center;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.close-button {
  flex-shrink: 0;
}
`,u=function(e){return e.Tag=`tag`,e.Condensed=`condensed`,e.Regular=`regular`,e.Detailed=`detailed`,e}({}),d=class extends n{constructor(...e){super(...e),this.variant=`regular`,this.index=`1`,this.cardTitle=``,this.description=``,this.source=``,this.timestamp=``,this.hasLeadingIcon=!1,this.hasCloseButton=!1}get hasSource(){return this.source!==``}handleCloseClick(e){e.stopPropagation(),this.dispatchEvent(new CustomEvent(`close-click`,{bubbles:!0,composed:!0}))}renderIndexBadge(){let n=this.variant===`tag`;return e`
      <div class=${t({"index-badge":!0,"tag-style":n})}>
        <span class="index-text">${this.index}</span>
      </div>
    `}renderSourceBadge(){return this.hasSource?e`
      <div class="source-badge">
        <span class="source-text">${this.source}</span>
      </div>
    `:i}renderTagVariant(){return e` <div class="tag-container">${this.renderIndexBadge()}</div> `}renderCondensedVariant(){return e`
      <div class="id-container">${this.renderIndexBadge()}</div>
      <div class="header-container">
        <span class="title condensed-title">${this.cardTitle}</span>
      </div>
      ${this.renderSourceBadge()}
    `}renderRegularVariant(){return e`
      <div class="id-container">${this.renderIndexBadge()}</div>
      <div class="header-container">
        ${this.hasLeadingIcon?e`<div class="icon-container">
                <slot class="leading-icon" name="leading-icon"></slot>
              </div>`:i}
        <span class="title">${this.cardTitle}</span>
      </div>
      ${this.renderSourceBadge()}
    `}renderDetailedVariant(){return e`
      <div class="id-container">${this.renderIndexBadge()}</div>
      <div class="detailed-content">
        <div class="poi-container">
          <obc-poi-object-vessel
            type="regular"
            .objectStyle=${`regular`}
            .state=${`static-unchecked`}
          >
            <slot name="poi-icon"></slot>
          </obc-poi-object-vessel>
        </div>
        <div class="text-container">
          <span class="title detailed-title">${this.cardTitle}</span>
          <span class="description">${this.description}</span>
        </div>
        <div class="meta-container">
          ${this.renderSourceBadge()}
          ${this.timestamp?e`<span class="timestamp">${this.timestamp}</span>`:i}
        </div>
      </div>
      ${this.hasCloseButton?e`<obc-icon-button
              variant="flat"
              class="close-button"
              @click=${this.handleCloseClick}
            >
              <obi-close-google></obi-close-google>
            </obc-icon-button>`:i}
    `}render(){return e`
      <div
        part="wrapper"
        class=${t({wrapper:!0,[`variant-${this.variant}`]:!0})}
      >
        ${this.variant===`tag`?this.renderTagVariant():this.variant===`condensed`?this.renderCondensedVariant():this.variant===`regular`?this.renderRegularVariant():this.renderDetailedVariant()}
      </div>
    `}static{this.styles=o(l)}};s([r({type:String})],d.prototype,`variant`,void 0),s([r({type:String})],d.prototype,`index`,void 0),s([r({type:String})],d.prototype,`cardTitle`,void 0),s([r({type:String})],d.prototype,`description`,void 0),s([r({type:String})],d.prototype,`source`,void 0),s([r({type:String})],d.prototype,`timestamp`,void 0),s([r({type:Boolean})],d.prototype,`hasLeadingIcon`,void 0),s([r({type:Boolean})],d.prototype,`hasCloseButton`,void 0),d=s([a(`obc-poi-card-header`)],d);export{d as ObcPoiCardHeader,u as ObcPoiCardHeaderVariant};