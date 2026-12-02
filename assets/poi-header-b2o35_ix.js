import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ai as a,ii as o,ni as s,ri as c,ti as l}from"./index-thUkKZhw.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-flex;
  --obc-poi-header-indicator-size: var(
    --global-typography-ui-label-active-font-size,
    calc(var(--maneuvering-components-poi-id-tag-min-size, 16px) * 0.75)
  );
}

.wrapper {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  position: relative;
  min-width: var(--maneuvering-components-poi-id-tag-min-size, 16px);
  border-radius: 100px;
  user-select: none;
}

.wrapper.type-id {
  padding: 0 4px;
}

.wrapper.type-data {
  gap: 2px;
  padding-right: 4px;
}

.wrapper.type-id.state-selected {
  background: var(--overlay-container-global-color);
  border: 1px solid var(--overlay-border-outline-color);
}

.wrapper.type-id.state-caution,
.wrapper.type-id.state-level-low {
  background: var(--alert-caution-color);
  border: 1px solid var(--alert-caution-outline-color);
}

.wrapper.type-id.state-warning,
.wrapper.type-id.state-level-medium {
  background: var(--alert-warning-color);
  border: 1px solid var(--alert-warning-outline-color);
}

.wrapper.type-id.state-alarm,
.wrapper.type-id.state-level-high {
  background: var(--alert-alarm-color);
  border: 1px solid var(--alert-alarm-outline-color);
}

.wrapper.type-id.state-level-critical {
  background: var(--critical-enabled-background-color);
  border: 1px solid var(--critical-enabled-border-color);
}

.wrapper.type-id.state-level-diagnostic {
  background: var(--notification-enabled-background-color);
  border: 1px solid var(--notification-enabled-border-color);
}

.wrapper.type-data:is(
    .state-selected,
    .state-caution,
    .state-warning,
    .state-alarm,
    .state-level-critical,
    .state-level-high,
    .state-level-medium,
    .state-level-low,
    .state-level-diagnostic
  ) {
  background: var(--overlay-container-background-color);
  border: 1px solid var(--overlay-border-outline-color);
}

.wrapper.type-id.single-char-content:not(.has-indicator) {
  width: var(--maneuvering-components-poi-id-tag-min-size, 16px);
  min-width: var(--maneuvering-components-poi-id-tag-min-size, 16px);
  height: var(--maneuvering-components-poi-id-tag-min-size, 16px);
  padding: 0;
}

.wrapper.type-data.single-char-content .id-pill {
  width: var(--maneuvering-components-poi-id-tag-min-size, 16px);
  padding: 0;
}

.id-only-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-active-font-weight);
  font-size: var(--global-typography-ui-label-active-font-size);
  line-height: var(--global-typography-ui-label-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  text-align: center;
  color: var(--element-active-color);
  font-feature-settings: "ss04" 1;
}

.wrapper.type-id.state-warning .id-only-text {
  color: var(--on-warning-color);
}

.wrapper.type-id.state-alarm .id-only-text {
  color: var(--on-alarm-color);
}

.id-pill {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--maneuvering-components-poi-id-tag-min-size, 16px);
  height: var(--maneuvering-components-poi-id-tag-min-size, 16px);
  border-radius: 100px;
  padding: 0 4px;
}

.wrapper.type-data.state-enabled .id-pill {
  width: var(--maneuvering-components-poi-id-tag-min-size, 16px);
  padding: 0;
}

.wrapper.type-data.state-selected .id-pill {
  background: var(--overlay-container-global-color);
  border: 1px solid var(--overlay-border-outline-color);
}

.wrapper.type-data.state-caution .id-pill,
.wrapper.type-data.state-level-low .id-pill {
  background: var(--alert-caution-color);
  border: 1px solid var(--alert-caution-outline-color);
}

.wrapper.type-data.state-warning .id-pill,
.wrapper.type-data.state-level-medium .id-pill {
  background: var(--alert-warning-color);
  border: 1px solid var(--alert-warning-outline-color);
}

.wrapper.type-data.state-alarm .id-pill,
.wrapper.type-data.state-level-high .id-pill {
  background: var(--alert-alarm-color);
  border: 1px solid var(--alert-alarm-outline-color);
}

.wrapper.type-data.state-level-critical .id-pill {
  background: var(--critical-enabled-background-color);
  border: 1px solid var(--critical-enabled-border-color);
}

.wrapper.type-data.state-level-diagnostic .id-pill {
  background: var(--notification-enabled-background-color);
  border: 1px solid var(--notification-enabled-border-color);
}

.id-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-active-font-weight);
  font-size: var(--global-typography-ui-label-active-font-size);
  line-height: var(--global-typography-ui-label-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  text-align: center;
  color: var(--element-active-color);
  font-feature-settings: "ss04" 1;
}

.wrapper.type-data.state-warning .id-text {
  color: var(--on-warning-color);
}

.wrapper.type-data.state-alarm .id-text {
  color: var(--on-alarm-color);
}

.label-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
}

.label-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-active-font-weight);
  font-size: var(--global-typography-ui-label-active-font-size);
  line-height: var(--global-typography-ui-label-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  text-align: center;
  color: var(--element-active-color);
  font-feature-settings: "ss04" 1;
}

