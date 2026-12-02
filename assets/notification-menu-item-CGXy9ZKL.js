import{$r as e,Xr as t,Yr as n,Zn as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-ChT0uVmO.js";import"./icon-notification-filled-B_Gcx1zG.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}
:host {
  display: block;
}
`,u=class extends t{constructor(...e){super(...e),this.hasIcon=!1,this.title=``,this.description=``,this.day=``,this.time=``,this.open=!1,this.size=r.SingleLine,this.primaryActionLabel=``,this.secondaryActionLabel=``}handleMessageClick(e){e.stopPropagation(),this.open=!this.open,this.dispatchEvent(new CustomEvent(`item-click`,{detail:{open:this.open},bubbles:!0,composed:!0}))}render(){return e`
      <obc-message-menu-item
        .title=${this.title}
        .description=${this.description}
        .day=${this.day}
        .time=${this.time}
        .primaryActionLabel=${this.primaryActionLabel}
        .secondaryActionLabel=${this.secondaryActionLabel}
        .size=${this.size}
        .open=${this.open}
        .hasSecondaryIcon=${this.hasIcon}
        hasPrimaryIcon
        @message-click=${this.handleMessageClick}
      >
        <obi-notification-filled
          slot="primary-icon"
          style="color: var(--notification-enabled-background-color)"
        ></obi-notification-filled>
        ${this.hasIcon?e`<slot name="icon" slot="secondary-icon"></slot>`:i}
      </obc-message-menu-item>
    `}static{this.styles=o(l)}};s([n({type:Boolean})],u.prototype,`hasIcon`,void 0),s([n({type:String})],u.prototype,`title`,void 0),s([n({type:String})],u.prototype,`description`,void 0),s([n({type:String})],u.prototype,`day`,void 0),s([n({type:String})],u.prototype,`time`,void 0),s([n({type:Boolean})],u.prototype,`open`,void 0),s([n({type:String})],u.prototype,`size`,void 0),s([n({type:String})],u.prototype,`primaryActionLabel`,void 0),s([n({type:String})],u.prototype,`secondaryActionLabel`,void 0),u=s([a(`obc-notification-menu-item`)],u);export{u as ObcNotificationMenuItem};