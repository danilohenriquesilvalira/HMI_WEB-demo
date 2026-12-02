import{n as e}from"./events-CWaU2IYv.js";import{i as t,n,r,t as i}from"./readout-TDvTmX-_.js";import{$r as a,Tr as o,ai as s}from"./index-BM83JqvP.js";var c=s({renderInstrumentReadout:()=>l});function l(s){let{value:c,label:l=``,unit:u=``,fractionDigits:d=0,priority:f,size:p=r.large,direction:m=n.vertical,stacking:h=t.inline,alignment:g=i.vertical,hasValue:_=!0,centerValue:v=!1,centerMeta:y=!1,className:b,hintedZeros:x=!1,maxDigits:S=0}=s,C=o({[b??``]:!!b,"instrument-readout-center-value":v,"instrument-readout-center-meta":y});return a`
    <obc-readout
      class=${C}
      .size=${p}
      .priority=${f}
      .direction=${m}
      .stacking=${h}
      .alignment=${g}
      .hasValue=${_}
      .hasSetpoint=${!1}
      .hasAdvice=${!1}
      .value=${c??null}
      .fractionDigits=${d}
      .label=${l}
      .unit=${u}
      .valueOptions=${x?{hintedZeros:x}:void 0}
      .maxDigits=${S}
      @source-flyout-click=${e}
      @source-change=${e}
    ></obc-readout>
  `}export{l as n,c as t};