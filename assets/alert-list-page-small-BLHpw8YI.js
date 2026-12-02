import{$r as e,Jr as t,Pr as n,Yr as r,ii as i,qr as a,ri as o}from"./index-BEPnIv44.js";import{canAckFilter as s,getAlertListModeData as c}from"./alert-list-details-Cl-OUh75.js";import{ObcAlertListPageSmallBase as l}from"./alert-list-page-small-base-B7IQfP9n.js";var u=function(e){return e.UNACKED=`unacked`,e.ALL=`all`,e.SHELVED=`shelved`,e}({}),d=class extends l{constructor(...e){super(...e),this.alerts=[],this.selectedMode=`all`,this._mode=`all`}willUpdate(e){e.has(`selectedMode`)&&this._mode!==this.selectedMode&&(this._mode=this.selectedMode)}get modes(){let e=[{value:`all`,label:n(`All`)},{value:`unacked`,label:n(`Unacked`)}];return this.hasShelved&&e.push({value:`shelved`,label:n(`Shelved`)}),e}get mode(){return this._mode}selectMode(e){this._mode=e}get canAckAll(){return this.alerts.some(s(c(this._mode).filter))}visibleAlerts(){return this.alertList.getVisibleAlerts()}onAckClick(e){this.dispatchAckClick(e.detail.alert)}onRowClick(e){this.dispatchRowClick(e.detail.alert)}renderList(){return e`<obc-alert-list-details
      class="alert-list"
      .small=${!0}
      .alerts=${this.alerts}
      .selectedMode=${this._mode}
      .showTime=${this.showTime}
      .timeFormatter=${this.timeFormatter}
      @ack-click=${this.onAckClick}
      @row-click=${this.onRowClick}
    ></obc-alert-list-details>`}};o([r({type:Array})],d.prototype,`alerts`,void 0),o([r({type:String})],d.prototype,`selectedMode`,void 0),o([t()],d.prototype,`_mode`,void 0),o([a(`obc-alert-list-details`)],d.prototype,`alertList`,void 0),d=o([i(`obc-alert-list-page-small`)],d);export{u as AlertListMode,d as ObcAlertListPageSmall};