.wrapper.type-id.state-enabled .id-only-text,
.wrapper.type-data.state-enabled .id-text,
.wrapper.type-data.state-enabled .label-text {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-active-font-weight);
  font-size: var(--global-typography-ui-label-active-font-size);
  line-height: var(--global-typography-ui-label-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  text-shadow:
    1px 0 0 var(--overlay-element-active-inverted-color, #1a1a1a),
    -1px 0 0 var(--overlay-element-active-inverted-color, #1a1a1a),
    0 1px 0 var(--overlay-element-active-inverted-color, #1a1a1a),
    0 -1px 0 var(--overlay-element-active-inverted-color, #1a1a1a),
    1px 1px 0 var(--overlay-element-active-inverted-color, #1a1a1a),
    -1px 1px 0 var(--overlay-element-active-inverted-color, #1a1a1a),
    1px -1px 0 var(--overlay-element-active-inverted-color, #1a1a1a),
    -1px -1px 0 var(--overlay-element-active-inverted-color, #1a1a1a),
    0 1px 2px #000;
  color: var(--overlay-element-active-color);
  text-align: center;
}

.indicator-frame {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--maneuvering-components-poi-id-tag-min-size, 16px);
  height: var(--maneuvering-components-poi-id-tag-min-size, 16px);
}

.indicator {
  box-sizing: border-box;
  display: inline-block;
  position: relative;
  width: var(--obc-poi-header-indicator-size);
  height: var(--obc-poi-header-indicator-size);
  flex-shrink: 0;
}

.indicator .bar {
  box-sizing: border-box;
  position: absolute;
  background: var(--element-neutral-color);
  border-radius: 999px;
}

.indicator .bar.left {
  width: 16.6667%;
  height: 33.3333%;
  left: 16.6667%;
  top: 33.3333%;
}

.indicator .bar.middle {
  width: 16.6667%;
  height: 66.6667%;
  left: 41.6667%;
  top: 16.6667%;
}

.indicator .bar.right {
  width: 16.6667%;
  height: 33.3333%;
  left: 66.6667%;
  top: 33.3333%;
}

::slotted([slot="indicator"]) {
  width: var(--obc-poi-header-indicator-size);
  height: var(--obc-poi-header-indicator-size);
  flex-shrink: 0;
}

.wrapper.state-enabled ::slotted([slot="indicator"]) {
  color: var(--overlay-element-active-color);
  --element-active-color: var(--overlay-element-active-color);
}

.wrapper.type-id:is(.state-selected, .state-caution, .state-warning)
  ::slotted([slot="indicator"]) {
  color: var(--on-warning-color);
  --element-active-color: var(--on-warning-color);
}

.wrapper.type-id.state-alarm ::slotted([slot="indicator"]) {
  color: var(--overlay-element-active-color);
  --element-active-color: var(--overlay-element-active-color);
}

.wrapper.state-enabled .indicator .bar {
  border-radius: 7px;
  background: var(--overlay-element-active-color);
  box-shadow:
    0 0 0 1px var(--overlay-element-active-inverted-color),
    var(--shadow-flat);
}

.wrapper.type-id:is(.state-selected, .state-caution, .state-warning)
  .indicator
  .bar {
  border-radius: 7px;
  background: var(--on-warning-color);
}

.wrapper.type-id.state-alarm .indicator .bar {
  background: var(--overlay-element-active-color);
}
`,d=a({ObcPoiHeader:()=>h,ObcPoiHeaderSize:()=>f,ObcPoiHeaderState:()=>p,ObcPoiHeaderType:()=>m}),f=function(e){return e.Regular=`regular`,e}({}),p=function(e){return e.Enabled=`enabled`,e.Selected=`selected`,e.Caution=`caution`,e.Warning=`warning`,e.Alarm=`alarm`,e.LevelCritical=`level-critical`,e.LevelHigh=`level-high`,e.LevelMedium=`level-medium`,e.LevelLow=`level-low`,e.LevelDiagnostic=`level-diagnostic`,e}({}),m=function(e){return e.Data=`data`,e.Id=`id`,e}({}),h=class extends n{constructor(...e){super(...e),this.content=`1`,this.label=`Data`,this.size=`regular`,this.state=`enabled`,this.type=`id`,this.hasIndicator=!1}get isDataType(){return this.type===`data`}get isEnabled(){return this.state===`enabled`}get hasSingleCharacterContent(){return this.content?.trim().length===1}renderIndicator(){let t=this.isDataType&&this.isEnabled,n=e`
      <span class="indicator" aria-hidden="true" data-node-id="10534:68353">
        <span class="bar left" data-node-id="10534:68366"></span>
        <span class="bar middle" data-node-id="10534:68365"></span>
        <span class="bar right" data-node-id="10534:68367"></span>
      </span>
    `,r=e`<slot name="indicator">${n}</slot>`;return t?e`<span class="indicator-frame">${r}</span>`:r}renderIdOnly(){return e`<span class="id-only-text">${this.content}</span>`}renderData(){return e`
      <div class="id-pill">
        <span class="id-text">${this.content}</span>
      </div>
      <div class="label-pill">
        <span class="label-text">${this.label}</span>
      </div>
    `}render(){return e`
      <div
        class=${t({wrapper:!0,[`size-${this.size}`]:!0,[`state-${this.state}`]:!0,[`type-${this.type}`]:!0,"single-char-content":this.hasSingleCharacterContent,"has-indicator":this.hasIndicator})}
        data-node-id="10389:51689"
      >
        ${this.isDataType?this.renderData():this.renderIdOnly()}
        ${this.hasIndicator?this.renderIndicator():i}
      </div>
    `}static{this.styles=s(u)}};c([r({type:String})],h.prototype,`content`,void 0),c([r({type:String})],h.prototype,`label`,void 0),c([r({type:String})],h.prototype,`size`,void 0),c([r({type:String})],h.prototype,`state`,void 0),c([r({type:String})],h.prototype,`type`,void 0),c([r({type:Boolean,attribute:`has-indicator`})],h.prototype,`hasIndicator`,void 0),h=c([o(`obc-poi-header`)],h);export{m as n,d as r,p as t};