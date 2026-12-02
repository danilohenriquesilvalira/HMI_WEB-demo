import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-h7jRc6dQ.js";var l=c`* {
  -webkit-tap-highlight-color: transparent;
}

.wrapper {
  display: flex;
  flex-direction: column;
  padding-top: 16px;
}

.wrapper.middle,.wrapper.bottom {
    padding-top: 4px;
  }

.wrapper.self {
    align-items: flex-end;
  }

.wrapper.other {
    align-items: flex-start;
  }

.header {
  display: flex;
  gap: 8px;
}

.header .name {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-button-font-weight);
    font-size: var(--global-typography-ui-button-font-size);
    line-height: var(--global-typography-ui-button-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-active-color);
  }

.header .date {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-body-font-weight);
    font-size: var(--global-typography-ui-body-font-size);
    line-height: var(--global-typography-ui-body-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-neutral-color);
  }

.content {
  max-width: min(80ch, calc(100% - 64px));
  box-sizing: border-box;
  font-family: var(--global-typography-font-family);
  font-weight: var(--global-typography-ui-body-font-weight);
  font-size: var(--global-typography-ui-body-font-size);
  line-height: var(--global-typography-ui-body-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  box-shadow: var(--shadow-flat);

  padding: 8px 16px;
  border-radius: 8px;
}

.self .content {
    background-color: var(--normal-enabled-background-color);
    color: var(--element-active-color);
    border-top-right-radius: 0;
  }

.other .content {
    background-color: var(--amplified-enabled-background-color);
    color: var(--on-amplified-active-color);
    border-top-left-radius: 0;
  }

.round .content {
    border-radius: 8px;
  }
`,u=function(e){return e.Top=`top`,e.Middle=`middle`,e.Bottom=`bottom`,e.Single=`single`,e}({}),d=class extends n{constructor(...e){super(...e),this.showName=!1,this.showDate=!1,this.position=`single`,this.dateFormatter=e=>e.toLocaleTimeString(void 0,{hour12:!1,minute:`2-digit`,hour:`2-digit`}),this.self=!1}render(){let n=this.position===`single`&&!this.showDate&&!this.showName;return e` <div
      class=${t({wrapper:!0,self:this.self,other:!this.self,[this.position]:!0,round:n})}
    >
      ${this.showName||this.showDate?e`<div class="header">
              ${this.showName?e`<div class="name">${this.name}</div>`:i}
              ${this.showDate?e`<div class="date">
                      ${this.date===void 0?i:this.dateFormatter(this.date)}
                    </div>`:i}
            </div>`:i}
      <div class="content">
        <slot></slot>
      </div>
    </div>`}static{this.styles=o(l)}};s([r({type:String})],d.prototype,`name`,void 0),s([r({type:Boolean})],d.prototype,`showName`,void 0),s([r({attribute:!1})],d.prototype,`date`,void 0),s([r({type:Boolean})],d.prototype,`showDate`,void 0),s([r({type:String})],d.prototype,`position`,void 0),s([r({attribute:!1})],d.prototype,`dateFormatter`,void 0),s([r({type:Boolean})],d.prototype,`self`,void 0),d=s([a(`obc-chat-message`)],d);export{d as ObcChatMessage,u as ObcChatMessagePosition};