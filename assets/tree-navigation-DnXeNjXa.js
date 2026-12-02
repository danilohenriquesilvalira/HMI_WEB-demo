import{$r as e,Sr as t,Xr as n,Yr as r,br as i,fr as a,ii as o,ni as s,ri as c,ti as l}from"./index-CmsU_36H.js";import"./tree-navigation-group-TsadoZS6.js";var u=l`* {
  -webkit-tap-highlight-color: transparent;
}

:host {
  display: block;
}

[role="tree"] {
  display: block;
}
`,d=`obc-tree-navigation-item`,f=`obc-tree-navigation-group`;function p(e){return e.tagName.toLowerCase()===f}function m(e){let t=e.tagName.toLowerCase();return t===d||t===f}var h=class extends n{constructor(...e){super(...e),this.ariaLabel=null,this.navigator=new a({getRows:()=>this.childRows(this),childRows:e=>this.childRows(e),isGroup:e=>p(e),isExpanded:e=>p(e)&&e.hasAttribute(`expanded`),setExpanded:(e,t)=>{p(e)&&(e.expanded=t)},innerItem:e=>this.innerItem(e),isDisabled:e=>this.innerItem(e)?.hasAttribute(`disabled`)??!1}),this.onKeydown=e=>{this.navigator.handleKeydown(e)&&e.preventDefault()},this.onExpandToggle=()=>{queueMicrotask(()=>this.updateBranches())}}innerItem(e){return p(e)?e.shadowRoot?.querySelector(d)??null:e}connectedCallback(){super.connectedCallback(),this.mutationObserver=new MutationObserver(()=>this.updateBranches()),this.mutationObserver.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`expanded`]}),this.addEventListener(`expand-toggle`,this.onExpandToggle),this.addEventListener(`keydown`,this.onKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.mutationObserver=void 0,this.removeEventListener(`expand-toggle`,this.onExpandToggle),this.removeEventListener(`keydown`,this.onKeydown)}firstUpdated(){this.updateBranches()}childRows(e){return Array.from(e.children).filter(m)}assignBranches(e,t,n){e.forEach((r,a)=>{let o=a===e.length-1;if(r.branches=n===0?[]:[...t.map(e=>e?i.straight:i.blank),o?i.corner:i.intersection],p(r)){let e=n===0?[]:[...t,!o];this.assignBranches(this.childRows(r),e,n+1)}})}updateBranches(){this.assignBranches(this.childRows(this),[],0),this.navigator.refresh()}render(){return e`<div
      role="tree"
      aria-label=${t(this.ariaLabel??void 0)}
    >
      <slot @slotchange=${()=>this.updateBranches()}></slot>
    </div>`}static{this.styles=s(u)}};c([r({type:String,attribute:`aria-label`})],h.prototype,`ariaLabel`,void 0),h=c([o(`obc-tree-navigation`)],h);export{h as ObcTreeNavigation};