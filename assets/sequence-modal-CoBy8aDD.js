import{$r as e,Sr as t,Xr as n,Yr as r,ii as i,ni as a,ri as o,ti as s}from"./index-h7jRc6dQ.js";import{ModalFocusController as c}from"./modal-focus-controller-BV8MlSYq.js";import{SequenceStyle as l,SequenceType as u,SequenceValue as d}from"./sequence-step-DcNdfkd1.js";import{ObcSequenceCardProgressType as f,ObcSequenceCardSize as p,ObcSequenceCardState as m,ObcSequenceCardTitleType as h}from"./sequence-card-BhHldC0a.js";var g=s`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  width: 557px;
  max-width: 557px;
}

.sequence-modal {
  outline: none; /* the landing point for focus on open, not a control; the ring stays on the controls */
  width: 100%;
  height: 506px;
}

.type-regular obc-sequence-card::part(title-text) {
  font-family: var(--global-typography-font-family);
  font-size: var(--global-typography-instrument-value-medium-font-size);
  line-height: var(--global-typography-instrument-value-medium-line-height);
  letter-spacing: var(
    --global-typography-instrument-value-medium-letter-spacing
  );
  font-feature-settings:
    "liga" off,
    "clig" off,
    "ss04" on;
  color: var(--element-active-color);
}

obc-sequence-card::part(action-container) {
  display: flex;
  justify-content: flex-end;
}

.sequence-modal-header-actions {
  display: flex;
  align-items: center;
}

.sequence-modal-divider {
  width: 1px;
  height: 24px;
  background-color: var(--border-divider-color);
}

obc-sequence-card::part(title-container) {
  gap: var(--ui-components-card-padding);
  padding-left: var(--ui-components-card-padding);
}
`,_=function(e){return e.Regular=`regular`,e.TwoLine=`two-line`,e}({}),v=class extends n{constructor(...e){super(...e),this.type=`regular`,this.stepLabel=``,this.stepValue=d.notStarted,this.modalTitle=``,this.subtitle=``,this.hasTimeStamp=!1,this.timeValue=``,this.timeLabel=``,this.hasActions=!1,this.closeLabel=`Close`,this.focusController=new c(this,()=>this.shadowRoot?.querySelector(`.sequence-modal`)??null),this.onCloseClick=()=>this.dispatchEvent(new CustomEvent(`close-click`))}onKeydown(e){e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),this.onCloseClick())}get isTwoLine(){return this.type===`two-line`}render(){let n=h.TwoLine,r=this.isTwoLine?this.subtitle:``;return e`
      <div
        class="sequence-modal type-${this.type}"
        role="dialog"
        aria-modal="true"
        aria-label=${t(this.modalTitle||void 0)}
        tabindex="-1"
        @keydown=${this.onKeydown}
      >
        <obc-sequence-card
          class="sequence-modal-card"
          .size=${p.Regular}
          .titleType=${n}
          .progressType=${f.Centered}
          .state=${m.Active}
          .fullWidth=${!0}
          .fullHeight=${!0}
          .horizontal=${!1}
          .showConnector=${!1}
          .hasLeadingIcon=${!1}
          .cardTitle=${this.modalTitle}
          .subtitle=${r}
          .hasTimeStamp=${this.hasTimeStamp}
          .timeLabel=${this.timeLabel}
          .time=${this.timeValue}
          .hasContent=${!0}
          .hasActions=${this.hasActions}
          .progressLabel=${this.stepLabel}
          .progressValue=${this.stepValue}
          .indicatorTypeOverride=${u.medium}
          .indicatorStyleOverride=${l.point}
        >
          <div class="sequence-modal-header-actions" slot="header-actions">
            <span class="sequence-modal-divider" aria-hidden="true"></span>
            <obc-icon-button
              class="close-button"
              variant="flat"
              aria-label=${this.closeLabel}
              @click=${this.onCloseClick}
            >
              <obi-close-google></obi-close-google>
            </obc-icon-button>
          </div>
          <slot name="actions" slot="actions"></slot>
          <slot></slot>
        </obc-sequence-card>
      </div>
    `}static{this.styles=a(g)}};o([r({type:String})],v.prototype,`type`,void 0),o([r({type:String})],v.prototype,`stepLabel`,void 0),o([r({type:String})],v.prototype,`stepValue`,void 0),o([r({type:String})],v.prototype,`modalTitle`,void 0),o([r({type:String})],v.prototype,`subtitle`,void 0),o([r({type:Boolean})],v.prototype,`hasTimeStamp`,void 0),o([r({type:String})],v.prototype,`timeValue`,void 0),o([r({type:String})],v.prototype,`timeLabel`,void 0),o([r({type:Boolean})],v.prototype,`hasActions`,void 0),o([r({type:String})],v.prototype,`closeLabel`,void 0),v=o([i(`obc-sequence-modal`)],v);export{v as ObcSequenceModal,_ as ObcSequenceModalType};