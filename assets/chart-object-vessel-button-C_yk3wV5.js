import{Tr as e,Xr as t,Yr as n,Zr as r,ar as i,cr as a,gr as o,ii as s,ni as c,or as l,ri as u,ti as d}from"./index-BM83JqvP.js";import{o as f}from"./vessel-BRLWmltu.js";var p=d`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  width: fit-content;
  display: block;
}

.wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--maneuvering-components-poi-button-touch-target);
  height: var(--maneuvering-components-poi-button-touch-target);
  appearance: none;
  border: none;
  background: transparent;

  color: var(--on-flat-active-color);

  flex-shrink: 0;
  --label-y-offset: 16px;
  --label-x-offset: 12px;
}

.wrapper:has(.selection-frame) {
    --label-y-offset: 8px;
    --label-x-offset: 8px;
  }

.wrapper .visible-wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    flex-direction: column;
    border: 1px solid transparent;
  }

.wrapper.type-flat .visible-wrapper {
      width: 36px;
      height: 36px;
    }

.wrapper.type-flat.has-alert {
      --label-y-offset: 4px;
      --label-x-offset: 4px;
    }

.wrapper.type-flat.has-alert .selection-frame {
        width: 44px;
        height: 44px;
      }

.wrapper.type-flat-large,.wrapper.type-large,.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot {
    width: 64px;
    height: 64px;
  }

:is(.wrapper.type-flat-large,.wrapper.type-large,.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot) .icon-wrapper {
      width: 36px;
      height: 36px;
    }

:is(.wrapper.type-flat-large,.wrapper.type-large,.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot) .selection-frame {
      width: 43px;
      height: 43px;
    }

:is(.wrapper.type-flat-large,.wrapper.type-large,.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot) .visible-wrapper {
      width: 52px;
      height: 52px;
      border-radius: 100%;
    }

.has-alert:is(.wrapper.type-flat-large,.wrapper.type-large,.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot) {
      --label-y-offset: 4px;
      --label-x-offset: 4px;
    }

.has-alert:is(.wrapper.type-flat-large,.wrapper.type-large,.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot) .selection-frame {
        width: 60px;
        height: 60px;
      }

:is(.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot) .icon-wrapper {
      width: 24px;
      height: 24px;
    }

:is(.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot) .selection-frame {
      width: 55px;
      height: 55px;
    }

:is(.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot):has(.selection-frame) {
      --label-y-offset: 4px;
      --label-x-offset: 4px;
    }

.has-alert:is(.wrapper.type-flat-speed-rot,.wrapper.type-button-speed-rot) .selection-frame {
        width: 60px;
        height: 60px;
      }

.wrapper.type-large,.wrapper.type-button-speed-rot {
    --label-y-offset: 8px;
    --label-x-offset: 8px;
  }

:is(.wrapper.type-large,.wrapper.type-button-speed-rot) .selection-frame {
      width: 56px;
      height: 56px;
    }

:is(.wrapper.type-large,.wrapper.type-button-speed-rot):has(.selection-frame) {
      --label-y-offset: 4px;
      --label-x-offset: 4px;
    }

:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot) {
  cursor: pointer;
}

:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot):focus {
  outline: none;
}

:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot) .visible-wrapper {
  border-color: var(--normal-enabled-border-color);
  background-color: var(--normal-enabled-background-color);
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  --base-border-color: var(--normal-enabled-border-color);
  --base-background-color: var(--normal-enabled-background-color);
}

.activated:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot) .visible-wrapper {
  border-color: var(--normal-activated-border-color);
  background-color: var(--normal-activated-background-color);
  --base-border-color: var(--normal-activated-border-color);
  --base-background-color: var(--normal-activated-background-color);
}

@media (hover:hover) {

:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot):hover .visible-wrapper {
    border-color: color-mix(in srgb, var(--normal-hover-border-color) calc(var(--obc-can-hover) * 100%), var(--base-border-color));
    background-color: color-mix(in srgb, var(--normal-hover-background-color) calc(var(--obc-can-hover) * 100%), var(--base-background-color));
  }
}

:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot):active .visible-wrapper {
  border-color: var(--normal-pressed-border-color);
  background-color: var(--normal-pressed-background-color);
}

:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot):focus-visible .visible-wrapper {
  outline-color: var(--border-focus-color);
  outline-width: var(--global-size-spacing-border-weight-focusframe);
  outline-style: solid;
  border-color: var(--container-global-color);
  z-index: 1;
}

:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot):disabled .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

.disabled:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot) .visible-wrapper {
  border-color: var(--normal-disabled-border-color);
  background-color: var(--normal-disabled-background-color);
  cursor: not-allowed;
  color: var(--on-normal-disabled-color) !important;
}

:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot):disabled {
  cursor: not-allowed;
}

.disabled:is(.wrapper.type-button,.wrapper.type-large,.wrapper.type-button-speed-rot) {
  cursor: not-allowed;
}

.wrapper.type-button .visible-wrapper {
      width: var(--maneuvering-components-poi-button-visual-target-round);
      height: var(--maneuvering-components-poi-button-visual-target-round);
      border-radius: 100%;
    }

.wrapper.type-button {

    --label-y-offset: 8px;
    --label-x-offset: 8px;
  }

.wrapper.type-button:has(.selection-frame) {
      --label-y-offset: 4px;
      --label-x-offset: 4px;
    }

.wrapper.type-button:has(.selection-frame) .selection-frame {
        width: 40px;
        height: 40px;
      }

.wrapper.type-button.has-alert {
      --label-y-offset: 4px;
      --label-x-offset: 4px;
    }

.wrapper.type-button.has-alert .selection-frame {
        width: 44px;
        height: 44px;
      }

.icon-wrapper {
  width: 24px;
  height: 24px;
  position: relative;
}

.icon-wrapper .icon-silhouette,.icon-wrapper .icon-primary {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

.icon-wrapper .icon-silhouette {
    stroke: var(--border-silhouette-color);
    stroke-width: 2;
    z-index: -1;
  }

.icon-wrapper .icon-primary {
    --element-active-color: var(--on-flat-active-color);
  }

.state-alarm .icon-primary {
    --element-active-color: var(--alert-alarm-outline-color);
  }

.state-alarm {
  color: var(--alert-alarm-outline-color);
}

.alert-ring {
  position: absolute;
  top: -3.5px;
  left: -3.5px;
  right: -3.5px;
  bottom: -3.5px;
  border-radius: 100%;
  border: 5px solid var(--alert-alarm-outline-color);
  outline: 4px solid var(--alert-alarm-color);
  outline-offset: -4.5px;
}

.state-caution .alert-ring {
    outline-color: var(--alert-caution-color);
    border-color: var(--alert-caution-outline-color);
  }

.state-warning .alert-ring {
    outline-color: var(--alert-warning-color);
    border-color: var(--alert-warning-outline-color);
  }

.number-wrapper,
.name-wrapper {
  position: absolute;
  top: calc(100% - var(--label-y-offset));
  font-family: var(--global-typography-font-family);
  font-size: var(--global-typography-instrument-value-small-font-size);
  line-height: var(--global-typography-instrument-value-small-line-height);
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-active-color);
  text-wrap: nowrap;
  transition:
    top 100ms ease,
    left 100ms ease,
    right 100ms ease;
}

.number-wrapper {
  right: calc(100% - var(--label-x-offset));
}

.name-wrapper {
  left: calc(100% - var(--label-x-offset));
}

:is(.state-active,.wrapper:has(.selection-frame),.state-warning,.state-caution,.state-alarm) .number-wrapper,:is(.state-active,.wrapper:has(.selection-frame),.state-warning,.state-caution,.state-alarm) .name-wrapper {
    font-family: var(--global-typography-font-family);
    font-size: var(--global-typography-instrument-value-small-font-size);
    line-height: var(--global-typography-instrument-value-small-line-height);
    font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  }

.selection-frame {
  position: absolute;
  top: 0;
  left: 0;
  margin: auto;
  bottom: 0;
  right: 0;
  width: 31px;
  height: 31px;
  border-radius: 4px;
  transition:
    width 100ms ease,
    height 100ms ease;

  border: 1.5px solid var(--element-active-color);
  clip-path: polygon(
    /* top left */ 8px 0,
    0 0,
    0 8px,
    8px 8px,
    /* top right */ calc(100% - 8px) 8px,
    calc(100% - 8px) 0,
    100% 0,
    100% 8px,
    calc(100% - 8px) 8px,
    /* bottom right */ calc(100% - 8px) calc(100% - 8px),
    calc(100% - 8px) 100%,
    100% 100%,
    100% calc(100% - 8px),
    calc(100% - 8px) calc(100% - 8px),
    /* bottom left */ 8px calc(100% - 8px),
    0 calc(100% - 8px),
    0 100%,
    8px 100%,
    8px calc(100% - 8px)
  );
}

.course-arrow {
  position: absolute;
  left: 50%;
  transform: translate(-50%, -50%) rotate(calc(var(--course, 0deg)));
  transform-origin: center bottom;
}

.cross-line {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) rotate(calc(var(--heading, 0deg)));
  transform-origin: center center;
}

.vessel-image-wrapper {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%) rotate(calc(var(--heading, 0deg)));
  transform-origin: center center;
}

.vessel-image-wrapper > slot {
    width: var(--image-size, 0px);
    height: var(--image-size, 0px);
  }

.vessel-image-wrapper > svg {
    width: calc(var(--image-size, 0px) * 160 / 136.87);
    height: calc(var(--image-size, 0px) * 160 / 136.87);
  }
`,m=function(e){return e.Stopped=`stopped`,e.One=`one`,e.Two=`two`,e.Three=`three`,e.Anchored=`anchored`,e}({}),h=function(e){return e.Enabled=`enabled`,e.Active=`active`,e.Disabled=`disabled`,e.Caution=`caution`,e.Warning=`warning`,e.Alarm=`alarm`,e}({}),g=function(e){return e.Flat=`flat`,e.Button=`button`,e.FlatLarge=`flat-large`,e.Large=`large`,e.FlatSpeedRot=`flat-speed-rot`,e.ButtonSpeedRot=`button-speed-rot`,e}({}),_=class extends t{constructor(...e){super(...e),this.heading=0,this.course=0,this.speedIndicator=`two`,this.turnRate=0,this.number=void 0,this.name=void 0,this.state=`enabled`,this.type=`flat`,this.selected=!1,this.courseArrowPx=void 0,this.ownShipIndicator=!1,this.vesselImage=null,this.vesselImageSize=80}render(){let t=[`button`,`large`,`button-speed-rot`].includes(this.type)?l`button`:l`div`,n=[`alarm`,`warning`,`caution`].includes(this.state);return a`
      <${t}
        class=${e({wrapper:!0,[`state-${this.state}`]:!0,[`type-${this.type}`]:!0,"has-alert":n,selected:this.selected})}
        style="--heading: ${this.heading}deg;"
      >
      ${this.getVesselImageIcon()}
      ${this.getCourseArrowIcon()}
       ${this.getOwnShipIndicatorIcon()}
        <div class="visible-wrapper" style="transform: rotate(${this.heading}deg);">
          ${this.getTurnRateIcon()}
        <div
            class="icon-wrapper" 
          >
            <span class="icon-silhouette" part="icon-silhouette">
              <slot name="silhouette"></slot>
            </span>
            <span class="icon-primary" part="icon">
              <slot></slot>
            </span>

          </div>
          ${this.getSpeedIndicatorIcon()}
          ${n?a`<div class="alert-ring"></div>`:r}
        </div>
        ${this.selected?a`<div class="selection-frame"></div>`:r}
        ${this.number?a`<div class="number-wrapper">
                <slot name="number">${this.number}</slot>
              </div>`:r}
        ${this.name?a`<div class="name-wrapper">
                <slot name="name">${this.name}</slot>
              </div>`:r}
        
      </${t}>
    `}getSpeedIndicatorIcon(){if(![`button-speed-rot`,`flat-speed-rot`].includes(this.type))return r;let e=[];switch(this.speedIndicator){case`one`:e=[0];break;case`two`:e=[-2,2];break;case`three`:e=[-4,0,4]}let t;if(this.speedIndicator===`stopped`)t=i`
        <circle cx="0" cy="0" r="4" fill="none" stroke="currentColor" stroke-width="1.5" />
      `;else if(this.speedIndicator===`anchored`)return i`
      <svg width="16" height="12" viewBox="0 0 16 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8.75 3.25H10.75V4.75H8.75V8.38379C8.81975 8.36184 8.88925 8.33765 8.95703 8.30957C9.26022 8.18394 9.53551 7.99964 9.76758 7.76758C9.99964 7.53551 10.1839 7.26022 10.3096 6.95703C10.4352 6.65372 10.5 6.3283 10.5 6H12C12 6.52517 11.8962 7.04506 11.6953 7.53027C11.4943 8.01558 11.1996 8.45669 10.8281 8.82812C10.4567 9.19956 10.0156 9.49429 9.53027 9.69531C9.04506 9.89624 8.52517 10 8 10C7.47483 10 6.95494 9.89624 6.46973 9.69531C5.98442 9.49429 5.54331 9.19956 5.17188 8.82812C4.80044 8.45669 4.50571 8.01558 4.30469 7.53027C4.10376 7.04506 4 6.52517 4 6H5.5C5.5 6.3283 5.56479 6.65372 5.69043 6.95703C5.81606 7.26022 6.00036 7.53551 6.23242 7.76758C6.46449 7.99964 6.73978 8.18394 7.04297 8.30957C7.11075 8.33765 7.18025 8.36184 7.25 8.38379V4.75H5.25V3.25H7.25V1.25H8.75V3.25Z" fill="currentColor" />
      </svg>
      `;return a`
      <svg
        width="16"
        height="12"
        viewBox="-8 -6 16 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        ${e.map(e=>i`
          <line
            x1="${e}"
            y1="-3"
            x2="${e}"
            y2="3"
            stroke-linecap="round"
            stroke-width="1.5"
            stroke="currentColor"
          />
        `)}
        ${t}
      </svg>
    `}getTurnRateIcon(){if(![`button-speed-rot`,`flat-speed-rot`].includes(this.type))return r;let e=(Number.isFinite(this.turnRate)?this.turnRate:0)/100*12,t=-24*Math.cos(o(e))+24+3,n=24*Math.sin(o(e))+8;return a`
      <svg
        width="16"
        height="12"
        viewBox="0 0 16 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 9 V 3 A ${24} ${24} 0 0 1 ${n} ${t}"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    `}getCourseArrowIcon(){if(this.courseArrowPx===void 0)return r;let e=this.courseArrowPx,t=`var(--element-active-color)`;return this.state===`alarm`&&(t=`var(--alert-alarm-color)`),a`
      <svg
        width="256"
        height=${e}
        viewBox="-128 0 256 ${e}"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="course-arrow"
        style="--course: ${this.course}deg; --color: ${t}"
      >
        <line
          x1="0"
          y1="24"
          x2="0"
          y2=${e}
          stroke-width="4"
          stroke="var(--border-silhouette-color)"
          stroke-linecap="round"
        />
        <line
          x1="0"
          y1="24"
          x2="0"
          y2=${e}
          stroke-width="2"
          stroke="var(--color)"
          stroke-linecap="square"
          stroke-dasharray="4 4"
          stroke-linejoin="square"
        />
        <g transform="translate(-12 0)">
          <path
            d="M11.5457 11.2919L13.3638 12.1253L13.3638 12.1252L11.5457 11.2919ZM12.4548 11.2919L10.6367 12.1252L10.6367 12.1253L12.4548 11.2919ZM16.7136 20.5829L18.5317 19.7496L18.5317 19.7495L16.7136 20.5829ZM15.8044 21.9999L15.8044 23.9999L15.805 23.9999L15.8044 21.9999ZM14.8953 21.4169L13.0772 22.2503L13.0774 22.2507L14.8953 21.4169ZM11.9998 15.1005L13.8178 14.2671L11.9994 10.3004L10.1816 14.2673L11.9998 15.1005ZM9.10522 21.4169L10.9233 22.2504L10.9234 22.2501L9.10522 21.4169ZM8.19604 21.9999L8.19604 23.9999L8.1964 23.9999L8.19604 21.9999ZM7.28687 20.5829L5.46877 19.7495L5.46874 19.7496L7.28687 20.5829ZM11.5457 2.2919L13.3638 3.12527L13.3638 3.12521L11.5457 2.2919ZM12.4548 2.2919L10.6367 3.12521L10.6367 3.12527L12.4548 2.2919ZM16.7136 11.5829L18.5317 10.7496L18.5317 10.7495L16.7136 11.5829ZM15.8044 12.9999L15.8044 14.9999L15.805 14.9999L15.8044 12.9999ZM14.8953 12.4169L13.0772 13.2503L13.0774 13.2507L14.8953 12.4169ZM11.9998 6.10049L13.8178 5.26706L11.9994 1.30035L10.1816 5.2673L11.9998 6.10049ZM9.10522 12.4169L10.9233 13.2504L10.9234 13.2501L9.10522 12.4169ZM8.19604 12.9999L8.19604 14.9999L8.19643 14.9999L8.19604 12.9999ZM7.28687 11.5829L5.46877 10.7495L5.46874 10.7496L7.28687 11.5829ZM11.5457 11.2919L13.3638 12.1252C12.829 13.2919 11.1714 13.2919 10.6367 12.1252L12.4548 11.2919L14.273 10.4586C13.3817 8.5141 10.6187 8.5141 9.72752 10.4586L11.5457 11.2919ZM12.4548 11.2919L10.6367 12.1253L14.8955 21.4163L16.7136 20.5829L18.5317 19.7495L14.2729 10.4585L12.4548 11.2919ZM16.7136 20.5829L14.8955 21.4162C14.5917 20.7534 15.076 20.0001 15.8039 19.9999L15.8044 21.9999L15.805 23.9999C17.9899 23.9993 19.4426 21.737 18.5317 19.7496L16.7136 20.5829ZM15.8044 21.9999V19.9999C16.1945 19.9999 16.5498 20.227 16.7132 20.5831L14.8953 21.4169L13.0774 22.2507C13.5666 23.3174 14.6325 23.9999 15.8044 23.9999V21.9999ZM14.8953 21.4169L16.7133 20.5835L13.8178 14.2671L11.9998 15.1005L10.1817 15.9339L13.0772 22.2503L14.8953 21.4169ZM11.9998 15.1005L10.1816 14.2673L7.28704 20.5837L9.10522 21.4169L10.9234 22.2501L13.8179 15.9337L11.9998 15.1005ZM9.10522 21.4169L7.28718 20.5834C7.45077 20.2266 7.80642 20 8.19569 19.9999L8.19604 21.9999L8.1964 23.9999C9.36748 23.9997 10.4339 23.3179 10.9233 22.2504L9.10522 21.4169ZM8.19604 21.9999L8.19604 19.9999C8.92502 19.9999 9.40845 20.7541 9.10499 21.4162L7.28687 20.5829L5.46874 19.7496C4.55809 21.7365 6.00978 23.9999 8.19604 23.9999V21.9999ZM7.28687 20.5829L9.10496 21.4163L13.3638 12.1253L11.5457 11.2919L9.72755 10.4585L5.46877 19.7495L7.28687 20.5829ZM11.5457 2.2919L13.3638 3.12521C12.829 4.2919 11.1714 4.2919 10.6367 3.12521L12.4548 2.2919L14.273 1.45859C13.3817 -0.485895 10.6187 -0.485895 9.72752 1.45859L11.5457 2.2919ZM12.4548 2.2919L10.6367 3.12527L14.8955 12.4163L16.7136 11.5829L18.5317 10.7495L14.2729 1.45852L12.4548 2.2919ZM16.7136 11.5829L14.8955 12.4162C14.5917 11.7534 15.076 11.0001 15.8039 10.9999L15.8044 12.9999L15.805 14.9999C17.9899 14.9993 19.4427 12.7371 18.5317 10.7496L16.7136 11.5829ZM15.8044 12.9999V10.9999C16.1946 10.9999 16.5498 11.227 16.7131 11.5831L14.8953 12.4169L13.0774 13.2507C13.5666 14.3174 14.6325 14.9999 15.8044 14.9999V12.9999ZM14.8953 12.4169L16.7133 11.5835L13.8178 5.26706L11.9998 6.10049L10.1817 6.93392L13.0772 13.2503L14.8953 12.4169ZM11.9998 6.10049L10.1816 5.2673L7.28704 11.5837L9.10522 12.4169L10.9234 13.2501L13.8179 6.93368L11.9998 6.10049ZM9.10522 12.4169L7.28717 11.5834C7.45078 11.2265 7.80645 11 8.19566 10.9999L8.19604 12.9999L8.19643 14.9999C9.36745 14.9997 10.4339 14.3179 10.9233 13.2504L9.10522 12.4169ZM8.19604 12.9999V10.9999C8.92502 10.9999 9.40845 11.7541 9.10499 12.4162L7.28687 11.5829L5.46874 10.7496C4.55809 12.7365 6.00978 14.9999 8.19604 14.9999V12.9999ZM7.28687 11.5829L9.10496 12.4163L13.3638 3.12527L11.5457 2.2919L9.72755 1.45852L5.46877 10.7495L7.28687 11.5829Z"
            fill="var(--border-silhouette-color)"
          />
          <path
            d="M11.5457 11.2919C11.7239 10.903 12.2766 10.903 12.4548 11.2919L16.7136 20.5829C17.0172 21.2452 16.5329 21.9997 15.8044 21.9999C15.4135 21.9999 15.0582 21.7722 14.8953 21.4169L11.9998 15.1005L9.10522 21.4169C8.94231 21.7722 8.58695 21.9998 8.19604 21.9999C7.4674 21.9999 6.98327 21.2453 7.28687 20.5829L11.5457 11.2919ZM11.5457 2.2919C11.7239 1.903 12.2766 1.903 12.4548 2.2919L16.7136 11.5829C17.0172 12.2452 16.5329 12.9997 15.8044 12.9999C15.4135 12.9999 15.0582 12.7722 14.8953 12.4169L11.9998 6.10049L9.10522 12.4169C8.94232 12.7722 8.58695 12.9998 8.19604 12.9999C7.4674 12.9999 6.98327 12.2453 7.28687 11.5829L11.5457 2.2919Z"
            fill="var(--color)"
          />
        </g>
      </svg>
    `}getOwnShipIndicatorIcon(){return this.ownShipIndicator?a`
      <svg
        width="64"
        height="256"
        viewBox="-32 -128 64 256"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="cross-line"
      >
        <circle cx="0" cy="0" r="2" fill="var(--element-active-color)" />
        <line
          x1="-32"
          x2="-4"
          y1="0"
          y2="0"
          stroke="var(--element-active-color)"
          stroke-width="1"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <line
          x1="32"
          x2="4"
          y1="0"
          y2="0"
          stroke="var(--element-active-color)"
          stroke-width="1"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <line
          x1="0"
          x2="0"
          y1="-4"
          y2="-128"
          stroke="var(--element-active-color)"
          stroke-width="1"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <line
          x1="0"
          x2="0"
          y1="4"
          y2="128"
          stroke="var(--element-active-color)"
          stroke-width="1"
          stroke-dasharray="1 2"
        />
      </svg>
    `:r}getVesselImageIcon(){return this.vesselImage?a`<div
      class="vessel-image-wrapper"
      style="--image-size: ${this.vesselImageSize}px;"
      part="vessel-image-wrapper"
    >
      ${f[this.vesselImage]}
    </div>`:a`<div
        class="vessel-image-wrapper"
        style="--image-size: ${this.vesselImageSize}px;"
        part="vessel-image-wrapper"
      >
        <slot name="vessel-image"></slot>
      </div>`}static{this.styles=c(p)}};u([n({type:Number})],_.prototype,`heading`,void 0),u([n({type:Number})],_.prototype,`course`,void 0),u([n({type:String})],_.prototype,`speedIndicator`,void 0),u([n({type:Number})],_.prototype,`turnRate`,void 0),u([n({type:Number})],_.prototype,`number`,void 0),u([n({type:String})],_.prototype,`name`,void 0),u([n({type:String})],_.prototype,`state`,void 0),u([n({type:String})],_.prototype,`type`,void 0),u([n({type:Boolean})],_.prototype,`selected`,void 0),u([n({type:Number})],_.prototype,`courseArrowPx`,void 0),u([n({type:Boolean})],_.prototype,`ownShipIndicator`,void 0),u([n({type:String})],_.prototype,`vesselImage`,void 0),u([n({type:Number})],_.prototype,`vesselImageSize`,void 0),_=u([s(`obc-chart-object-vessel-button`)],_);export{_ as ObcChartObjectVesselButton,m as SpeedIndicator,h as State,g as Type};