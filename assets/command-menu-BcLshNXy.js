import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c,yr as l}from"./index-h7jRc6dQ.js";import"./icon-command-in-FRbcvw2h.js";import"./start-stop-switch-C9foOqjx.js";var u=c`* {
    -webkit-tap-highlight-color: transparent;
}

:host([popover]) {
    /* The browser pins a popover to all four edges and lets the automatic
       margins centre it. Unpinning drops it back where it would normally sit,
       for the consumer to position from. */
    inset: auto;
    margin: 0;

    padding: 0;
    border: none;
    background: none;
    color: inherit;

    /* The menus scroll their own content. */
    overflow: visible;

    /* The browser shrink-wraps a popover to its contents. */
    width: auto;
    height: auto;
  }

.card {
  border-radius: 8px;
  background: var(--container-global-color, #fcfcfc);
  /* Shadow/Floating */
  box-shadow: var(--shadow-floating);
  display: flex;
  flex-direction: column;
  padding: var(--app-components-command-menu-padding-vertical)
    var(--app-components-command-menu-padding-horizontal)
    var(--app-components-command-menu-margin-vertical)
    var(--app-components-command-menu-margin-horizontal);
  box-sizing: border-box;
  width: 360px;
  gap: 8px;
}

.title-container {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-overline-font-weight);
  font-size: var(--global-typography-ui-overline-font-size);
  line-height: var(--global-typography-ui-overline-line-height);
  letter-spacing: var(--global-typography-ui-overline-letter-spacing);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-neutral-color);
  padding: var(--app-components-command-menu-margin-vertical)
    calc(
      var(--app-components-command-menu-margin-horizontal) +
        var(--app-components-system-menu-padding-horizontal)
    )
    var(--app-components-command-menu-padding-vertical)
    calc(
      var(--app-components-command-menu-margin-horizontal) +
        var(--app-components-system-menu-padding-horizontal)
    );
}

.command-container {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: var(--app-components-command-menu-padding-vertical)
    var(--app-components-command-menu-margin-vertical)
    var(--app-components-command-menu-margin-vertical)
    var(--app-components-command-menu-margin-vertical);
}

.value-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: calc(2 * var(--app-components-system-menu-padding-vertical)) 0px;
}

.icon.command {
  width: var(--app-components-command-menu-icon-size-large);
  height: var(--app-components-command-menu-icon-size-large);
  color: var(--element-neutral-color);
}

.in-command .icon.command {
  color: var(--instrument-enhanced-secondary-color);
}

.value {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  color: var(--element-active-color);
}

.value .status {
    font-family: var(--global-typography-font-family);
    font-weight: var(
    --global-typography-instrument-value-large-font-weight-active
  );
    font-size: var(--global-typography-instrument-value-large-font-size);
    line-height: var(--global-typography-instrument-value-large-line-height);
    letter-spacing: var(
    --global-typography-instrument-value-large-letter-spacing
  );
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.value .description {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

:is(.value .description) .divider {
      width: 1px;
      height: 16px;
      background-color: var(--border-divider-color);
    }

.no-command.has-location .description {
  background: var(--caution-enabled-background-color);
  padding: 0px 8px;
  border-radius: 4px;
}

:is(.no-command.has-location .description) .command-description {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }
`,d=class extends n{constructor(...e){super(...e),this.softDismiss=!1,this.open=!1,this.softDismissController=new l(this),this.inCommand=!1,this.showLocation=!0}render(){return e`
      <div
        class=${t({card:!0,"in-command":this.inCommand,"no-command":!this.inCommand,"has-location":this.showLocation})}
      >
        <div class="title-container">Command</div>
        <div class="command-container">
          <div class="value-container">
            <div class="icon command">
              <slot name="command-icon"></slot>
            </div>
            <div class="value">
              <div class="status">
                <slot name="command-status"></slot>
              </div>
              <div class="description">
                <div class="command-description">
                  <slot name="command-description"></slot>
                </div>
                ${this.showLocation?e` <div class="divider"></div>
                        <div class="command-location">
                          <slot name="command-location"></slot>
                        </div>`:i}
              </div>
            </div>
          </div>
          <div class="action-container">
            <obc-start-stop-switch
              @change=${this.onChange}
              .checked=${this.inCommand}
              .size=${`large`}
            >
              <div slot="to-checked-action-label">
                <slot name="toogle-action-to-in-command-label"></slot>
              </div>
              <div slot="to-unchecked-action-label">
                <slot name="toogle-action-to-no-command-label"></slot>
              </div>
              <div slot="checked-state-label">
                <slot name="toogle-state-in-command-label"></slot>
              </div>
              <div slot="checked-state-icon">
                <slot name="toogle-state-in-command-icon">
                  <obi-command-in></obi-command-in>
                </slot>
              </div>
              <div slot="unchecked-state-label">
                <slot name="toogle-state-no-command-label"></slot>
              </div>
            </obc-start-stop-switch>
          </div>
        </div>
      </div>
    `}onChange(e){e.stopPropagation();let t=e.detail.checked;this.inCommand=t,this.dispatchEvent(new CustomEvent(`change`,{detail:{inCommand:t},bubbles:!0,composed:!0}))}static{this.styles=o(u)}};s([r({type:Boolean})],d.prototype,`softDismiss`,void 0),s([r({type:Boolean})],d.prototype,`open`,void 0),s([r({type:Boolean})],d.prototype,`inCommand`,void 0),s([r({type:Boolean,attribute:!1})],d.prototype,`showLocation`,void 0),d=s([a(`obc-command-menu`)],d);export{d as ObcCommandMenu};