import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ai as a,ii as o,ni as s,ri as c,ti as l}from"./index-thUkKZhw.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: inline-block;
}

.wrapper {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: var(--ui-components-tag-label-spacing-large);
  height: var(--ui-components-tag-visual-target);
  padding: var(--global-size-spacing-target-padding)
    var(--ui-components-tag-padding-horizontal);
  border: var(--ui-components-badge-icon-size-flat-border-weight) solid
    var(--indent-enabled-border-color);
  border-radius: var(--ui-components-tag-border-radius);
  background: var(--indent-enabled-background-color);
}

.wrapper .tag-icon-wrapper {
    display: flex;
    width: var(--ui-components-tag-icon-size);
    height: var(--ui-components-tag-icon-size);
    max-width: calc(
      var(--ui-components-tag-visual-target) -
        var(--global-size-spacing-target-padding) * 2 -
        var(--ui-components-badge-icon-size-flat-border-weight) * 2
    );
    max-height: calc(
      var(--ui-components-tag-visual-target) -
        var(--global-size-spacing-target-padding) * 2 -
        var(--ui-components-badge-icon-size-flat-border-weight) * 2
    );
  }

:is(.wrapper .tag-icon-wrapper) ::slotted(*) {
      display: block;
      width: 100%;
      height: 100%;
    }

.wrapper .tag-label-container {
    display: flex;
  }

.wrapper .tag-label {
    font-family: var(--global-typography-font-family);
    font-weight: var(--global-typography-ui-label-font-weight);
    font-size: var(--global-typography-ui-label-font-size);
    line-height: var(--global-typography-ui-label-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.wrapper.size-large {
    height: var(--ui-components-tag-visual-target-large);
    padding: var(--global-size-spacing-target-padding)
      var(--ui-components-tag-padding-horizontal-large);
  }

.wrapper.size-large .tag-icon-wrapper {
      width: var(--ui-components-tag-icon-size-large);
      height: var(--ui-components-tag-icon-size-large);
      max-width: calc(
        var(--ui-components-tag-visual-target-large) -
          var(--global-size-spacing-target-padding) * 2 -
          var(--ui-components-badge-icon-size-flat-border-weight) * 2
      );
      max-height: calc(
        var(--ui-components-tag-visual-target-large) -
          var(--global-size-spacing-target-padding) * 2 -
          var(--ui-components-badge-icon-size-flat-border-weight) * 2
      );
    }

.wrapper.size-large .tag-label {
      font-family: var(--global-typography-font-family);
      font-weight: var(--global-typography-ui-body-font-weight);
      font-size: var(--global-typography-ui-body-font-size);
      line-height: var(--global-typography-ui-body-line-height);
      font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
    }

.wrapper.color-gray {
    color: var(--on-indent-active-color);
    background: var(--indent-enabled-background-color);
    border-color: var(--indent-enabled-border-color);
  }

.wrapper.color-gray .tag-icon-wrapper {
      color: var(--on-indent-neutral-color);
    }

.wrapper.color-blue {
    color: var(--base-blue-600);
    background-color: var(--base-blue-050);
    border-color: var(--base-blue-100);
  }

.wrapper.color-blue .tag-icon-wrapper {
      color: var(--base-blue-500);
    }

.wrapper.color-cyan {
    color: var(--base-cyan-600);
    background-color: var(--base-cyan-050);
    border-color: var(--base-cyan-100);
  }

.wrapper.color-cyan .tag-icon-wrapper {
      color: var(--base-cyan-500);
    }

.wrapper.color-teal {
    color: var(--base-teal-600);
    background-color: var(--base-teal-050);
    border-color: var(--base-teal-100);
  }

.wrapper.color-teal .tag-icon-wrapper {
      color: var(--base-teal-500);
    }

.wrapper.color-green {
    color: var(--base-mint-600);
    background-color: var(--base-mint-050);
    border-color: var(--base-mint-100);
  }

.wrapper.color-green .tag-icon-wrapper {
      color: var(--base-mint-500);
    }

.wrapper.color-yellow {
    color: var(--base-yellow-600);
    background-color: var(--base-yellow-050);
    border-color: var(--base-yellow-100);
  }

.wrapper.color-yellow .tag-icon-wrapper {
      color: var(--base-yellow-500);
    }

.wrapper.color-orange {
    color: var(--base-orange-600);
    background-color: var(--base-orange-050);
    border-color: var(--base-orange-100);
  }

.wrapper.color-orange .tag-icon-wrapper {
      color: var(--base-orange-500);
    }

.wrapper.color-red {
    color: var(--base-red-600);
    background-color: var(--base-red-050);
    border-color: var(--base-red-100);
  }

.wrapper.color-red .tag-icon-wrapper {
      color: var(--base-red-500);
    }

.wrapper.color-purple {
    color: var(--base-purple-600);
    background-color: var(--base-purple-050);
    border-color: var(--base-purple-100);
  }

.wrapper.color-purple .tag-icon-wrapper {
      color: var(--base-purple-500);
    }

.wrapper.color-indigo {
    color: var(--base-indigo-600);
    background-color: var(--base-indigo-050);
    border-color: var(--base-indigo-100);
  }

.wrapper.color-indigo .tag-icon-wrapper {
      color: var(--base-indigo-500);
    }
`,d=a({ObcTag:()=>m,TagColor:()=>f,TagSize:()=>p}),f=function(e){return e.gray=`gray`,e.blue=`blue`,e.cyan=`cyan`,e.teal=`teal`,e.green=`green`,e.yellow=`yellow`,e.orange=`orange`,e.red=`red`,e.purple=`purple`,e.indigo=`indigo`,e}({}),p=function(e){return e.regular=`regular`,e.large=`large`,e}({}),m=class extends n{constructor(...e){super(...e),this.label=`Label`,this.color=`gray`,this.size=`regular`,this.hasIcon=!1}renderLeadingIcon(){return this.hasIcon?e`
      <div class="tag-icon-wrapper">
        <slot></slot>
      </div>
    `:i}render(){return e`
      <div
        class=${t({wrapper:!0,[`color-`+this.color]:!0,[`size-`+this.size]:!0})}
      >
        ${this.renderLeadingIcon()}
        <div class="tag-label-container">
          <span class="tag-label">${this.label}</span>
        </div>
      </div>
    `}static{this.styles=s(u)}};c([r({type:String})],m.prototype,`label`,void 0),c([r({type:String})],m.prototype,`color`,void 0),c([r({type:String})],m.prototype,`size`,void 0),c([r({type:Boolean})],m.prototype,`hasIcon`,void 0),m=c([o(`obc-tag`)],m);export{d as n,f as t};