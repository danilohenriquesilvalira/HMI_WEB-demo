import{ai as e,ei as t}from"./index-BM83JqvP.js";var n=e({circle:()=>r,ringOutside:()=>i});function r(e,n){return n.strokePosition===`center`?t`<circle id=${e} cx="0" cy="0" 
      r=${n.radius} vector-effect="non-scaling-stroke" 
      stroke=${n.strokeColor}  stroke-width=${n.strokeWidth} 
      fill=${n.fillColor}>`:n.strokePosition===`inside`?t`
		<defs>
			<clipPath id="clip${e}">
				<circle id=${e} cx="0" cy="0" r=${n.radius} vector-effect="non-scaling-stroke" />
			</clipPath>
		</defs>
		<g>
			<circle id=${e} cx="0" cy="0" r=${n.radius} vector-effect="non-scaling-stroke" stroke=${n.strokeColor}  stroke-width=${n.strokeWidth*2} fill=${n.fillColor} clip-path="url(#clip${e})"/>
		</g>
  `:t`
		<circle id=${e} cx="0" cy="0" r=${n.radius} vector-effect="non-scaling-stroke" stroke=${n.strokeColor} stroke-width=${n.strokeWidth*2} fill=${n.fillColor}/>
		  `}function i(e,n){return t`
		<defs>
				<mask id="${e}">
					<rect x="-50%" y="-50%" width="100%" height="100%" fill="white" />
					<circle cx="0" cy="0" r=${n.radius} fill="black" />
				</mask>
		</defs>
  		<circle  cx="0" cy="0" r=${n.radius} stroke-width=${n.strokeWidth*2} fill="none" stroke=${n.strokeColor}  vector-effect="non-scaling-stroke" mask="url(#${e})" />
	`}export{n,i as r,r as t};