import{$r as e,Xr as t,Yr as n,ii as r,ni as i,ri as a,ti as o}from"./index-BM83JqvP.js";import"./icon-notification-filled-C05mDAq6.js";import{ObcFloatingItemDirection as s,ObcFloatingItemLineType as c,ObcFloatingItemLiveRole as l,ObcFloatingItemType as u}from"./floating-item-CNHQNIfp.js";var d=o`* {
    -webkit-tap-highlight-color: transparent
}`,f=class extends t{constructor(...e){super(...e),this.type=u.Regular,this.direction=s.horizontal,this.hasTimestamp=!1,this.hasDay=!1,this.action=!1,this.action2=!1,this.lineType=c.singleLine}render(){let t=this.type===u.Application;return e`
      <obc-floating-item
        .liveRole=${l.Status}
        .type=${this.type}
        .direction=${this.direction}
        .hasTimestamp=${this.hasTimestamp}
        .hasDay=${this.hasDay}
        .action=${this.action}
        .action2=${this.action2}
        .lineType=${this.lineType}
        @action-click=${e=>this.dispatchEvent(new CustomEvent(`action-click`,{detail:e.detail}))}
        @action2-click=${e=>this.dispatchEvent(new CustomEvent(`action2-click`,{detail:e.detail}))}
        @dismiss-click=${e=>this.dispatchEvent(new CustomEvent(`dismiss-click`,{detail:e.detail}))}
      >
        ${t?e`
                <slot name="primary-icon" slot="primary-icon"></slot>
                <obi-notification-filled
                  slot="secondary-icon"
                  style="color: var(--notification-enabled-background-color)"
                ></obi-notification-filled>
              `:e`
                <obi-notification-filled
                  slot="primary-icon"
                  style="color: var(--notification-enabled-background-color)"
                ></obi-notification-filled>
              `}
        <slot name="title" slot="title"></slot>
        <slot name="description" slot="description"></slot>
        <slot name="time" slot="time"></slot>
        <slot name="day" slot="day"></slot>
        <slot name="action" slot="action"></slot>
        <slot name="action2" slot="action2"></slot>
      </obc-floating-item>
    `}static{this.styles=i(d)}};a([n({type:String})],f.prototype,`type`,void 0),a([n({type:String})],f.prototype,`direction`,void 0),a([n({type:Boolean})],f.prototype,`hasTimestamp`,void 0),a([n({type:Boolean})],f.prototype,`hasDay`,void 0),a([n({type:Boolean})],f.prototype,`action`,void 0),a([n({type:Boolean})],f.prototype,`action2`,void 0),a([n({type:String})],f.prototype,`lineType`,void 0),f=a([r(`obc-notification-floating-item`)],f);export{f as ObcNotificationFloatingItem};