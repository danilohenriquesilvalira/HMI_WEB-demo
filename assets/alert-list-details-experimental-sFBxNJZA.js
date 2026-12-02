import{$r as e,Ar as t,Br as n,Gr as r,Hr as i,Jr as a,Pr as o,Sr as s,Ur as c,Wr as l,Xr as u,Yr as d,er as f,ii as p,jr as m,kr as h,ni as g,qr as _,ri as v,ti as y}from"./index-BEPnIv44.js";import{t as b}from"./table-AlzG_vOX.js";import{StyleType as x,Variant as S,initialsFromName as C}from"./user-button-kX9TSLTY.js";var w=y`* {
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
  --alert-list-grid-columns: 1fr;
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
  /* set from columns[].width */
  grid-template-columns: var(--alert-list-grid-columns);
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
    color: var(--on-flat-neutral-color);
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
`,T=function(e){return e.UNACKED=`unacked`,e.ALL=`all`,e.SHELVED=`shelved`,e.BLOCKED=`blocked`,e.RECTIFIED=`rectified`,e}({});function E(t){if(t===`all`)return{name:`all`,title:o(`All`),emptyTitle:o(`No active alerts`),emptyIcon:e`<obi-alerts></obi-alerts>`,filter:e=>!r(e)&&c(e)};if(t===`unacked`)return{name:`unacked`,title:o(`Unacked`),emptyTitle:o(`No unacknowledged alerts`),emptyIcon:e`<obi-unacknowledged></obi-unacknowledged>`,filter:e=>!i(e)&&c(e)&&!h(e.type)&&!r(e)};if(t===`shelved`)return{name:`shelved`,title:o(`Shelved`),emptyTitle:o(`No shelved alerts`),emptyIcon:e`<obi-alerts-shelf></obi-alerts-shelf>`,filter:e=>r(e)};if(t===`blocked`)return{name:`blocked`,title:o(`Blocked`),emptyTitle:o(`No blocked alerts`),emptyIcon:e`<obi-alerts-active></obi-alerts-active>`,filter:e=>l(e)};if(t===`rectified`)return{name:`rectified`,title:o(`Rectified`),emptyTitle:o(`No rectified alerts`),emptyIcon:e`<obi-alarm-rectified-iec></obi-alarm-rectified-iec>`,filter:e=>!c(e)};throw Error(`Invalid filter mode`)}function D(e){return t=>!i(t)&&!t.noAck&&!h(t.type)&&e(t)}function O(e,t){return`cell-${encodeURIComponent(e)}:${t}`}function k(t={}){return{key:`status`,label:`Status`,sortDirection:`desc`,compare:n,cell:t=>({type:b.Regular,largeIcon:!0,text:t.text,title:t.source,noWrap:!0,icon:e`<obc-alert-icon
        .type=${t.type}
        .acknowledged=${i(t)}
        .active=${c(t)}
      ></obc-alert-icon>`}),...t}}function A(n={}){return{key:`ack`,label:`ACK-status`,cell:n=>{if(i(n)&&n.acknowledged){let t=n.acknowledged.acknowledgedBy;return!t||t.trim()===``?{type:b.Regular}:{type:b.Regular,largeIcon:!0,icon:e`<obc-user-button
            .variant=${S.initials}
            .initials=${C(t)}
            .static=${!0}
            .styleType=${x.normal}
          ></obc-user-button>`,align:`center`}}if(!c(n)||!t(n.type))return{type:b.Regular};if(n.noAck){let t=m(n.type)?e`<obi-alarm-noack-iec usecsscolor></obi-alarm-noack-iec>`:e`<obi-warning-noack-iec usecsscolor></obi-warning-noack-iec>`;return{type:b.Regular,largeIcon:!0,icon:t,align:`center`}}return{type:b.Button,text:o(`ACK`)}},...n}}function j({formatter:e=e=>e.toLocaleTimeString(void 0,{hour12:!1}),...t}={}){return{key:`time`,label:`Activated`,compare:(e,t)=>new Date(e.time).getTime()-new Date(t.time).getTime(),cell:t=>({type:b.Regular,text:e(t.time),align:`center`,neutral:!0}),...t}}function M(e={}){return{key:`tagId`,label:`Tag ID`,compare:(e,t)=>e.tagId.localeCompare(t.tagId),cell:e=>({type:b.Regular,text:`#`+e.tagId,align:`right`}),...e}}function N(e){return`slot`in e&&e.slot===!0}function P(e){let t=e.lastIndexOf(`/`);return t===-1?void 0:e.slice(0,t)}var F=`column-`;function I(e,t){let n=new Set(e.map(e=>e.id)),r=new Map,i=[];for(let t of e){let e=(t.memberOf??[]).filter(e=>e!==t.id&&n.has(e));if(e.length===0)i.push(t);else for(let n of e){let e=r.get(n)??[];e.push(t),r.set(n,e)}}let a=new Set,o=e=>{if(!a.has(e.id)){a.add(e.id);for(let t of r.get(e.id)??[])o(t)}};i.forEach(o);for(let t of e)a.has(t.id)||(i.push(t),o(t));let s=[],c=(e,n,i,a)=>{let o=encodeURIComponent(e.id),l=i===void 0?o:`${i}/${o}`,u=(r.get(e.id)??[]).filter(e=>!a.has(e.id));if(s.push({rowId:l,parentRowId:i,alert:e,level:n,expandable:u.length>0}),!t(l))return;let d=new Set(a).add(e.id);for(let e of u)c(e,n+1,l,d)};for(let e of i)c(e,0,void 0,new Set);return s}function L(e,t){let{filter:n}=E(t);return I(e.filter(n),()=>!0)}var R=class extends u{constructor(...e){super(...e),this.ariaLabel=null,this.filterMode=`all`,this.alerts=[],this.columns=[k(),A({dividerRight:!0}),M()],this.showHeader=!0,this.defaultExpanded=!0,this.expansionOverrides=new Map,this.alertByRowId=new Map,this.allRowIds=new Set,this._cellSlots=[],this.cellSlotsChanged=!1}get cellSlots(){return this._cellSlots}willUpdate(e){if(!e.has(`alerts`)&&!e.has(`columns`)&&!e.has(`filterMode`))return;let t=L(this.alerts,this.filterMode);this.allRowIds=new Set(t.map(e=>e.rowId));let n=this.columns.filter(N),r=L(this.alerts,this.filterMode).flatMap(e=>n.map(t=>({name:O(t.key,e.rowId),alert:e.alert,rowId:e.rowId,columnKey:t.key})));r.length===this._cellSlots.length&&r.every((e,t)=>e.name===this._cellSlots[t].name&&e.alert===this._cellSlots[t].alert)||(this._cellSlots=r,this.cellSlotsChanged=!0)}updated(){this.cellSlotsChanged&&(this.cellSlotsChanged=!1,this.dispatchEvent(new CustomEvent(`cell-slots-change`,{detail:this._cellSlots})))}getVisibleAlerts(){let e=new Set;return this.alertList.getAllVisibleRows().map(e=>this.alertByRowId.get(e)).filter(e=>e!==void 0).filter(t=>!e.has(t.id)&&(e.add(t.id),!0))}onRowClick(e){let t=e.detail.row.id,n=this.alertByRowId.get(t);n&&this.dispatchEvent(new CustomEvent(`row-click`,{detail:{alert:n,rowId:t}}))}onCellButtonClick(e){let{rowId:t,columnKey:n}=e.detail,r=this.alertByRowId.get(t);r&&this.dispatchEvent(new CustomEvent(`cell-click`,{detail:{alert:r,columnKey:n.slice(7),rowId:t},bubbles:!1}))}onExpandToggle(e){let t=new Map(this.expansionOverrides);t.set(e.detail.rowId,e.detail.expanded),this.expansionOverrides=t}isExpanded(e){return this.expansionOverrides.get(e)??this.defaultExpanded}compareRows(e,t,n){let r=this.alertByRowId.get(t.id),i=this.alertByRowId.get(n.id);return r&&i?e(r,i):0}get tableColumns(){return this.columns.map(t=>{let n={label:t.label,key:F+t.key,dividerRight:t.dividerRight};if(N(t))return{...n,renderCell:(n,r)=>e`<slot
              name=${O(t.key,r.id)}
            ></slot>`};let{compare:r}=t;return r?{...n,sortable:!0,sortDirection:t.sortDirection,compareFunction:(e,t,n,i)=>this.compareRows(r,n,i)}:n})}get gridColumns(){return[...this.columns.map((e,t)=>e.width??(t===0?`1fr`:`min-content`)),`min-content`].join(` `)}get metadata(){return E(this.filterMode)}buildVisibleRows(){let e=I(this.alerts.filter(this.metadata.filter),e=>this.isExpanded(e));this.alertByRowId=new Map(e.map(e=>[e.rowId,e.alert]));let t=this.highlightedRowId();return e.map(e=>({...this.buildRowCells(e.alert),id:e.rowId,parentId:e.parentRowId,level:e.level,expandable:e.expandable,expanded:this.isExpanded(e.rowId),selected:e.rowId===t}))}highlightedRowId(){if(this.selectedRowId===void 0||!this.allRowIds.has(this.selectedRowId))return;let e=this.selectedRowId;for(;e!==void 0&&!this.alertByRowId.has(e);)e=P(e);return e}buildRowCells(e){let t={};for(let n of this.columns)t[F+n.key]=N(n)?{type:b.Regular}:n.cell(e);return t}slotNames(e){let t=this.columns.filter(N);return e.flatMap(e=>t.map(t=>O(t.key,e.id)))}render(){let t=this.metadata,n=this.buildVisibleRows();return e`
      <div class="wrapper">
        ${n.length>0?e` <obc-table
                  class="alert-list"
                  aria-label=${s(this.ariaLabel??void 0)}
                  style="--alert-list-grid-columns: ${this.gridColumns}"
                  .data=${n}
                  .columns=${this.tableColumns}
                  .striped=${!0}
                  .showHeader=${this.showHeader}
                  @row-click=${this.onRowClick}
                  @cell-button-click=${this.onCellButtonClick}
                  @expand-toggle=${this.onExpandToggle}
                >
                  ${f(this.slotNames(n),e=>e,t=>e`<slot name=${t} slot=${t}></slot>`)}
                </obc-table>
                <div class="spacer"></div>`:e` <div class="empty-list">
                <div class="icon">${t.emptyIcon}</div>
                <div class="empty-title">${t.emptyTitle}</div>
              </div>`}
      </div>
    `}static{this.styles=g(w)}};v([d({type:String,attribute:`aria-label`})],R.prototype,`ariaLabel`,void 0),v([d({type:String})],R.prototype,`filterMode`,void 0),v([d({type:Array})],R.prototype,`alerts`,void 0),v([d({type:Array,attribute:!1})],R.prototype,`columns`,void 0),v([d({type:Boolean,attribute:!1})],R.prototype,`showHeader`,void 0),v([d({type:Boolean,attribute:!1})],R.prototype,`defaultExpanded`,void 0),v([d({type:String})],R.prototype,`selectedRowId`,void 0),v([_(`obc-table`)],R.prototype,`alertList`,void 0),v([a()],R.prototype,`expansionOverrides`,void 0),R=v([p(`obc-alert-list-details-experimental`)],R);export{T as FilterModes,R as ObcAlertListDetailsExperimental,A as ackColumn,O as alertListCellSlotName,D as canAckFilter,L as getAlertRows,E as getFilterModeData,k as statusColumn,M as tagIdColumn,j as timeColumn};