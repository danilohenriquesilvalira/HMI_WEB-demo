import{$r as e,Cr as t,Sr as n,Tr as r,Xr as i,Yr as a,Zr as o,ai as s,ii as c,ni as l,ri as u,ti as d,wr as f}from"./index-BEPnIv44.js";var p=d`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: flex;
  flex: 1 1 240px;
  min-width: 0;
  box-sizing: border-box;
}

:host([hug]) {
  flex: none;
  width: fit-content;
}

.wrapper {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.wrapper:focus {
  outline: none;
}

.wrapper.activated {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

.wrapper:hover {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

.wrapper:active {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

.wrapper:focus-visible {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

.wrapper:disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper.disabled {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.wrapper {
  user-select: none;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--menu-navigation-components-tab-item-touch-target-size);
  user-select: none;
  box-sizing: border-box;
  width: 100%;
  border: none;
  padding-left: var(--menu-navigation-components-tab-item-padding-horizontal);
  padding-right: var(--menu-navigation-components-tab-item-padding-horizontal);
}

.wrapper.hug:not(.has-close) {
    padding-left: var(--menu-navigation-components-tab-item-padding-horizontal);
    padding-right: var(
      --menu-navigation-components-tab-item-padding-horizontal
    );
  }

.wrapper.has-close {
    padding-right: 0;
    padding-left: var(--menu-navigation-components-tab-item-padding-horizontal);
  }

.wrapper.center-content .content {
    justify-content: center;
  }

.wrapper.center-content .text-content {
    flex: 0 1 auto;
  }

.wrapper.center-content .title,.wrapper.center-content .subtitle {
    text-align: center;
  }

.wrapper.hug {
    width: fit-content;
    min-width: 140px;
  }

.wrapper.disabled .title,.wrapper.disabled .subtitle,.wrapper.disabled .leading-icon {
    color: var(--on-flat-disabled-color);
  }

.wrapper .badges {
    display: flex;
    align-items: center;
    gap: 4px;
    position: relative;
  }

.wrapper .badge {
    position: relative;
  }

.wrapper:not(.hug) .badges {
    right: 0;
  }

.wrapper .content {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    position: relative;
    min-width: 0;
    width: 100%;
  }

.wrapper .text-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
  }

.wrapper .leading-icon {
    width: var(--menu-navigation-components-tab-item-icon-size);
    height: var(--menu-navigation-components-tab-item-icon-size);
    color: var(--on-flat-neutral-color);
    flex-shrink: 0;
  }

.wrapper .title,.wrapper .subtitle {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
    padding: 0 var(--menu-navigation-components-tab-item-label-spacing);
    color: var(--on-flat-neutral-color);
  }

.wrapper .subtitle {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper .divider {
    width: 1px;
    height: var(--menu-navigation-components-tab-action-button-divider-height);
    flex-shrink: 0;
    color: var(--border-divider-color);
    fill: var(--border-divider-color);
    background-color: var(--border-divider-color);
    position: absolute;
  }

.wrapper.has-divider::before {
    content: "";
    position: absolute;
    left: 0;
    width: 1px;
    height: var(--menu-navigation-components-tab-action-button-divider-height);
    background: var(--border-divider-color);
  }

.wrapper.hug.has-close .content {
    flex: 1;
    justify-content: flex-start;
  }

:host([checked]) .wrapper {
  background: var(--container-global-color);
  border-right: 1px solid var(--border-divider-color);
  border-left: 1px solid var(--border-divider-color);
  border-color: var(--border-divider-color);
}

:is(:host([checked]) .wrapper) .leading-icon {
    color: var(--instrument-enhanced-secondary-color);
  }

.disabled:is(:host([checked]) .wrapper) .leading-icon {
    color: var(--on-flat-disabled-color);
  }

:is(:host([checked]) .wrapper) .title {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }
`,m=s({ObcTabItem:()=>h}),h=class extends i{constructor(...e){super(...e),this.hug=!1,this.centerContent=!1,this.checked=!1,this.hasClose=!1,this.hasLeadingIcon=!1,this.hasTitle=!1,this.hasDivider=!1,this.badges=[],this.hasBadge=!1,this.icon=`placeholder`,this.title=`Tab title`,this.showSubtitle=!1,this.subtitle=``,this.disabled=!1,this.focusable=!0,this.panel=null,this.badgeType=f.regular,this.badgeSize=t.regular,this.badgeShowNumber=!0,this.badgeCount=0,this.showLeadingBadgeIcon=!1}handleClick(e){if(this.disabled){e.preventDefault();return}let t=new CustomEvent(`tab-click`,{detail:{title:this.title},bubbles:!0,composed:!0});this.dispatchEvent(t)}handleClose(e){e.stopPropagation();let t=new CustomEvent(`tab-close`,{detail:{title:this.title},bubbles:!0,composed:!0});this.dispatchEvent(t)}focus(e){(this.shadowRoot?.querySelector(`.wrapper`))?.focus(e)}handleKeyDown(e){let t=this.shadowRoot?.querySelector(`.close-button`);t&&e.composedPath().includes(t)||(e.key===`Delete`?this.hasClose&&!this.disabled&&(e.preventDefault(),this.handleClose(e)):(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.handleClick(e)))}updated(e){if(e.has(`panel`)){let e=this.shadowRoot?.querySelector(`[role="tab"]`);e&&(e.ariaControlsElements=this.panel?[this.panel]:null)}}get effectiveBadges(){return this.badges.length>0?this.badges:this.hasBadge?[{type:this.badgeType||f.regular,size:this.badgeSize||t.regular,count:this.badgeShowNumber?this.badgeCount:void 0,showIcon:this.showLeadingBadgeIcon,iconSlotName:this.showLeadingBadgeIcon?`badge-icon`:void 0}]:[]}renderBadge(n){return e`
      <obc-badge
        class="badge"
        .number=${n.count??0}
        .type=${n.type||f.regular}
        .size=${n.size||t.regular}
        .showNumber=${n.count!==void 0}
        .showIcon=${n.showIcon??!1}
      >
        ${n.iconSlotName?e`<slot name=${n.iconSlotName} slot="badge-icon"></slot>`:o}
      </obc-badge>
    `}render(){let t=this.effectiveBadges,i=t.length>0,a={wrapper:!0,hug:this.hug,"has-close":this.hasClose,"has-leading-icon":this.hasLeadingIcon,"has-title":this.hasTitle,"has-divider":this.hasDivider&&!this.checked,"has-badge":i,"has-subtitle":this.showSubtitle,disabled:this.disabled,"center-content":this.centerContent};return e`
      <div
        class=${r(a)}
        role="tab"
        aria-selected=${this.checked}
        aria-disabled=${n(this.disabled?`true`:void 0)}
        aria-keyshortcuts=${n(this.hasClose&&!this.disabled?`Delete`:void 0)}
        tabindex=${this.disabled?-1:this.focusable?0:-1}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="content">
          ${this.hasLeadingIcon?e`
                  <div class="leading-icon">
                    <slot name="leading-icon"></slot>
                  </div>
                `:o}
          ${this.hasTitle?e`
                  <div class="text-content">
                    <div class="title">
                      <slot name="title">${this.title}</slot>
                    </div>
                    ${this.showSubtitle&&this.subtitle?e`<div class="subtitle">${this.subtitle}</div>`:o}
                  </div>
                `:o}
          ${this.centerContent&&i?e`<div class="badges">
                  ${t.map(e=>this.renderBadge(e))}
                </div>`:o}
        </div>
        ${!this.centerContent&&i?e`<div class="badges">
                ${t.map(e=>this.renderBadge(e))}
              </div>`:o}
        ${this.hasClose?e`
                <obc-icon-button
                  class="close-button"
                  variant="flat"
                  @click=${this.handleClose}
                  aria-label="Close tab"
                  .focusable=${!1}
                  .disabled=${this.disabled}
                  ><obi-close-google></obi-close-google
                ></obc-icon-button>
              `:o}
      </div>
    `}static{this.styles=l(p)}};u([a({type:Boolean,reflect:!0})],h.prototype,`hug`,void 0),u([a({type:Boolean})],h.prototype,`centerContent`,void 0),u([a({type:Boolean,reflect:!0})],h.prototype,`checked`,void 0),u([a({type:Boolean,attribute:`has-close`})],h.prototype,`hasClose`,void 0),u([a({type:Boolean,attribute:`has-leading-icon`})],h.prototype,`hasLeadingIcon`,void 0),u([a({type:Boolean,attribute:`has-title`})],h.prototype,`hasTitle`,void 0),u([a({type:Boolean,attribute:`has-divider`})],h.prototype,`hasDivider`,void 0),u([a({type:Array,attribute:!1})],h.prototype,`badges`,void 0),u([a({type:Boolean,attribute:`has-badge`})],h.prototype,`hasBadge`,void 0),u([a({type:String})],h.prototype,`icon`,void 0),u([a({type:String})],h.prototype,`title`,void 0),u([a({type:Boolean,attribute:`show-subtitle`})],h.prototype,`showSubtitle`,void 0),u([a({type:String})],h.prototype,`subtitle`,void 0),u([a({type:Boolean})],h.prototype,`disabled`,void 0),u([a({type:Boolean,attribute:!1})],h.prototype,`focusable`,void 0),u([a({attribute:!1})],h.prototype,`panel`,void 0),u([a({type:String})],h.prototype,`badgeType`,void 0),u([a({type:String})],h.prototype,`badgeSize`,void 0),u([a({type:Boolean,attribute:!1})],h.prototype,`badgeShowNumber`,void 0),u([a({type:Number})],h.prototype,`badgeCount`,void 0),u([a({type:Boolean})],h.prototype,`showLeadingBadgeIcon`,void 0),h=u([c(`obc-tab-item`)],h);export{m as t};