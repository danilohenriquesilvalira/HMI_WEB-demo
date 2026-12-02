import{$r as e,Nr as t,Pr as n,Qn as r,Tr as i,Xr as a,Yr as o,Zr as s,ii as c,ni as l,ri as u,ti as d,yr as f}from"./index-BEPnIv44.js";import"./icon-calendar-google-Cp2pxMl8.js";import"./icon-log-open-Dl2aqSJm.js";import"./icon-settings-iec-CqDiXFy4.js";import{n as p}from"./events-BBsqEchW.js";import{Size as m,StyleType as h,Variant as g}from"./user-button-kX9TSLTY.js";import{HTMLInputTypeAttribute as _,ObcTextInputFieldTextAlign as v}from"./text-input-field-CTc_TeT6.js";import{ProgressBarMode as y,ProgressBarType as b}from"./progress-bar-YQwWQ4Nf.js";var x=d`* {
    -webkit-tap-highlight-color: transparent;
}

:host([popover]) {
    /* The browser pins a popover to all four edges and lets the automatic
       margins centre it. Unpinning drops it back where it would normally sit,
       for the consumer to position from. */
    inset: auto;
    margin: 0;

    padding: 0;
    border: none;
    background: none;
    color: inherit;

    /* The menus scroll their own content. */
    overflow: visible;

    /* The browser shrink-wraps a popover to its contents. */
    width: auto;
    height: auto;
  }

* {
  box-sizing: border-box;
}

.card {
  border-radius: 8px;
  background: var(--container-global-color, #fcfcfc);
  /* Shadow/Floating */
  box-shadow: var(--shadow-floating);
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  width: 320px;
  border-radius: 12px;
}

.card h3.title,.card .subtitle {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-overline-font-weight);
    font-size: var(--global-typography-ui-overline-font-size);
    line-height: var(--global-typography-ui-overline-line-height);
    letter-spacing: var(--global-typography-ui-overline-letter-spacing);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    color: var(--element-neutral-color);
  }

.card h3.title {
    margin: 0;
    padding-inline: var(--app-components-user-menu-padding-horizontal);
  }

.card .divider {
    height: 1px;
    background: var(--border-divider-color);
  }

.card .title-container,.card .button-container {
    display: flex;
    align-items: center;
    padding: calc(var(--app-components-user-menu-padding-vertical) * 2)
      calc(var(--app-components-user-menu-padding-horizontal) * 2)
      var(--app-components-user-menu-padding-vertical)
      calc(var(--app-components-user-menu-padding-horizontal) * 2);
  }

.card .button-container {
    padding-top: 0;
    gap: var(--ui-components-toggletip-label-spacing);
  }

.card .login-container {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    padding: var(--app-components-user-menu-padding-vertical)
      calc(var(--app-components-user-menu-padding-horizontal) * 2) 0
      calc(var(--app-components-user-menu-padding-horizontal) * 2);
  }

.signin-only:is(.card .login-container) {
      padding-bottom: var(--app-components-user-menu-padding-vertical);
    }

.card.size-small.type-sign-in .login-container,.card.size-small.type-user-sign-in .login-container {
    padding-bottom: var(--app-components-user-menu-padding-vertical);
  }

.card.size-small.type-user-sign-in .user-profile.horizontal {
    padding-block: calc(
      var(--app-components-user-menu-padding-vertical) * 0.75
    );
  }

.card.size-small.type-signed-in .user-container {
    padding-top: var(--app-components-user-menu-padding-vertical);
  }

.card .login-container obc-input::part(wrapper) {
    padding: 0;
  }

.card .actions-container {
    padding: 0 calc(var(--app-components-user-menu-padding-horizontal) * 2)
      var(--app-components-user-menu-padding-vertical)
      calc(var(--app-components-user-menu-padding-horizontal) * 2);
  }

:is(.card .actions-container) .users {
      display: flex;
      justify-content: space-around;
    }

.card .recent-container.recent > .title-container {
    justify-content: center;
  }

.card .recent-container.recent > .title-container .subtitle {
    font-size: var(--font-size-075);
    line-height: var(--line-height-075);
    text-align: center;
  }

.card .nav-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;
    padding: var(--app-components-user-menu-padding-vertical)
      calc(var(--app-components-user-menu-padding-horizontal) * 2);
  }

.card .user-profile {
    padding-bottom: var(--app-components-user-menu-padding-vertical);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--ui-components-toggletip-label-spacing);
  }

.horizontal:is(.card .user-profile) {
      padding: var(--app-components-user-menu-padding-vertical)
        var(--app-components-user-menu-padding-horizontal)
        var(--app-components-user-menu-padding-vertical)
        calc(var(--app-components-user-menu-padding-horizontal) * 2);
      flex-direction: row;
    }

.horizontal:is(.card .user-profile) obc-user-button {
        --ui-components-user-button-content-direction: row;
      }

.horizontal:is(.card .user-profile) obc-user-button::part(content-container) {
        flex-direction: row;
        gap: var(--app-components-user-menu-label-spacing);
      }

.vertical:is(.card .user-profile) {
      padding-bottom: var(--app-components-user-menu-padding-vertical);
    }

:is(.card .user-profile) .user-avatar {
      display: flex;
      justify-content: center;
      align-items: center;
      flex: 0 0 auto;
      pointer-events: none;
    }

:is(.card .user-profile) obc-user-button::part(label) {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-overline-font-weight);
      font-size: var(--global-typography-ui-overline-font-size);
      line-height: var(--global-typography-ui-overline-line-height);
      letter-spacing: var(--global-typography-ui-overline-letter-spacing);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
      color: var(--element-neutral-color);
    }

:is(.card .user-profile) obc-user-button:not(.has-role)::part(label) {
      font-weight: var(--font-weight-regular);
    }

:is(.card .user-profile) obc-user-button::part(sublabel) {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-font-weight);
      font-size: var(--global-typography-ui-body-font-size);
      line-height: var(--global-typography-ui-body-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.card .user-primary {
    padding: 0;
  }

.loading:is(.card .user-primary) {
      padding-block: var(--app-components-user-menu-padding-vertical);
    }

:is(.card .user-primary) obc-user-button::part(label) {
      padding-top: calc(var(--app-components-user-menu-padding-vertical) / 2);
    }

.card obc-button,.card obc-navigation-item {
    width: 100%;
  }

.card obc-progress-bar {
    padding: var(--app-components-user-menu-padding-horizontal)
      var(--app-components-user-menu-padding-horizontal);
  }
`,S=function(e){return e.signIn=`sign-in`,e.userSignIn=`user-sign-in`,e.loadingSignIn=`loading-sign-in`,e.signedIn=`signed-in`,e}({}),C=function(e){return e.regular=`regular`,e.small=`small`,e}({}),w=class extends a{constructor(...e){super(...e),this.softDismiss=!1,this.open=!1,this.softDismissController=new f(this),this.type=`sign-in`,this.size=`regular`,this.hasRecentlySignedIn=!1,this.showUsername=!0,this.username=``,this.showPassword=!0,this.password=``,this.usernameError=``,this.passwordError=``,this.recentUsers=[],this.signedInActions=[],this.showUseAnotherAccount=!0}get showRecentUsers(){return this.hasRecentlySignedIn&&this.recentUsers.length>0}renderTextInput(t,n=_.Text,r=``,i,a=``){let o=n===_.Password;return e`
      <obc-text-input-field
        .placeholder=${t}
        .type=${n}
        .textAlign=${v.Left}
        .value=${r}
        .error=${!!a}
        .errorText=${a}
        .required=${!0}
        .hasClearButton=${!o}
        @input=${i}
        @change=${p}
        @clear=${p}
      >
      </obc-text-input-field>
    `}renderUserButtons(t,n){let r=n?m.large:m.regular,a=this.recentUsers.slice(0,t);return e`
      <div
        class=${i({users:!0,large:n,single:a.length===1})}
      >
        ${a.map(t=>e`
            <obc-user-button
              .variant=${g.initials}
              .styleType=${h.normal}
              .size=${r}
              .initials=${t.initials}
              .label=${t.label}
              .sublabel=${n?t.role:void 0}
              @click=${()=>this.handleRecentUserClick(t)}
            ></obc-user-button>
          `)}
      </div>
    `}renderUserProfile(t,n){if(!this.userInitials&&!this.userLabel)return s;let r=n===`large`?m.large:m.regular,a=n===`large`?this.userRole:void 0;return e`
      <div
        class=${i({"user-profile":!0,[t]:!0})}
      >
        <obc-user-button
          class=${i({"user-avatar":!0,[`size-${n}`]:!0,"has-role":!!a})}
          .variant=${g.initials}
          .styleType=${h.normal}
          .size=${r}
          .initials=${this.userInitials??``}
          .label=${this.userLabel??``}
          .sublabel=${a}
        ></obc-user-button>
      </div>
    `}getSignedInActionIcon(t){switch(t){case`calendar`:return e`<obi-calendar-google></obi-calendar-google>`;case`log`:return e`<obi-log-open></obi-log-open>`;case`preferences`:return e`<obi-settings-iec></obi-settings-iec>`;case`user-account`:return e`<obi-user></obi-user>`;default:return s}}normalizeActionId(e){return e.trim().toLowerCase().replace(/[^a-z0-9]+/g,`-`)}handleSignedInActionClick(e){this.dispatchEvent(new CustomEvent(`signed-in-action-click`,{detail:{id:e.id,label:e.label}}))}handleRecentUserClick(e){this.dispatchEvent(new CustomEvent(`recent-user-click`,{detail:{...e}}))}handleUsernameInput(e){let t=e.target;this.username=t.value??``,this.username&&(this.usernameError=``)}handlePasswordInput(e){let t=e.target;this.password=t.value??``,this.password&&(this.passwordError=``)}validateSignIn(){let e=!0,t=this.type===`sign-in`&&this.showUsername,r=this.showPassword;return t&&!this.username&&(this.usernameError=n(`Username is required`),e=!1),r&&!this.password&&(this.passwordError=n(`Password is required`),e=!1),e}handleSignInClick(){this.validateSignIn()&&this.dispatchEvent(new CustomEvent(`sign-in-click`,{detail:{username:this.showUsername?this.username:void 0,password:this.showPassword?this.password:void 0}}))}handleSignOutClick(){this.dispatchEvent(new CustomEvent(`sign-out-click`))}handleUseAnotherAccountClick(){this.dispatchEvent(new CustomEvent(`use-another-account-click`))}renderSignIn(){return e`
      <div class="title-container">
        <h3 class="title">${n(`Sign in`)}</h3>
      </div>
      <div
        class=${i({"login-container":!0,"signin-only":!this.showRecentUsers})}
      >
        ${this.showUsername?this.renderTextInput(n(`Username`),_.Text,this.username,this.handleUsernameInput.bind(this),this.usernameError):s}
        ${this.showPassword?this.renderTextInput(n(`Password`),_.Password,this.password,this.handlePasswordInput.bind(this),this.passwordError):s}
        <obc-button
          variant=${r.raised}
          fullWidth
          @click=${this.handleSignInClick}
        >
          ${n(`Sign in`)}
        </obc-button>
      </div>
      ${this.showRecentUsers?e`
              <div class="recent-container">
                <div class="title-container">
                  <div class="subtitle">${n(`Recently signed in`)}</div>
                </div>
                <div class="actions-container">
                  ${this.renderUserButtons(3,!0)}
                </div>
              </div>
            `:s}
    `}renderSignInSmall(){return e`
      <div class="title-container">
        <h3 class="title">${n(`Sign in`)}</h3>
      </div>
      <div
        class=${i({"login-container":!0,"signin-only":!this.showRecentUsers})}
      >
        ${this.showUsername?this.renderTextInput(n(`Username`),_.Text,this.username,this.handleUsernameInput.bind(this),this.usernameError):s}
        ${this.showPassword?this.renderTextInput(n(`Password`),_.Password,this.password,this.handlePasswordInput.bind(this),this.passwordError):s}
        <obc-button
          variant=${r.raised}
          fullWidth
          @click=${this.handleSignInClick}
        >
          ${n(`Sign in`)}
        </obc-button>
      </div>
      ${this.showRecentUsers?e`
              <div class="divider" aria-hidden="true"></div>
              <div class="recent-container recent">
                <div class="title-container">
                  <div class="subtitle">${n(`Recent`)}</div>
                </div>
                <div class="actions-container">
                  ${this.renderUserButtons(3,!1)}
                </div>
              </div>
            `:s}
    `}renderUserSignIn(){return e`
      <div class="title-container">
        <h3 class="title">${n(`Sign in`)}</h3>
      </div>
      <div
        class=${i({"login-container":!0,"signin-only":!this.showRecentUsers})}
      >
        <div class="user-primary">
          ${this.renderUserProfile(`vertical`,`large`)}
        </div>
        <div class="fields">
          ${this.showPassword?this.renderTextInput(n(`Password`),_.Password,this.password,this.handlePasswordInput.bind(this),this.passwordError):s}
          <obc-button
            variant=${r.raised}
            fullWidth
            @click=${this.handleSignInClick}
          >
            ${n(`Sign in`)}
          </obc-button>
          ${this.showUseAnotherAccount?e`
                  <obc-button
                    variant=${r.normal}
                    fullWidth
                    @click=${this.handleUseAnotherAccountClick}
                  >
                    ${n(`Use another account`)}
                  </obc-button>
                `:s}
        </div>
      </div>
      ${this.showRecentUsers?e`
              <div class="recent-container">
                <div class="title-container">
                  <div class="subtitle">${n(`Recently signed in`)}</div>
                </div>
                <div class="actions-container">
                  ${this.renderUserButtons(3,!0)}
                </div>
              </div>
            `:s}
    `}renderUserSignInSmall(){return e`
      <div class="title-container">
        <h3 class="title">${n(`Sign in`)}</h3>
      </div>
      <div class="user-container">
        ${this.renderUserProfile(`horizontal`,`regular`)}
      </div>
      <div
        class=${i({"login-container":!0,"signin-only":!this.showRecentUsers})}
      >
        ${this.showPassword?this.renderTextInput(n(`Password`),_.Password,this.password,this.handlePasswordInput.bind(this),this.passwordError):s}
        <obc-button
          variant=${r.raised}
          fullWidth
          @click=${this.handleSignInClick}
        >
          ${n(`Sign in`)}
        </obc-button>
        ${this.showUseAnotherAccount?e`
                <obc-button
                  variant=${r.normal}
                  fullWidth
                  @click=${this.handleUseAnotherAccountClick}
                >
                  ${n(`Use another account`)}
                </obc-button>
              `:s}
      </div>
      ${this.showRecentUsers?e`
              <div class="divider" aria-hidden="true"></div>
              <div class="recent-container recent">
                <div class="title-container">
                  <div class="subtitle">${n(`Recent`)}</div>
                </div>
                <div class="actions-container">
                  ${this.renderUserButtons(3,!1)}
                </div>
              </div>
            `:s}
    `}renderLoadingSignIn(){return e`
      <div class="title-container">
        <h3 class="title">${n(`Sign in`)}</h3>
      </div>
      <div class="user-primary loading">
        ${this.renderUserProfile(`vertical`,`large`)}
        <obc-progress-bar
          class="progress"
          type=${b.linear}
          mode=${y.indeterminate}
          .showValue=${!1}
        ></obc-progress-bar>
      </div>
    `}renderLoadingSignInSmall(){return e`
      <div class="title-container">
        <h3 class="title">${n(`Sign in`)}</h3>
      </div>
      <div class="user-primary loading">
        ${this.renderUserProfile(`horizontal`,`regular`)}
        <obc-progress-bar
          class="progress"
          type=${b.linear}
          mode=${y.indeterminate}
          .showValue=${!1}
        ></obc-progress-bar>
      </div>
    `}renderSignedIn(){return e`
      <div class="title-container">
        <h3 class="title">${n(`User`)}</h3>
      </div>
      <div class="user-primary signed-in">
        ${this.renderUserProfile(`vertical`,`large`)}
      </div>
      <div class="divider" aria-hidden="true"></div>
      ${this.signedInActions.length?e`
              <div class="nav-container">
                ${this.signedInActions.map(t=>{let n=this.normalizeActionId(t.id);return e`
                    <obc-navigation-item
                      .label=${t.label}
                      hasIcon
                      @click=${()=>this.handleSignedInActionClick(t)}
                    >
                      <span slot="icon">
                        <slot name="signed-in-action-icon-${n}">
                          ${this.getSignedInActionIcon(n)}
                        </slot>
                      </span>
                    </obc-navigation-item>
                  `})}
              </div>
            `:s}
      <div class="button-container">
        <obc-button
          variant=${r.normal}
          fullWidth
          @click=${this.handleSignOutClick}
        >
          ${n(`Sign out`)}
        </obc-button>
      </div>
    `}renderSignedInSmall(){let t=this.signedInActions.find(e=>e.id===this.primaryActionId);return e`
      <div class="title-container">
        <h3 class="title">${n(`User`)}</h3>
      </div>
      <div class="user-container">
        ${this.renderUserProfile(`horizontal`,`regular`)}
      </div>
      <div class="button-container">
        ${t?e`
                <obc-button
                  variant=${r.normal}
                  fullWidth
                  @click=${()=>this.handleSignedInActionClick(t)}
                >
                  ${t.label}
                </obc-button>
              `:s}
        <obc-button
          variant=${r.normal}
          fullWidth
          @click=${this.handleSignOutClick}
        >
          ${n(`Sign out`)}
        </obc-button>
      </div>
    `}render(){let t=s;return this.type===`sign-in`&&(t=this.size===`small`?this.renderSignInSmall():this.renderSignIn()),this.type===`user-sign-in`&&(t=this.size===`small`?this.renderUserSignInSmall():this.renderUserSignIn()),this.type===`loading-sign-in`&&(t=this.size===`small`?this.renderLoadingSignInSmall():this.renderLoadingSignIn()),this.type===`signed-in`&&(t=this.size===`small`?this.renderSignedInSmall():this.renderSignedIn()),e`
      <div
        class=${i({card:!0,[`size-${this.size}`]:!0,[`type-${this.type}`]:!0})}
      >
        ${t}
      </div>
    `}static{this.styles=l(x)}};u([o({type:Boolean})],w.prototype,`softDismiss`,void 0),u([o({type:Boolean})],w.prototype,`open`,void 0),u([o({type:String})],w.prototype,`type`,void 0),u([o({type:String})],w.prototype,`size`,void 0),u([o({type:Boolean})],w.prototype,`hasRecentlySignedIn`,void 0),u([o({type:Boolean,attribute:!1})],w.prototype,`showUsername`,void 0),u([o({type:String})],w.prototype,`username`,void 0),u([o({type:Boolean,attribute:!1})],w.prototype,`showPassword`,void 0),u([o({type:String})],w.prototype,`password`,void 0),u([o({type:String})],w.prototype,`usernameError`,void 0),u([o({type:String})],w.prototype,`passwordError`,void 0),u([o({type:String})],w.prototype,`userInitials`,void 0),u([o({type:String})],w.prototype,`userLabel`,void 0),u([o({type:String})],w.prototype,`userRole`,void 0),u([o({type:Array,attribute:!1})],w.prototype,`recentUsers`,void 0),u([o({type:Array,attribute:!1})],w.prototype,`signedInActions`,void 0),u([o({type:String})],w.prototype,`primaryActionId`,void 0),u([o({type:Boolean,attribute:!1})],w.prototype,`showUseAnotherAccount`,void 0),w=u([c(`obc-user-menu`),t()],w);export{w as ObcUserMenu,C as ObcUserMenuSize,S as ObcUserMenuType};