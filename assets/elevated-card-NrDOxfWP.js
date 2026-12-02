import{Sr as e,Tr as t,Xr as n,Yr as r,Zr as i,cr as a,ii as o,ni as s,or as c,ri as l,ti as u}from"./index-thUkKZhw.js";var d=u`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

.wrapper {
  user-select: none;
}

.wrapper:not(:has(.info)) {
  background: var(--container-background-color);
}

.button {
  overflow: hidden;
  width: 100%;
  height: 100%;
  min-height: var(--ui-components-elevated-card-touch-target-min);
  appearance: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: left;
  padding: 0;
  border-width: 0 !important;
  background-color: transparent;
  text-decoration: none;
}

.button.compact {
    min-height: 56px;
  }

.button,
.wrapper {
  border-top-left-radius: var(--elevated-card-border-radius-top-left);
  border-top-right-radius: var(--elevated-card-border-radius-top-right);
  border-bottom-left-radius: var(--elevated-card-border-radius-bottom-left);
  border-bottom-right-radius: var(--elevated-card-border-radius-bottom-right);
}

.center:is(.button,.wrapper),.bottom:is(.button,.wrapper) {
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }

.center:is(.button,.wrapper),.top:is(.button,.wrapper) {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }

.button:not(.info) {
  box-shadow: var(--shadow-flat);
}

.button.not-clickable:not(.info) {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.button:not(.info):not(.not-clickable) {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.button:not(.info):not(.not-clickable):focus {
  outline: none;
}

.button.activated:not(.info):not(.not-clickable) {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.button:not(.info):not(.not-clickable):hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.button:not(.info):not(.not-clickable):active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.button:not(.info):not(.not-clickable):focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.button:not(.info):not(.not-clickable):disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.button.disabled:not(.info):not(.not-clickable) {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.top.border.button,
.center.border.button {
  border-bottom: 1px solid var(--border-outline-color) !important;
}

.bottom.border.button {
  border-top: 1px solid var(--border-outline-color) !important;
}

.content-container {
  width: 100%;
  height: 100%;
  display: flex;
  padding: var(--ui-components-elevated-card-padding-vertical)
    var(--ui-components-elevated-card-margin-horizontal);
  align-items: center;
  align-self: stretch;
  background: var(--flat-enabled-background-color);
}

.container-content {
  height: 100%;
  display: flex;
  align-items: baseline;
  flex-grow: 1;
  min-width: 0;
}

.content {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding-right: var(--ui-components-elevated-card-label-spacing);
}

.has-graphic .content-container {
  min-height: var(--ui-components-elevated-card-touch-target-min);
}

.has-leading-icon .leading-icon {
  display: block;
  align-self: center;
  width: calc(
    var(--ui-components-elevated-card-icon-size) +
      var(--ui-components-rich-button-label-spacing)
  );
  height: var(--ui-components-elevated-card-icon-size);
  padding-right: var(--ui-components-rich-button-label-spacing);
  color: var(--element-neutral-color);
  flex-shrink: 0;
  flex-grow: 0;
}

.has-trailing-icon .trailing-icon {
  width: calc(
    var(--ui-components-elevated-card-icon-size) +
      var(--ui-components-rich-button-label-spacing)
  );
  height: var(--ui-components-elevated-card-icon-size);
  padding-left: var(--ui-components-elevated-card-label-spacing);
  color: var(--element-neutral-color);
  flex-shrink: 0;
  flex-grow: 0;
}

::slotted([slot="label"]) {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-active-color);
}

.direct-action ::slotted([slot="label"]) {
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

::slotted([slot="description"]) {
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

.double-line ::slotted([slot="description"]) {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.has-status .status {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  padding: 0 var(--ui-components-elevated-card-label-spacing);
}

.graphic {
  width: 100%;
}

.graphic-border .graphic {
  border-bottom: 1px solid var(--border-outline-color);
  margin-bottom: -1px;
}

.info .graphic {
  border-radius: var(--ui-components-elevated-card-border-radius)
    var(--ui-components-elevated-card-border-radius) 0 0;
  box-shadow: var(--shadow-flat);
  overflow: hidden;
}
`,f=function(e){return e.Regular=`regular`,e.Top=`top`,e.Bottom=`bottom`,e.Center=`center`,e}({}),p=function(e){return e.SingleLine=`single-line`,e.DoubleLine=`double-line`,e.MultiLine=`multi-line`,e}({}),m=function(e){return e.Button=`button`,e.Anchor=`a`,e.Article=`article`,e.Div=`div`,e}({}),h=class extends n{constructor(...e){super(...e),this.position=`regular`,this.size=`single-line`,this.isClickable=!0,this.info=!1,this.graphicBorder=!1,this.border=!1,this.hasAction=!1,this.hasLeadingIcon=!1,this.hasTrailingIcon=!1,this.hasGraphic=!1,this.hasStatus=!1,this.compact=!1,this.directAction=!1}render(){let n=this.href?c`a`:c`button`;if(n=this.isClickable?n:c`article`,this.overrideTag!==void 0)switch(this.overrideTag){case`a`:n=c`a`;break;case`button`:n=c`button`;break;case`article`:n=c`article`;break;case`div`:n=c`div`;break;default:throw Error(`Invalid tag`)}return this.hasAction&&(n=c`article`,this.isClickable=!1),a`
    <div class="wrapper ${this.position}">
        <${n} class=${t({button:!0,[this.position]:!0,[this.size]:!0,"graphic-border":this.graphicBorder,info:this.info,border:this.border,"has-leading-icon":this.hasLeadingIcon,"has-trailing-icon":this.hasTrailingIcon,"has-graphic":this.hasGraphic,"has-status":this.hasStatus,"not-clickable":!this.isClickable,"has-action":this.hasAction,compact:this.compact,"direct-action":this.directAction})}
        part="wrapper" href=${e(this.href)} target=${e(this.target)}>
          ${this.hasGraphic?a`<div class="graphic"><slot name="graphic"></slot></div>`:i}
          <div class="content-container" part="content-container">
            <div class="container-content">
              ${this.hasLeadingIcon?a`<div class="leading-icon" part="leading-icon">
                      <slot name="leading-icon"></slot>
                    </div>`:i}
              <div class="content" part="label">
                <slot name="label"></slot>
                ${this.size===`single-line`?i:a`<slot name="description"></slot>`}
              </div>
            </div>
            ${this.hasStatus?a`<div class="status" part="status">
                    <slot name="status"></slot>
                  </div>`:i}
            ${this.hasAction?a`<obc-button
                    variant="normal"
                    class="action"
                    part="action"
                    @click=${()=>{this.dispatchEvent(new CustomEvent(`action-click`))}}
                  >
                    <slot name="action"></slot>
                  </obc-button>`:i}
            ${this.hasTrailingIcon?a`<div class="trailing-icon" part="trailing-icon">
                    <slot name="trailing-icon"></slot>
                  </div>`:i}
          </div>
        </${n}>
        </div>
    `}static{this.styles=s(d)}};l([r({type:String})],h.prototype,`position`,void 0),l([r({type:String})],h.prototype,`size`,void 0),l([r({type:String})],h.prototype,`overrideTag`,void 0),l([r({type:Boolean,attribute:!1})],h.prototype,`isClickable`,void 0),l([r({type:Boolean})],h.prototype,`info`,void 0),l([r({type:Boolean})],h.prototype,`graphicBorder`,void 0),l([r({type:Boolean})],h.prototype,`border`,void 0),l([r({type:Boolean})],h.prototype,`hasAction`,void 0),l([r({type:Boolean})],h.prototype,`hasLeadingIcon`,void 0),l([r({type:Boolean})],h.prototype,`hasTrailingIcon`,void 0),l([r({type:Boolean})],h.prototype,`hasGraphic`,void 0),l([r({type:Boolean})],h.prototype,`hasStatus`,void 0),l([r({type:Boolean})],h.prototype,`compact`,void 0),l([r({type:Boolean})],h.prototype,`directAction`,void 0),l([r({type:String})],h.prototype,`href`,void 0),l([r({type:String})],h.prototype,`target`,void 0),h=l([o(`obc-elevated-card`)],h);export{h as ObcElevatedCard,f as ObcElevatedCardPosition,p as ObcElevatedCardSize,m as ObcElevatedCardTag};