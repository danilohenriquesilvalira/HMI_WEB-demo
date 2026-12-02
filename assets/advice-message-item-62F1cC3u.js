import{$r as e,Xr as t,Yr as n,Zr as r,ii as i,ir as a,ni as o,ri as s,ti as c}from"./index-CmsU_36H.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}
obi-notification-advice-active {
  color: var(--instrument-starboard-primary-color);
}
`,u=function(e){return e.Simple=`simple`,e.WithButton=`with-button`,e.WithIconButton=`with-icon-button`,e.Inactive=`inactive`,e}({}),d=function(e){return e.Regular=`regular`,e.Tall=`tall`,e}({}),f=class extends t{constructor(...e){super(...e),this.title=``,this.description=``,this.time=``,this.timeSecondary=``,this.actionLabel=`View`,this.type=`simple`,this.size=`regular`,this.showTitle=!0,this.showDescription=!0,this.showTimestamp=!0,this.hasTimestamp2=!1,this.hasSecondaryIcon=!1,this.emptyText=`No active advice`}get mappedType(){if(this.type===`inactive`)return a.Inactive;switch(this.type){case`with-button`:return a.WithButton;case`with-icon-button`:return a.WithIconButton;default:return a.Simple}}handleMessageClick(){this.dispatchEvent(new CustomEvent(`message-click`))}handleActionClick(){this.dispatchEvent(new CustomEvent(`action-click`))}render(){return e`
      <obc-topbar-message-item
        .type=${this.mappedType}
        .actionLabel=${this.type===`with-icon-button`?`Close`:this.actionLabel}
        .size=${this.size}
        .showTitle=${this.showTitle}
        .showDescription=${this.showDescription}
        .showTimestamp=${this.showTimestamp}
        .hasTimestamp2=${this.hasTimestamp2}
        .hasSecondaryIcon=${this.hasSecondaryIcon}
        @message-click=${this.handleMessageClick}
        @action-click=${this.handleActionClick}
      >
        <obi-notification-advice-active
          slot="primary-icon"
        ></obi-notification-advice-active>

        ${this.hasSecondaryIcon?e`<slot name="secondary-icon" slot="secondary-icon"></slot>`:r}
        ${this.title&&this.showTitle?e`<span slot="title">${this.title}</span>`:r}
        ${this.description&&this.showDescription?e`<span slot="description">${this.description}</span>`:r}
        ${this.time&&this.showTimestamp?e`<span slot="time">${this.time}</span>`:r}
        ${this.timeSecondary&&this.hasTimestamp2?e`<span slot="time-secondary">${this.timeSecondary}</span>`:r}
        ${this.type===`with-button`?e`<span slot="action-text">${this.actionLabel}</span>`:this.type===`with-icon-button`?e`<obi-close-google slot="action-icon"></obi-close-google>`:r}

        <span slot="empty">${this.emptyText}</span>
      </obc-topbar-message-item>
    `}static{this.styles=o(l)}};s([n({type:String})],f.prototype,`title`,void 0),s([n({type:String})],f.prototype,`description`,void 0),s([n({type:String})],f.prototype,`time`,void 0),s([n({type:String})],f.prototype,`timeSecondary`,void 0),s([n({type:String})],f.prototype,`actionLabel`,void 0),s([n({type:String})],f.prototype,`type`,void 0),s([n({type:String})],f.prototype,`size`,void 0),s([n({type:Boolean,attribute:!1})],f.prototype,`showTitle`,void 0),s([n({type:Boolean,attribute:!1})],f.prototype,`showDescription`,void 0),s([n({type:Boolean,attribute:!1})],f.prototype,`showTimestamp`,void 0),s([n({type:Boolean})],f.prototype,`hasTimestamp2`,void 0),s([n({type:Boolean})],f.prototype,`hasSecondaryIcon`,void 0),s([n({type:String})],f.prototype,`emptyText`,void 0),f=s([i(`obc-advice-message-item`)],f);export{f as ObcAdviceMessageItem,d as ObcAdviceMessageItemSize,u as ObcAdviceMessageItemType};