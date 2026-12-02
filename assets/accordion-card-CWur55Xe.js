import{$r as e,Hn as t,Lr as n,Tr as r,Un as i,Vn as a,Xr as o,Yr as s,ii as c,ni as l,ri as u,ti as d}from"./index-CmsU_36H.js";import{i as f}from"./focus-CeAptUEL.js";var p=d`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;

  /* TODO(designer): confirm the expand duration and curve. */
  --_expand-duration: var(--obc-accordion-expand-duration, 200ms);
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  user-select: none;
}

.wrapper .card-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    align-self: stretch;
    height: fit-content;
    border-radius: var(--ui-components-accordion-border-radius);
    /* The card surface is what the closing panel slides over; snapping it away
       would drop the content onto the page background mid-slide. */
    transition:
      background-color var(--_expand-duration) ease,
      box-shadow var(--_expand-duration) ease;
  }

:is(.wrapper .content-button) {
  cursor: pointer;
}

:is(.wrapper .content-button):focus {
  outline: none;
}

:is(.wrapper .content-button) .header-container {
  border-color: var(--flat-enabled-border-color);
  background-color: var(--flat-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--flat-enabled-border-color);
  --base-background-color: var(--flat-enabled-background-color);
}

.activated:is(.wrapper .content-button) .header-container {
  border-color: var(--flat-activated-border-color);
  background-color: var(--flat-activated-background-color);
  --base-border-color: var(--flat-activated-border-color);
  --base-background-color: var(--flat-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper .content-button):hover .header-container {
    border-color: color-mix(in srgb, var(--flat-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--flat-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper .content-button):active .header-container {
  border-color: var(--flat-pressed-border-color);
  background-color: var(--flat-pressed-background-color);
}

:is(.wrapper .content-button):focus-visible .header-container {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper .content-button):disabled .header-container {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

.disabled:is(.wrapper .content-button) .header-container {
  border-color: var(--flat-disabled-border-color);
  background-color: var(--flat-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-flat-disabled-color) !important;
}

:is(.wrapper .content-button):disabled {
  cursor: not-allowed;
}

.disabled:is(.wrapper .content-button) {
  cursor: not-allowed;
}

.wrapper .content-button {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-active-color);
    border-radius: var(--ui-components-accordion-border-radius);
    background: var(--container-background-color);
    box-shadow: var(--shadow-flat);
    width: 100%;
    padding: 0;
    border: 0;
    overflow: hidden;
    /* The bottom corners square on open; without this they round again while
       the panel is still sliding away. */
    transition:
      border-radius var(--_expand-duration) ease,
      box-shadow var(--_expand-duration) ease;
  }

.wrapper .header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    align-self: stretch;
    border: 1px solid var(--flat-enabled-border-color);
    background: var(--flat-enabled-background-color);
    min-height: var(--global-size-spacing-touch-target-min);
    padding: 0 var(--ui-components-accordion-padding-horizontal);
  }

.wrapper .content-container {
    box-sizing: border-box;
    display: flex;
    width: 100%;
    align-items: center;
  }

.wrapper .container-icon {
    display: flex;
    padding: 4px 0;
    justify-content: center;
    align-items: center;
    color: var(--element-neutral-color);
  }

.wrapper.state-disabled,.wrapper.state-disabled .container-icon,.wrapper.state-disabled .container-labels,.wrapper.state-disabled .status,.wrapper.state-disabled.style-large .label-description {
    color: var(--element-disabled-color);
  }

.wrapper .leading-icon {
    width: var(--ui-components-accordion-icon-size);
    height: var(--ui-components-accordion-icon-size);
  }

.wrapper .container-labels {
    display: flex;
    min-height: 40px;
    padding: 0px var(--ui-components-accordion-label-spacing);
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    flex-grow: 1;
    flex-shrink: 1;
    flex-basis: 0;
    min-width: 0;
  }

.wrapper .container-status,.wrapper .container-type {
    display: flex;
    padding: 0px var(--ui-components-accordion-label-spacing);
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

.wrapper .label-title {
    width: fit-content;
  }

.wrapper .status {
    color: var(--element-neutral-color);
  }

.wrapper .leading-icon,.wrapper .trailing-icon {
    width: var(--ui-components-accordion-icon-size);
    height: var(--ui-components-accordion-icon-size);
    flex-shrink: 0;
  }

.wrapper .trailing-icon {
    transition: transform var(--_expand-duration) ease;
  }

.wrapper.state-expanded .trailing-icon {
    transform: rotate(-180deg);
  }

.wrapper .panel {
    display: grid;
    /* 0fr to 1fr is the only track that eases to content height in every engine. */
    grid-template-rows: 0fr;
    align-self: stretch;
    transition: grid-template-rows var(--_expand-duration) ease;
  }

.wrapper .panel-inner {
    /* The grid item cannot carry the inset: padding holds the track open at
       16px when closed. It clips here, the padding sits one level down. */
    min-height: 0;
    overflow: hidden;
  }

.wrapper .container-content-additional {
    color: var(--element-neutral-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0 16px 16px 16px;
  }

.wrapper.state-expanded .panel {
      grid-template-rows: 1fr;
    }

.wrapper.state-expanded .card-container {
      flex: 1 0 0;
      background: var(--container-background-color);
      box-shadow: 0px 1px 1px 0px rgba(0, 0, 0, 0.2);
    }

.wrapper.state-expanded .content-button {
      border-bottom-right-radius: 0;
      border-bottom-left-radius: 0;
      box-shadow: none;
    }

.wrapper.state-expanded .expanded-content {
      padding: 16px 8px;
    }

.wrapper.style-single-line .content-container {
      padding: 0 8px;
    }

.wrapper.style-large .content-container {
      padding: 4px 8px;
    }

.wrapper.style-large .label-description {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-label-font-weight);
      font-size: var(--global-typography-ui-label-font-size);
      line-height: var(--global-typography-ui-label-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      flex: 0 0 auto;
      width: 100%;
      overflow: hidden;
      color: var(--element-neutral-color);
      text-overflow: ellipsis;
      white-space: nowrap;
      text-align: left;
    }

.wrapper.position-top .content-button {
      border-bottom-right-radius: 0;
      border-bottom-left-radius: 0;
    }

.wrapper.position-top .card-container {
      border-bottom-right-radius: 0;
      border-bottom-left-radius: 0;
    }

.wrapper.position-bottom .content-button {
      border-top-right-radius: 0;
      border-top-left-radius: 0;
    }

.wrapper.position-bottom .card-container {
      border-top-right-radius: 0;
      border-top-left-radius: 0;
    }

.wrapper.position-center .content-button {
      border-radius: 0;
    }

.wrapper.position-center .card-container {
      border-radius: 0;
    }

.alert {
  pointer-events: none;

  /* z-index follows ALERT_SEVERITY_PRIORITY: more severe statuses stack on top. */
}

.alert.alert-level-critical {
    z-index: 8;
  }

.alert.alert-alarm {
    z-index: 7;
  }

.alert.alert-level-high {
    z-index: 6;
  }

.alert.alert-warning {
    z-index: 5;
  }

.alert.alert-level-medium {
    z-index: 4;
  }

.alert.alert-caution {
    z-index: 3;
  }

.alert.alert-level-low {
    z-index: 2;
  }

.alert.alert-level-diagnostic {
    z-index: 1;
  }

@media (prefers-reduced-motion: reduce) {
  .wrapper .panel,
  .wrapper .card-container,
  .wrapper .content-button,
  .wrapper .trailing-icon {
    transition: none;
  }
}
`,m=function(e){return e.SingleLine=`single-line`,e.Large=`large`,e}({}),h=function(e){return e.top=`top`,e.bottom=`bottom`,e.center=`center`,e.regular=`regular`,e}({}),g=class extends o{constructor(...e){super(...e),this.cardTitle=``,this.description=``,this.statusLabel=``,this.expanded=!1,this.disabled=!1,this.hasAlert=!1,this.hasDescription=!1,this.hasStatusLabel=!1,this.hasLeadingIcon=!1,this.position=`regular`,this.size=`single-line`,this.alertFrameType=i.Regular,this.alertFrameThickness=t.Small,this.alertFrameStatus=n.Alarm,this.alertFrameMode=a.ackedActive,this.showAlertCategoryIcon=!0,this.showAlertIcon=!1}get shouldShowDescription(){return this.size===`large`&&this.hasDescription&&this.description.trim()!==``}handleToggle(){this.disabled||(this.expanded=!this.expanded,this.dispatchEvent(new CustomEvent(`accordion-toggle`,{detail:{expanded:this.expanded,cardTitle:this.cardTitle}})))}willUpdate(e){if(!e.has(`expanded`)||this.expanded)return;let t=this.shadowRoot?.querySelector(`.panel`);t&&f(t,this.shadowRoot?.querySelector(`.content-button`),this.shadowRoot?.querySelector(`.wrapper`))}renderContentMain(){return e`
      <div class="header-container">
        <div class="content-container">
          ${this.hasLeadingIcon?e`
                  <div class="container-icon">
                    <slot name="leading-icon"></slot>
                  </div>
                `:``}
          <div class="container-labels">
            <div class="label-title">${this.cardTitle}</div>
            ${this.shouldShowDescription?e`
                    <div class="label-description">${this.description}</div>
                  `:``}
          </div>
          ${this.hasStatusLabel?e`
                  <div class="container-status">
                    <div class="status">${this.statusLabel}</div>
                  </div>
                `:``}
          <div class="trailing-icon">
            <obi-chevron-down-google></obi-chevron-down-google>
          </div>
        </div>
      </div>
    `}renderContentAdditional(){return e`
      <div class="panel" id="accordion-content" ?inert=${!this.expanded}>
        <div class="panel-inner">
          <div class="container-content-additional">
            <slot name="expanded-content"></slot>
          </div>
        </div>
      </div>
    `}isShartEdgeBottom(){return this.position===`top`||this.position===`center`}isShartEdgeTop(){return this.position===`bottom`||this.position===`center`}render(){return e`
      <div
        tabindex="-1"
        class=${r({wrapper:!0,"state-expanded":this.expanded,"state-collapsed":!this.expanded,"state-disabled":this.disabled,"style-single-line":this.size===`single-line`,"style-large":this.size===`large`,"position-top":this.position===`top`,"position-bottom":this.position===`bottom`,"position-center":this.position===`center`})}
        style="position: relative;"
      >
        <div class="card-container">
          <button
            class="content-button"
            @click=${this.handleToggle}
            ?disabled=${this.disabled}
            aria-expanded=${this.expanded}
            aria-controls="accordion-content"
          >
            ${this.renderContentMain()}
          </button>

          ${this.renderContentAdditional()}
        </div>

        ${this.hasAlert?e`
                <obc-alert-frame
                  class="alert alert-${this.alertFrameStatus}"
                  .sharpEdgeTopLeft=${this.isShartEdgeTop()}
                  .sharpEdgeTopRight=${this.isShartEdgeTop()}
                  .sharpEdgeBottomLeft=${this.isShartEdgeBottom()}
                  .sharpEdgeBottomRight=${this.isShartEdgeBottom()}
                  .type=${this.alertFrameType}
                  .thickness=${this.alertFrameThickness}
                  .status=${this.alertFrameStatus}
                  .mode=${this.alertFrameMode}
                  .showAlertCategoryIcon=${this.showAlertCategoryIcon}
                  .showIcon=${this.showAlertIcon}
                >
                  <slot name="alert-icon" slot="icon"></slot>
                  <slot name="alert-label" slot="label"></slot>
                  <slot name="alert-timer" slot="timer"></slot>
                </obc-alert-frame>
              `:``}
      </div>
    `}static{this.styles=l(p)}};u([s({type:String})],g.prototype,`cardTitle`,void 0),u([s({type:String})],g.prototype,`description`,void 0),u([s({type:String})],g.prototype,`statusLabel`,void 0),u([s({type:Boolean})],g.prototype,`expanded`,void 0),u([s({type:Boolean})],g.prototype,`disabled`,void 0),u([s({type:Boolean})],g.prototype,`hasAlert`,void 0),u([s({type:Boolean})],g.prototype,`hasDescription`,void 0),u([s({type:Boolean})],g.prototype,`hasStatusLabel`,void 0),u([s({type:Boolean})],g.prototype,`hasLeadingIcon`,void 0),u([s({type:String})],g.prototype,`position`,void 0),u([s({type:String})],g.prototype,`size`,void 0),u([s({type:String})],g.prototype,`alertFrameType`,void 0),u([s({type:String})],g.prototype,`alertFrameThickness`,void 0),u([s({type:String})],g.prototype,`alertFrameStatus`,void 0),u([s({type:String})],g.prototype,`alertFrameMode`,void 0),u([s({type:Boolean,attribute:!1})],g.prototype,`showAlertCategoryIcon`,void 0),u([s({type:Boolean})],g.prototype,`showAlertIcon`,void 0),g=u([c(`obc-accordion-card`)],g);export{m as AccordionSize,g as ObcAccordionCard,h as Position};