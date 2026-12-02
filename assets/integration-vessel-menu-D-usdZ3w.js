import{$r as e,Tr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-ChT0uVmO.js";import"./icon-placeholder-L5MHir1k.js";var c=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
}

.wrapper {
  border-color: var(--integration-normal-enabled-border-color);
  background-color: var(--integration-normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  --base-border-color: var(--integration-normal-enabled-border-color);
  --base-background-color: var(--integration-normal-enabled-background-color);
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  background: var(--container-global-color);
  border-radius: var(
    --app-components-integration-system-dropdown-menu-border-radius
  );
  border: 2px solid var(--integration-border-menu-outline-color);
  box-shadow: var(--shadow-floating-x) var(--shadow-floating-y)
    var(--shadow-floating-blur) var(--shadow-raised-spread)
    var(--shadow-floating-color);
}

.footer-container {
  width: 100%;
  display: flex;
  align-items: center;
  align-self: stretch;
  height: var(
    --app-components-integration-system-dropdown-menu-action-container-height
  );
  padding: var(--app-components-integration-system-menu-padding-vertical)
    var(--app-components-integration-system-menu-padding-horizontal);
  gap: var(--app-components-integration-system-menu-action-spacing);
  border-top: 1px solid var(--border-divider-color);
  background: var(--container-global-color);
  border-radius: 12px;
}

.footer-container.hidden {
    display: none;
  }

.content-area {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  align-self: stretch;
  border-radius: 8px;
}

.content-area.hidden {
    display: none;
  }

.footer-container slot[name="buttons"]::slotted(*) {
  display: flex;
  flex: 1 1 0px;
  width: 100%;
  white-space: nowrap;
}

.footer-container slot[name="buttons"]::slotted(:not(obc-button)) {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(auto, 1fr);
  gap: var(--app-components-integration-system-menu-action-spacing);
}

.buttons-slot,
.content-slot {
  display: contents;
}

.content-container {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  align-self: stretch;
  min-height: 0;
  flex: 1;
  border-radius: 8px;
}

.content-container.hidden {
    display: none;
  }

.alertlist {
  width: 100%;
  height: 100%;
}

.leading-icon {
  color: var(--integration-on-normal-neutral-color);
}

.container-title {
  color: var(--integration-on-normal-neutral-color);
}
`,l=class extends n{constructor(...e){super(...e),this.hasActions=!0,this.hasAlertList=!0,this.hasContent=!0}render(){return e`
      <div class="wrapper">
        <div
          class=${t({"footer-container":!0,hidden:!this.hasActions})}
        >
          <slot name="buttons" class="buttons-slot"></slot>
        </div>
        <div
          class=${t({"content-area":!0,hidden:!this.hasContent})}
        >
          <slot name="content" class="content-slot"></slot>
        </div>
        <div
          class=${t({"content-container":!0,hidden:!this.hasAlertList})}
        >
          <obc-alert-list class="alertlist"
            ><slot name="alarms"></slot>
            <div slot="empty-icon">
              <obi-unacknowledged></obi-unacknowledged>
            </div>
            <div slot="empty-title">
              <span>No alerts</span>
            </div>
          </obc-alert-list>
        </div>
      </div>
    `}static{this.styles=a(c)}};o([r({type:Boolean,attribute:!1})],l.prototype,`hasActions`,void 0),o([r({type:Boolean,attribute:!1})],l.prototype,`hasAlertList`,void 0),o([r({type:Boolean,attribute:!1})],l.prototype,`hasContent`,void 0),l=o([i(`obc-integration-vessel-menu`)],l);export{l as ObcIntegrationVesselMenu};