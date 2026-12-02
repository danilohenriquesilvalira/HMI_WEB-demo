import{$r as e,Tr as t,Xr as n,Yr as r,Zr as i,ii as a,ni as o,ri as s,ti as c}from"./index-CmsU_36H.js";import"./icon-up-iec-D6a6mjrR.js";import{SequenceStyle as l,SequenceType as u,SequenceValue as d}from"./sequence-step-CzicN-r2.js";var f=c`* {
  -webkit-tap-highlight-color: transparent;
}

* {
  box-sizing: border-box;
}

:host {
  display: block;
  width: 100%;
}

.sequence-toolbar {
  display: flex;
  align-items: center;
  padding: 5px;
  border: 1px solid var(--border-outline-color);
  background-color: var(--container-global-color);
}

.sequence-toolbar.type-sequential,.sequence-toolbar.type-unordered {
    width: 608px;
    justify-content: space-between;
    border-radius: 100px;
  }

:is(.sequence-toolbar.type-sequential,.sequence-toolbar.type-unordered) .step-container {
      display: flex;
      align-items: center;
    }

.sequence-toolbar.type-condensed {
    border-radius: 100px;
  }

.sequence-toolbar.type-condensed .condensed-label__current {
      font-weight: var(--font-weight-Bold, 670);
    }

.sequence-toolbar.type-condensed .condensed-label__divider {
      margin: 0 4px;
    }

:is(.sequence-toolbar .add-button) svg {
      width: 24px;
      height: 24px;
    }
`,p=function(e){return e.unordered=`unordered`,e.condensed=`condensed`,e.sequential=`sequential`,e}({}),m=class extends n{constructor(...e){super(...e),this.type=`unordered`,this.hasAdd=!1,this.onPrevClick=()=>this.dispatchEvent(new CustomEvent(`prev-click`,{bubbles:!0,composed:!0})),this.onNextClick=()=>this.dispatchEvent(new CustomEvent(`next-click`,{bubbles:!0,composed:!0})),this.onAddClick=()=>this.dispatchEvent(new CustomEvent(`add-click`,{bubbles:!0,composed:!0}))}static{this.styles=o(f)}renderAddButton(){return e`
      <obc-sequence-step
        class="add-button"
        variant="toolbar-add"
        aria-label="Add step"
        .type=${u.large}
        .styleType=${l.point}
        .value=${d.notStarted}
        .showStepInputConnector=${!1}
        .showStepOutputConnector=${!1}
        .hasIcon=${!1}
        @click=${this.onAddClick}
      >
        <obi-up-iec></obi-up-iec>
      </obc-sequence-step>
    `}renderSequentialLayout(){return e`
      <div class="sequence-step-item">
        <obc-sequence-step
          class="edge-button edge-button--outline"
          variant="toolbar-prev"
          .type=${u.large}
          .styleType=${l.regular}
          .value=${d.notStarted}
          .showStepInputConnector=${!1}
          .showStepOutputConnector=${!1}
          .hasIcon=${!1}
          @click=${this.onPrevClick}
        >
          <slot name="start">Previous</slot>
        </obc-sequence-step>
      </div>
      <div class="step-container" role="list">
        <slot></slot>
      </div>
      <div class="sequence-step-item">
        <obc-sequence-step
          class="edge-button"
          .type=${u.large}
          .styleType=${l.point}
          .value=${d.completed}
          .showStepInputConnector=${!1}
          .showStepOutputConnector=${!1}
          .hasIcon=${!1}
          @click=${this.onNextClick}
        >
          <slot name="end">Next</slot>
        </obc-sequence-step>
      </div>
    `}renderUnorderedLayout(t){return e`
      <div class="sequence-step-item">
        <obc-sequence-step
          class="edge-button edge-button--outline"
          .type=${u.large}
          .styleType=${l.regular}
          .value=${d.notStarted}
          .showStepInputConnector=${!1}
          .showStepOutputConnector=${!1}
          .hasIcon=${!1}
          @click=${this.onPrevClick}
        >
          <slot name="start">Previous</slot>
        </obc-sequence-step>
      </div>
      <div class="step-container" role="list">
        <slot></slot>
        ${t?this.renderAddButton():i}
      </div>
      <div class="sequence-step-item">
        <obc-sequence-step
          class="edge-button edge-button--outline"
          .type=${u.large}
          .styleType=${l.point}
          .value=${d.notStarted}
          .showStepInputConnector=${!1}
          .showStepOutputConnector=${!1}
          .hasIcon=${!1}
          @click=${this.onNextClick}
        >
          <slot name="end">Next</slot>
        </obc-sequence-step>
      </div>
    `}renderCondensedLayout(t){return e`
      <div class="condensed-control condensed-start">
        <obc-sequence-step
          class="condensed-icon"
          variant="toolbar-condensed-icon"
          .type=${u.large}
          .styleType=${l.point}
          .value=${d.notStarted}
          .showStepInputConnector=${!1}
          .showStepOutputConnector=${!1}
          .hasIcon=${!1}
          aria-label="Previous"
          @click=${this.onPrevClick}
        >
          <obi-chevron-left-google></obi-chevron-left-google>
        </obc-sequence-step>
      </div>
      <obc-sequence-step
        class="condensed-label"
        .type=${u.large}
        .styleType=${l.regular}
        .value=${d.notStarted}
        .showStepInputConnector=${!1}
        .showStepOutputConnector=${!1}
        .hasIcon=${!1}
      >
        <span class="condensed-label__current">
          <slot name="condensed-current">2</slot>
        </span>
        <span class="condensed-label__divider"> / </span>
        <span class="condensed-label__total">
          <slot name="condensed-total">4</slot>
        </span>
      </obc-sequence-step>
      ${t?this.renderAddButton():i}
      <div class="condensed-control condensed-end">
        <obc-sequence-step
          class="condensed-icon"
          variant="toolbar-condensed-icon"
          .type=${u.large}
          .styleType=${l.point}
          .value=${d.notStarted}
          .showStepInputConnector=${!1}
          .showStepOutputConnector=${!1}
          .hasIcon=${!1}
          aria-label="Next"
          @click=${this.onNextClick}
        >
          <obi-chevron-right-google></obi-chevron-right-google>
        </obc-sequence-step>
      </div>
    `}render(){let n=this.hasAdd&&this.type!==`sequential`,r=t({"sequence-toolbar":!0,[`type-${this.type}`]:!0}),i;switch(this.type){case`condensed`:i=this.renderCondensedLayout(n);break;case`sequential`:i=this.renderSequentialLayout();break;default:i=this.renderUnorderedLayout(n)}return e`<div class=${r}>${i}</div>`}};s([r({type:String,reflect:!0})],m.prototype,`type`,void 0),s([r({type:Boolean})],m.prototype,`hasAdd`,void 0),m=s([a(`obc-sequence-toolbar`)],m);export{m as ObcSequenceToolbar,p as SequenceToolbarType};