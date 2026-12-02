import{$r as e,Ar as t,Br as n,Gr as r,Hr as i,Pr as a,Ur as o,Wr as s,Xr as c,Yr as l,ii as u,jr as d,kr as f,ni as p,qr as m,ri as h,ti as g}from"./index-BM83JqvP.js";import{t as _}from"./table-C2lHn6je.js";var v=g`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  user-select: none;
}

.alert-list {
  min-height: 0;
  flex-grow: 0;
}

.spacer {
  flex-grow: 1;
}

.action {
  display: flex;
  height: var(--app-components-tool-bar-touch-target-size);
  padding: 0px var(--app-components-alert-toolbar-margin-horizontal);
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  flex-grow: 0;
  border-top: 1px solid var(--border-divider-color);
  background: var(--container-section-color);
  box-shadow: var(--shadow-flat);
}

.action .btn-group {
    display: flex;
  }

obc-table::part(grid) {
  grid-template-columns: 1fr repeat(4, min-content);
}

.wrapper.small obc-table::part(grid) {
  grid-template-columns: 1fr min-content var(
      --app-components-alert-table-row-ack-container-width-small
    );
}

.empty-list {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  gap: var(--app-components-alert-menu-button-spacing);
}

.empty-list .icon {
    height: 96px;
    width: 96px;
  }

.empty-list .empty-title {
    color: var(--element-active-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-active-font-weight);
    font-size: var(--global-typography-ui-body-active-font-size);
    line-height: var(--global-typography-ui-body-active-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.empty-list .empty-description {
    color: var(--element-neutral-color);
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    max-width: 344px;
    text-align: center;
  }

.empty-list .icon {
    color: var(--on-flat-neutral-color);
  }
`,y=function(e){return e.UNACKED=`unacked`,e.ALL=`all`,e.SHELVED=`shelved`,e.BLOCKED=`blocked`,e.RECTIFIED=`rectified`,e}({});function b(t){if(t===`all`)return{name:`all`,title:a(`All`),emptyTitle:a(`No active alerts`),emptyIcon:e`<obi-alerts></obi-alerts>`,filter:e=>!r(e)&&o(e)};if(t===`unacked`)return{name:`unacked`,title:a(`Unacked`),emptyTitle:a(`No unacknowledged alerts`),emptyIcon:e`<obi-unacknowledged></obi-unacknowledged>`,filter:e=>!i(e)&&o(e)&&!f(e.type)&&!r(e)};if(t===`shelved`)return{name:`shelved`,title:a(`Shelved`),emptyTitle:a(`No shelved alerts`),emptyIcon:e`<obi-alerts-shelf></obi-alerts-shelf>`,filter:e=>r(e)};if(t===`blocked`)return{name:`blocked`,title:a(`Blocked`),emptyTitle:a(`No blocked alerts`),emptyIcon:e`<obi-alerts-active></obi-alerts-active>`,filter:e=>s(e)};if(t===`rectified`)return{name:`rectified`,title:a(`Rectified`),emptyTitle:a(`No rectified alerts`),emptyIcon:e`<obi-alarm-rectified-iec></obi-alarm-rectified-iec>`,filter:e=>!o(e)};throw Error(`Invalid selected mode`)}function x(e){return t=>!i(t)&&!t.noAck&&!f(t.type)&&e(t)}var S=class extends c{constructor(...e){super(...e),this.selectedMode=`all`,this.alerts=[],this.showTime=!1,this.timeFormatter=e=>e.toLocaleTimeString(void 0,{hour12:!1}),this.small=!1}getVisibleAlerts(){return this.alertList.getAllVisibleRows().map(e=>this.alerts.find(t=>t.id===e)).filter(e=>e!==void 0)}onRowClick(e){let t=this.alerts.find(t=>t.id===e.detail.row.id);t&&this.dispatchEvent(new CustomEvent(`row-click`,{detail:{alert:t}}))}onCellButtonClick(e){let t=this.alerts.find(t=>t.id===e.detail.rowId);t&&this.dispatchEvent(new CustomEvent(`ack-click`,{detail:{alert:t},bubbles:!1}))}get columns(){if(this.small){let e=[{label:`Status`,key:`status`,sortDirection:`desc`,sortable:!0,compareFunction:(e,t,r,i)=>{let a=this.alerts.find(e=>e.id===r.id),o=this.alerts.find(e=>e.id===i.id);return a&&o?n(a,o):0}}];return this.showTime&&e.push({label:`Activated`,key:`time`}),e.push({label:`ACK-status`,key:`action`}),e}{let e=[{label:`Status`,key:`status`,sortDirection:`desc`,sortable:!0,compareFunction:(e,t,r,i)=>{let a=this.alerts.find(e=>e.id===r.id),o=this.alerts.find(e=>e.id===i.id);return a&&o?n(a,o):0}},{label:`ACK-status`,key:`action`,dividerRight:!0}];return this.showTime&&e.push({label:`Activated`,key:`time`,sortable:!0,compareFunction:(e,t,n,r)=>{let i=this.alerts.find(e=>e.id===n.id),a=this.alerts.find(e=>e.id===r.id);if(i&&a){let e=new Date(i.time),t=new Date(a.time);return e.getTime()-t.getTime()}return 0}}),e.push({label:`Tag ID`,key:`tagId`,sortable:!0,compareFunction:(e,t)=>{let n=e?.type===_.Regular?String(e.text??``):``,r=t?.type===_.Regular?String(t.text??``):``;return n.localeCompare(r)}}),e}}get metadata(){return b(this.selectedMode)}get filteredAlerts(){return this.alerts.filter(this.metadata.filter)}render(){let n=this.metadata,r=this.filteredAlerts.map(n=>{let r={type:_.Regular};if(!i(n)&&o(n)&&t(n.type)){if(n.noAck){let t=d(n.type)?e`<obi-alarm-noack-iec usecsscolor></obi-alarm-noack-iec>`:e`<obi-warning-noack-iec usecsscolor></obi-warning-noack-iec>`;r={type:_.Regular,largeIcon:!0,icon:t,align:`center`}}else r={type:_.Button,text:a(`ACK`)}}let s={type:_.Regular,largeIcon:!0,text:n.text,title:n.source,noWrap:!0,icon:e`<obc-alert-icon
          .type=${n.type}
          .acknowledged=${i(n)}
          .active=${o(n)}
        ></obc-alert-icon>`},c=this.showTime?{type:_.Regular,text:this.timeFormatter(n.time),align:`center`,neutral:!0}:void 0,l=this.small?void 0:{type:_.Regular,text:`#`+n.id,align:`right`};return{id:n.id,status:s,time:c,action:r,tagId:l}});return e`
      <div class="wrapper ${this.small?`small`:``}">
        ${r.length>0?e` <obc-table
                  class="alert-list"
                  .data=${r}
                  .columns=${this.columns}
                  .striped=${!0}
                  .showHeader=${!this.small}
                  @row-click=${this.onRowClick}
                  @cell-button-click=${this.onCellButtonClick}
                ></obc-table>
                <div class="spacer"></div>`:e` <div class="empty-list">
                <div class="icon">${n.emptyIcon}</div>
                <div class="empty-title">${n.emptyTitle}</div>
              </div>`}
      </div>
    `}static{this.styles=p(v)}};h([l({type:String})],S.prototype,`selectedMode`,void 0),h([l({type:Array})],S.prototype,`alerts`,void 0),h([l({type:Boolean})],S.prototype,`showTime`,void 0),h([l({attribute:!1})],S.prototype,`timeFormatter`,void 0),h([l({type:Boolean})],S.prototype,`small`,void 0),h([m(`obc-table`)],S.prototype,`alertList`,void 0),S=h([u(`obc-alert-list-details`)],S);export{y as AlertListMode,S as ObcAlertListDetails,x as canAckFilter,b as getAlertListModeData};