import{$r as e,Xr as t,Yr as n,Zr as r,ii as i,ir as a,ni as o,ri as s,rr as c,ti as l}from"./index-BEPnIv44.js";import"./icon-notification-filled-D7W2tS7r.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}
obi-notification-filled {
  color: var(--notification-enabled-background-color);
}
`,d=function(e){return e.Simple=`simple`,e.WithButton=`with-button`,e.WithIconButton=`with-icon-button`,e.Inactive=`inactive`,e}({}),f=function(e){return e.Regular=`regular`,e.Tall=`tall`,e}({}),p=class extends t{constructor(...e){super(...e),this.title=``,this.description=``,this.time=``,this.timeSecondary=``,this.actionLabel=`View`,this.type=`simple`,this.size=`regular`,this.showTitle=!0,this.showDescription=!0,this.showTimestamp=!0,this.hasTimestamp2=!1,this.hasSecondaryIcon=!1,this.large=!1,this.empty=!1,this.emptyText=`No active notification`}get mappedType(){if(this.empty||this.type===`inactive`)return a.Inactive;switch(this.type){case`with-button`:return a.WithButton;case`with-icon-button`:return a.WithIconButton;default:return a.Simple}}get mappedSize(){return this.large||this.size===`tall`?c.Tall:c.Regular}handleMessageClick(){this.dispatchEvent(new CustomEvent(`message-click`))}handleActionClick(){this.dispatchEvent(new CustomEvent(`action-click`))}render(){return e`
      <obc-topbar-message-item
        .type=${this.mappedType}
        .actionLabel=${this.type===`with-icon-button`?`Close`:this.actionLabel}
        .size=${this.mappedSize}
        .showTitle=${this.showTitle}
        .showDescription=${this.showDescription}
        .showTimestamp=${this.showTimestamp}
        .hasTimestamp2=${this.hasTimestamp2}
        .hasSecondaryIcon=${this.hasSecondaryIcon}
        @message-click=${this.handleMessageClick}
        @action-click=${this.handleActionClick}
      >
        <obi-notification-filled slot="primary-icon"></obi-notification-filled>

        ${this.hasSecondaryIcon?e`<slot name="secondary-icon" slot="secondary-icon"></slot>`:r}
        ${this.title&&this.showTitle?e`<span slot="title">${this.title}</span>`:r}
        ${this.description&&this.showDescription?e`<span slot="description">${this.description}</span>`:r}
        ${this.time&&this.showTimestamp?e`<span slot="time">${this.time}</span>`:r}
        ${this.timeSecondary&&this.hasTimestamp2?e`<span slot="time-secondary">${this.timeSecondary}</span>`:r}
        ${this.type===`with-button`?e`<span slot="action-text">${this.actionLabel}</span>`:this.type===`with-icon-button`?e`<obi-close-google slot="action-icon"></obi-close-google>`:r}

        <span slot="empty">${this.emptyText}</span>
      </obc-topbar-message-item>
    `}static{this.styles=o(u)}};s([n({type:String})],p.prototype,`title`,void 0),s([n({type:String})],p.prototype,`description`,void 0),s([n({type:String})],p.prototype,`time`,void 0),s([n({type:String})],p.prototype,`timeSecondary`,void 0),s([n({type:String})],p.prototype,`actionLabel`,void 0),s([n({type:String})],p.prototype,`type`,void 0),s([n({type:String})],p.prototype,`size`,void 0),s([n({type:Boolean,attribute:!1})],p.prototype,`showTitle`,void 0),s([n({type:Boolean,attribute:!1})],p.prototype,`showDescription`,void 0),s([n({type:Boolean,attribute:!1})],p.prototype,`showTimestamp`,void 0),s([n({type:Boolean})],p.prototype,`hasTimestamp2`,void 0),s([n({type:Boolean})],p.prototype,`hasSecondaryIcon`,void 0),s([n({type:Boolean})],p.prototype,`large`,void 0),s([n({type:Boolean})],p.prototype,`empty`,void 0),s([n({type:String})],p.prototype,`emptyText`,void 0),p=s([i(`obc-notification-message-item`)],p);export{p as ObcNotificationMessageItem,f as ObcNotificationMessageItemSize,d as ObcNotificationMessageItemType};