import{$r as e,Tr as t,Xn as n,Xr as r,Yr as i,ii as a,mr as o,ni as s,ri as c,ti as l}from"./index-ChT0uVmO.js";import"./icon-page-first-google-C3gNouXH.js";import"./icon-page-last-google-CkvumS0L.js";import"./progress-indicator-dots-OS9Qu_kK.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
}

.navigation-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
}

.navigation-wrapper.disabled {
    cursor: not-allowed;
    pointer-events: none;
    opacity: 0.6;
  }

:host([full-width]) .navigation-wrapper > obc-toggle-button-group,
:host([full-width]) .navigation-wrapper > obc-progress-indicator-dots {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  justify-content: center;
}
`,d=function(e){return e.regular=`regular`,e.flat=`flat`,e.condensed=`condensed`,e}({}),f=class extends r{constructor(...e){super(...e),this.variant=`regular`,this.pages=3,this.currentPage=1,this.fullWidth=!1,this.disabled=!1,this.handlePageChange=e=>{this.setCurrentPage(Number(e.detail.value))&&this.dispatchEvent(new CustomEvent(`select-page`,{detail:{page:Number(e.detail.value)}}))},this.handleFirstClick=()=>{this.canNavigateFirst&&(this.setCurrentPage(1),this.dispatchNavigateEvent(`first`))},this.handlePreviousClick=()=>{this.canNavigatePrevious&&(this.setCurrentPage(this.validatedCurrentPage-1),this.dispatchNavigateEvent(`previous`))},this.handleNextClick=()=>{this.canNavigateNext&&(this.setCurrentPage(this.validatedCurrentPage+1),this.dispatchNavigateEvent(`next`))},this.handleLastClick=()=>{this.canNavigateLast&&(this.setCurrentPage(this.validatedPages),this.dispatchNavigateEvent(`last`))}}get isCondensed(){return this.variant===`condensed`}get toggleButtonVariant(){return this.variant===`flat`?n.flat:n.regular}get validatedPages(){return Math.max(1,this.pages)}get validatedCurrentPage(){return o(this.currentPage,1,this.validatedPages)}get canNavigatePrevious(){return!this.disabled&&this.validatedCurrentPage>1}get canNavigateNext(){return console.log(`canNavigateNext`,this.disabled,this.validatedCurrentPage,this.validatedPages),!this.disabled&&this.validatedCurrentPage<this.validatedPages}get canNavigateFirst(){return!this.disabled&&this.canNavigatePrevious}get canNavigateLast(){return!this.disabled&&this.canNavigateNext}get pageNumbers(){return Array.from({length:this.validatedPages},(e,t)=>t+1)}get announceMessage(){return`Page ${this.validatedCurrentPage} of ${this.validatedPages}`}setCurrentPage(e){let t=o(e,1,this.validatedPages);return t!==this.currentPage&&(this.currentPage=t,this.dispatchEvent(new CustomEvent(`value`,{detail:{value:t}})),!0)}dispatchNavigateEvent(e){this.dispatchEvent(new CustomEvent(`navigate`,{detail:{action:e,currentPage:this.validatedCurrentPage}}))}renderToggleButtons(){return this.pageNumbers.map(t=>e`<obc-toggle-button-option
          .value=${t.toString()}
          .variant=${this.toggleButtonVariant}
          .selected=${t===this.validatedCurrentPage}
          .ariaLabel=${`Page ${t} of ${this.validatedPages}`}
        >
          ${t}
        </obc-toggle-button-option>`)}renderProgressIndicatorDots(){return e`
      <obc-progress-indicator-dots
        .totalSteps=${this.validatedPages}
        .currentStep=${this.validatedCurrentPage}
      ></obc-progress-indicator-dots>
    `}renderNavigation(){return e`
      <div
        class=${t({"navigation-wrapper":!0,disabled:this.disabled})}
        role="navigation"
        aria-label="Pagination"
      >
        <obc-icon-button
          variant="flat"
          aria-label="First page"
          aria-disabled=${this.canNavigateFirst}
          ?disabled=${!this.canNavigateFirst}
          @click=${this.handleFirstClick}
        >
          <obi-page-first-google></obi-page-first-google>
        </obc-icon-button>

        <obc-icon-button
          variant="flat"
          aria-label="Previous page"
          aria-disabled=${this.canNavigatePrevious}
          ?disabled=${!this.canNavigatePrevious}
          @click=${this.handlePreviousClick}
        >
          <obi-chevron-left-google></obi-chevron-left-google>
        </obc-icon-button>

        ${this.isCondensed?this.renderProgressIndicatorDots():e`<obc-toggle-button-group
                aria-label="Pages"
                .value=${this.validatedCurrentPage.toString()}
                .variant=${this.toggleButtonVariant}
                ?disabled=${this.disabled}
                @value=${this.handlePageChange}
              >
                ${this.renderToggleButtons()}
              </obc-toggle-button-group>`}

        <obc-icon-button
          variant="flat"
          aria-label="Next page"
          aria-disabled=${this.canNavigateNext}
          ?disabled=${!this.canNavigateNext}
          @click=${this.handleNextClick}
        >
          <obi-chevron-right-google></obi-chevron-right-google>
        </obc-icon-button>

        <obc-icon-button
          variant="flat"
          aria-label="Last page"
          aria-disabled=${this.canNavigateLast}
          ?disabled=${!this.canNavigateLast}
          @click=${this.handleLastClick}
        >
          <obi-page-last-google></obi-page-last-google>
        </obc-icon-button>
      </div>
    `}render(){return e`
      <div
        class=${t({wrapper:!0,"type-regular":this.variant===`regular`,"type-flat":this.variant===`flat`,"type-condensed":this.variant===`condensed`,disabled:this.disabled})}
      >
        <div class="content-container">${this.renderNavigation()}</div>
        <span
          aria-live="polite"
          aria-atomic="true"
          style="position:absolute;width:1px;height:1px;margin:-1px;clip:rect(0 0 0 0);overflow:hidden;"
        >
          ${this.announceMessage}
        </span>
      </div>
    `}static{this.styles=s(u)}};c([i({type:String})],f.prototype,`variant`,void 0),c([i({type:Number})],f.prototype,`pages`,void 0),c([i({type:Number,attribute:`current-page`})],f.prototype,`currentPage`,void 0),c([i({type:Boolean,attribute:`full-width`,reflect:!0})],f.prototype,`fullWidth`,void 0),c([i({type:Boolean})],f.prototype,`disabled`,void 0),f=c([a(`obc-pagination`)],f);export{f as ObcPagination,d as PaginationVariant};