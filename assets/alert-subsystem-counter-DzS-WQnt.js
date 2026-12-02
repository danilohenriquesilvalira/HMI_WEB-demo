import{$r as e,Jr as t,Tr as n,Xr as r,Yr as i,ii as a,ni as o,ri as s,ti as c}from"./index-h7jRc6dQ.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
}

.frame {
  box-sizing: border-box; /* the host width is the frame width, border included */
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  border-radius: 6px;
  background: var(--container-section-color);
  border: 1px solid var(--border-outline-color);
}

.frame.orientation-vertical {
  flex-direction: column;
  align-items: stretch;
}

.leading-container {
  display: flex;
  flex: 1 0 0; /* takes the width the badges leave over, so the label can truncate */
  align-items: center;
  gap: 4px;
  min-width: 0; /* lets the label shrink below its text width */
}

.icon {
  flex-shrink: 0;
  width: var(--global-size-spacing-icon-icon-size-regular);
  height: var(--global-size-spacing-icon-icon-size-regular);
  color: var(--on-indent-neutral-color);
}

.icon.no-icon {
  display: none; /* collapses the flex gap too, so an iconless counter has no leading hole */
}

.label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  flex: 1 0 0;
  min-width: 0; /* required for text-overflow to kick in inside a flex item */
  padding-left: 4px;
  color: var(--element-inactive-color);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.frame.has-alert .label {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-active-font-weight);
  font-size: var(--global-typography-ui-body-active-font-size);
  line-height: var(--global-typography-ui-body-active-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--on-indent-active-color);
}

.trailing-container {
  display: flex;
  flex-shrink: 0; /* badges keep their size; the label is what gives way */
  align-items: center;
  gap: 4px;
}

.frame.orientation-horizontal .trailing-container {
  justify-content: flex-end;
}

.frame.orientation-vertical .trailing-container {
  align-self: flex-start; /* hugs its content under the label instead of stretching across the frame */
}

.frame:not(.has-alert) .trailing-container {
  justify-content: center;
  /* same row height as the large badges it stands in for */
  height: var(--ui-components-badge-min-size-large);
  padding: 0 8px;
}

.empty {
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-label-font-weight);
  font-size: var(--global-typography-ui-label-font-size);
  line-height: var(--global-typography-ui-label-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-inactive-color);
  white-space: nowrap;
}
`,u=function(e){return e.Horizontal=`horizontal`,e.Vertical=`vertical`,e}({}),d=class extends r{constructor(...e){super(...e),this.label=``,this.orientation=`horizontal`,this.hasAlert=!1,this.emptyText=`No alerts`,this.hasIcon=!1}handleIconSlotChange(e){let t=e.target;this.hasIcon=t.assignedNodes({flatten:!0}).length>0}render(){return e`
      <div
        class=${n({frame:!0,[`orientation-`+this.orientation]:!0,"has-alert":this.hasAlert})}
      >
        <div class="leading-container">
          <div class=${n({icon:!0,"no-icon":!this.hasIcon})}>
            <slot name="icon" @slotchange=${this.handleIconSlotChange}></slot>
          </div>
          <div class="label">${this.label}</div>
        </div>
        <div class="trailing-container">
          ${this.hasAlert?e`<slot name="badges" class="badges"></slot>`:e`<span class="empty">${this.emptyText}</span>`}
        </div>
      </div>
    `}static{this.styles=o(l)}};s([i({type:String})],d.prototype,`label`,void 0),s([i({type:String})],d.prototype,`orientation`,void 0),s([i({type:Boolean})],d.prototype,`hasAlert`,void 0),s([i({type:String})],d.prototype,`emptyText`,void 0),s([t()],d.prototype,`hasIcon`,void 0),d=s([a(`obc-alert-subsystem-counter`)],d);export{d as ObcAlertSubsystemCounter,u as ObcAlertSubsystemCounterOrientation};