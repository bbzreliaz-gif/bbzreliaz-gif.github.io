// Vector cutouts shared by the book and the lecture.
const paperArt = Object.freeze({
  "bs-cloud.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
<rect x="96" y="62" width="5" height="136" rx="0" fill="#bd9e7c"/>
<rect x="5" y="38" width="189" height="43" rx="21" fill="#f9f0df"/>
<circle cx="59" cy="40" r="31" fill="#f9f0df"/>
<circle cx="110" cy="37" r="36" fill="#f9f0df"/>
<circle cx="146" cy="48" r="26" fill="#f9f0df"/>

</svg>`,
  "bs-desk.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 142">
<path d="M14 129H406L418 141H2Z" fill="#caba9d"/>
<rect x="28" y="29" width="360" height="101" rx="0" fill="#805f40"/>
<rect x="26" y="30" width="21" height="101" rx="0" fill="#bd9e7c"/>
<rect x="373" y="30" width="21" height="101" rx="0" fill="#bd9e7c"/>
<rect x="47" y="43" width="326" height="82" rx="0" fill="#9d7959"/>
<rect x="54" y="52" width="312" height="67" rx="0" fill="#bd9e7c"/>
<rect x="196" y="52" width="4" height="67" rx="0" fill="#9d7959"/>
<path d="M39 0L381 0L420 31H0Z" fill="#d0c1a6"/>
<rect x="0" y="31" width="420" height="11" rx="0" fill="#805f40"/>
<rect x="0" y="30" width="420" height="3" rx="0" fill="#e0cbab"/>
<rect x="56" y="78" width="307" height="3" rx="0" fill="#ac8b68"/>
<circle cx="129" cy="64" r="4" fill="#e4b657"/>
<circle cx="281" cy="64" r="4" fill="#e4b657"/>

</svg>`,
  "bs-hall.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 345">
<path d="M20 107H970L997 125V331H20Z" fill="#c16b5c"/>
<path d="M970 107L997 125V331H970Z" fill="#904333"/>
<rect x="20" y="103" width="950" height="9" rx="0" fill="#d0c1a6"/>
<rect x="20" y="112" width="950" height="5" rx="0" fill="#f9f0df"/>
<rect x="20" y="296" width="950" height="9" rx="0" fill="#f2e5ca"/>
<g transform="translate(62 131)"><rect x="0" y="0" width="80" height="152" rx="40" fill="#f2e5ca"/>
<rect x="6" y="6" width="68" height="140" rx="34" fill="#29495b"/>
<path d="M12 42Q13 8 47 7Q6 0 6 43V114L12 121Z" fill="#203a4a"/>
<rect x="38" y="5" width="4" height="142" rx="0" fill="#f2e5ca"/>
<rect x="5" y="60" width="70" height="4" rx="0" fill="#f2e5ca"/>
</g>
<g transform="translate(180 131)"><rect x="0" y="0" width="80" height="152" rx="40" fill="#f2e5ca"/>
<rect x="6" y="6" width="68" height="140" rx="34" fill="#29495b"/>
<path d="M12 42Q13 8 47 7Q6 0 6 43V114L12 121Z" fill="#203a4a"/>
<rect x="38" y="5" width="4" height="142" rx="0" fill="#f2e5ca"/>
<rect x="5" y="60" width="70" height="4" rx="0" fill="#f2e5ca"/>
</g>
<g transform="translate(298 131)"><rect x="0" y="0" width="80" height="152" rx="40" fill="#f2e5ca"/>
<rect x="6" y="6" width="68" height="140" rx="34" fill="#29495b"/>
<path d="M12 42Q13 8 47 7Q6 0 6 43V114L12 121Z" fill="#203a4a"/>
<rect x="38" y="5" width="4" height="142" rx="0" fill="#f2e5ca"/>
<rect x="5" y="60" width="70" height="4" rx="0" fill="#f2e5ca"/>
</g>
<g transform="translate(610 131)"><rect x="0" y="0" width="80" height="152" rx="40" fill="#f2e5ca"/>
<rect x="6" y="6" width="68" height="140" rx="34" fill="#29495b"/>
<path d="M12 42Q13 8 47 7Q6 0 6 43V114L12 121Z" fill="#203a4a"/>
<rect x="38" y="5" width="4" height="142" rx="0" fill="#f2e5ca"/>
<rect x="5" y="60" width="70" height="4" rx="0" fill="#f2e5ca"/>
</g>
<g transform="translate(728 131)"><rect x="0" y="0" width="80" height="152" rx="40" fill="#f2e5ca"/>
<rect x="6" y="6" width="68" height="140" rx="34" fill="#29495b"/>
<path d="M12 42Q13 8 47 7Q6 0 6 43V114L12 121Z" fill="#203a4a"/>
<rect x="38" y="5" width="4" height="142" rx="0" fill="#f2e5ca"/>
<rect x="5" y="60" width="70" height="4" rx="0" fill="#f2e5ca"/>
</g>
<g transform="translate(846 131)"><rect x="0" y="0" width="80" height="152" rx="40" fill="#f2e5ca"/>
<rect x="6" y="6" width="68" height="140" rx="34" fill="#29495b"/>
<path d="M12 42Q13 8 47 7Q6 0 6 43V114L12 121Z" fill="#203a4a"/>
<rect x="38" y="5" width="4" height="142" rx="0" fill="#f2e5ca"/>
<rect x="5" y="60" width="70" height="4" rx="0" fill="#f2e5ca"/>
</g>
<rect x="400" y="65" width="190" height="266" rx="0" fill="#b05849"/>
<path d="M390 66L495 5L600 66Z" fill="#d0c1a6"/>
<path d="M411 62L495 14L579 62Z" fill="#c16b5c"/>
<rect x="392" y="64" width="206" height="7" rx="0" fill="#f2e5ca"/>
<circle cx="495" cy="43" r="12" fill="#f9f0df"/>
<rect x="398" y="105" width="194" height="9" rx="0" fill="#f2e5ca"/>
<g transform="translate(493 166)"><circle cx="0" cy="0" r="40" fill="#e4b657"/>
<circle cx="0" cy="0" r="35" fill="#f9f0df"/>
<rect x="-2" y="-24" width="4" height="31" rx="0" fill="#805f40"/>
<path d="M-1 2L21 14L23 10L2 -2Z" fill="#805f40"/>
<circle cx="0" cy="0" r="4" fill="#805f40"/>
</g>
<rect x="408" y="114" width="7" height="217" rx="0" fill="#d0c1a6"/>
<rect x="575" y="114" width="7" height="217" rx="0" fill="#d0c1a6"/>
<path d="M16 329H988L1000 345H0Z" fill="#d0c1a6"/>
<path d="M401 328H590L605 345H386Z" fill="#f2e5ca"/>

</svg>`,
  "bs-interior.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 345">
<rect x="0" y="0" width="1024" height="345" rx="0" fill="#e6d3b5"/>
<rect x="0" y="0" width="1024" height="26" rx="0" fill="#c16b5c"/>
<rect x="0" y="26" width="1024" height="4" rx="0" fill="#b05849"/>
<g transform="translate(10 35)"><rect x="0" y="0" width="114" height="244" rx="57" fill="#cbb79a"/>
<rect x="3" y="3" width="107" height="238" rx="53" fill="#f9f0df"/>
<rect x="10" y="10" width="94" height="223" rx="47" fill="#9fbac2"/>
<path d="M10 148L65 100L104 145V182H10Z" fill="#8ca296"/>
<path d="M10 178L40 145L59 161L104 119V189H10Z" fill="#73896e"/>
<path d="M10 182L42 156L82 192L104 176V188Q103 233 57 233T10 188Z" fill="#527065"/>
<rect x="10" y="71" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="10" y="150" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="54" y="9" width="6" height="225" rx="0" fill="#f2e5ca"/>
<path d="M10 91L54 43V62L10 110ZM60 37L73 21Q78 23 83 29L60 53Z" fill="#c2d3d0"/>
</g>
<g transform="translate(158 35)"><rect x="0" y="0" width="114" height="244" rx="57" fill="#cbb79a"/>
<rect x="3" y="3" width="107" height="238" rx="53" fill="#f9f0df"/>
<rect x="10" y="10" width="94" height="223" rx="47" fill="#9fbac2"/>
<path d="M10 148L65 100L104 145V182H10Z" fill="#8ca296"/>
<path d="M10 178L40 145L59 161L104 119V189H10Z" fill="#73896e"/>
<path d="M10 182L42 156L82 192L104 176V188Q103 233 57 233T10 188Z" fill="#527065"/>
<rect x="10" y="71" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="10" y="150" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="54" y="9" width="6" height="225" rx="0" fill="#f2e5ca"/>
<path d="M10 91L54 43V62L10 110ZM60 37L73 21Q78 23 83 29L60 53Z" fill="#c2d3d0"/>
</g>
<g transform="translate(306 35)"><rect x="0" y="0" width="114" height="244" rx="57" fill="#cbb79a"/>
<rect x="3" y="3" width="107" height="238" rx="53" fill="#f9f0df"/>
<rect x="10" y="10" width="94" height="223" rx="47" fill="#9fbac2"/>
<path d="M10 148L65 100L104 145V182H10Z" fill="#8ca296"/>
<path d="M10 178L40 145L59 161L104 119V189H10Z" fill="#73896e"/>
<path d="M10 182L42 156L82 192L104 176V188Q103 233 57 233T10 188Z" fill="#527065"/>
<rect x="10" y="71" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="10" y="150" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="54" y="9" width="6" height="225" rx="0" fill="#f2e5ca"/>
<path d="M10 91L54 43V62L10 110ZM60 37L73 21Q78 23 83 29L60 53Z" fill="#c2d3d0"/>
</g>
<g transform="translate(454 35)"><rect x="0" y="0" width="114" height="244" rx="57" fill="#cbb79a"/>
<rect x="3" y="3" width="107" height="238" rx="53" fill="#f9f0df"/>
<rect x="10" y="10" width="94" height="223" rx="47" fill="#9fbac2"/>
<path d="M10 148L65 100L104 145V182H10Z" fill="#8ca296"/>
<path d="M10 178L40 145L59 161L104 119V189H10Z" fill="#73896e"/>
<path d="M10 182L42 156L82 192L104 176V188Q103 233 57 233T10 188Z" fill="#527065"/>
<rect x="10" y="71" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="10" y="150" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="54" y="9" width="6" height="225" rx="0" fill="#f2e5ca"/>
<path d="M10 91L54 43V62L10 110ZM60 37L73 21Q78 23 83 29L60 53Z" fill="#c2d3d0"/>
</g>
<g transform="translate(602 35)"><rect x="0" y="0" width="114" height="244" rx="57" fill="#cbb79a"/>
<rect x="3" y="3" width="107" height="238" rx="53" fill="#f9f0df"/>
<rect x="10" y="10" width="94" height="223" rx="47" fill="#9fbac2"/>
<path d="M10 148L65 100L104 145V182H10Z" fill="#8ca296"/>
<path d="M10 178L40 145L59 161L104 119V189H10Z" fill="#73896e"/>
<path d="M10 182L42 156L82 192L104 176V188Q103 233 57 233T10 188Z" fill="#527065"/>
<rect x="10" y="71" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="10" y="150" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="54" y="9" width="6" height="225" rx="0" fill="#f2e5ca"/>
<path d="M10 91L54 43V62L10 110ZM60 37L73 21Q78 23 83 29L60 53Z" fill="#c2d3d0"/>
</g>
<g transform="translate(750 35)"><rect x="0" y="0" width="114" height="244" rx="57" fill="#cbb79a"/>
<rect x="3" y="3" width="107" height="238" rx="53" fill="#f9f0df"/>
<rect x="10" y="10" width="94" height="223" rx="47" fill="#9fbac2"/>
<path d="M10 148L65 100L104 145V182H10Z" fill="#8ca296"/>
<path d="M10 178L40 145L59 161L104 119V189H10Z" fill="#73896e"/>
<path d="M10 182L42 156L82 192L104 176V188Q103 233 57 233T10 188Z" fill="#527065"/>
<rect x="10" y="71" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="10" y="150" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="54" y="9" width="6" height="225" rx="0" fill="#f2e5ca"/>
<path d="M10 91L54 43V62L10 110ZM60 37L73 21Q78 23 83 29L60 53Z" fill="#c2d3d0"/>
</g>
<g transform="translate(898 35)"><rect x="0" y="0" width="114" height="244" rx="57" fill="#cbb79a"/>
<rect x="3" y="3" width="107" height="238" rx="53" fill="#f9f0df"/>
<rect x="10" y="10" width="94" height="223" rx="47" fill="#9fbac2"/>
<path d="M10 148L65 100L104 145V182H10Z" fill="#8ca296"/>
<path d="M10 178L40 145L59 161L104 119V189H10Z" fill="#73896e"/>
<path d="M10 182L42 156L82 192L104 176V188Q103 233 57 233T10 188Z" fill="#527065"/>
<rect x="10" y="71" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="10" y="150" width="94" height="6" rx="0" fill="#f2e5ca"/>
<rect x="54" y="9" width="6" height="225" rx="0" fill="#f2e5ca"/>
<path d="M10 91L54 43V62L10 110ZM60 37L73 21Q78 23 83 29L60 53Z" fill="#c2d3d0"/>
</g>
<rect x="0" y="269" width="1024" height="76" rx="0" fill="#b05849"/>
<rect x="0" y="260" width="1024" height="10" rx="0" fill="#d0c1a6"/>
<rect x="0" y="260" width="1024" height="4" rx="0" fill="#f9f0df"/>
<rect x="0" y="270" width="1024" height="6" rx="0" fill="#904333"/>
<rect x="8" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="84" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="160" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="236" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="312" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="388" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="464" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="540" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="616" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="692" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="768" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="844" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="920" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>
<rect x="996" y="276" width="9" height="69" rx="0" fill="#c16b5c"/>

</svg>`,
  "bs-lectern.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 164">
<path d="M20 150H191L206 164H5Z" fill="#d0c1a6"/>
<rect x="26" y="22" width="156" height="129" rx="0" fill="#bd9e7c"/>
<path d="M182 28L197 14V140L182 151Z" fill="#805f40"/>
<rect x="26" y="27" width="156" height="9" rx="0" fill="#9d7959"/>
<rect x="41" y="36" width="126" height="102" rx="0" fill="#ac8966"/>
<rect x="46" y="38" width="116" height="95" rx="0" fill="#bd9e7c"/>
<path d="M20 0H209L190 19H0Z" fill="#d0c1a6"/>
<rect x="0" y="19" width="190" height="11" rx="0" fill="#805f40"/>
<path d="M190 19L209 0V11L190 30Z" fill="#684d36"/>
<path d="M68 36H140V110L104 98L68 110Z" fill="#29495b"/>
<rect x="68" y="36" width="72" height="4" rx="0" fill="#203a4a"/>
<path d="M82 57L103 63V86L82 80Z" fill="#f2e5ca"/>
<path d="M106 63L126 57V80L106 86Z" fill="#e4b657"/>
<rect x="20" y="141" width="167" height="11" rx="0" fill="#805f40"/>

</svg>`,
  "bs-screen.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 210">
<rect x="24" y="163" width="8" height="44" rx="0" fill="#805f40"/>
<rect x="268" y="163" width="8" height="44" rx="0" fill="#805f40"/>
<path d="M24 200H279L292 210H12Z" fill="#d0c1a6"/>
<rect x="6" y="4" width="288" height="171" rx="0" fill="#d0c1a6"/>
<rect x="6" y="4" width="283" height="164" rx="0" fill="#f9f0df"/>
<rect x="0" y="0" width="300" height="10" rx="2" fill="#29495b"/>
<rect x="0" y="162" width="300" height="10" rx="2" fill="#29495b"/>
<rect x="0" y="9" width="300" height="4" rx="0" fill="#203a4a"/>
<rect x="70" y="118" width="22" height="22" rx="0" fill="#839679"/>
<rect x="105" y="102" width="22" height="38" rx="0" fill="#456b80"/>
<rect x="140" y="108" width="22" height="32" rx="0" fill="#e4b657"/>
<rect x="175" y="90" width="22" height="50" rx="0" fill="#c16b5c"/>
<rect x="210" y="76" width="22" height="64" rx="0" fill="#29495b"/>
<path d="M57 141H244M76 103L115 85L151 92L201 66" stroke="#a4513e" stroke-width="3.4" fill="none"/><path d="M192 63L211 60L202 78Z" fill="#b05849"/>

</svg>`,
  "bs-sun.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 300">
<rect x="73" y="60" width="4" height="236" rx="0" fill="#bd9e7c"/>
<circle cx="75" cy="76" r="45" fill="#e4b657"/>
<g transform="rotate(0 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(30 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(60 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(90 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(120 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(150 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(180 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(210 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(240 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(270 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(300 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g><g transform="rotate(330 75 76)"><rect x="73" y="5" width="4" height="16" rx="2" fill="#e4b657"/>
</g>
</svg>`,
  "cap.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 166"><g stroke="#f7e7c4" stroke-width="9" stroke-linejoin="round"><path fill="#172e40" d="M57 58H199V132Q128 170 57 132Z"/><path fill="#304f65" d="M9 55L130 8 251 55 130 104Z"/></g><path stroke="#deb458" stroke-width="7" fill="none" d="M130 55L220 72V127"/><path fill="#e1ad42" d="M220 111L207 151H233Z"/><circle cx="130" cy="55" r="9" fill="#f5c966"/></svg>
`,
  "dais.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 170">
<path fill="#f7e4b2" d="M45 4H455L496 88V164H4V88Z"/><path fill="#ba956b" d="M4 88H496V164H4Z"/><path fill="#233c4c" d="M9 95H491V149H9Z"/>
<path fill="#a34334" d="M180 4H320L365 165H135Z"/><path fill="none" stroke="#e1bb71" stroke-width="5" d="M13 105H487M13 143H487M190 4L146 163M310 4L354 163"/>
<path fill="#f0dfbd" d="M118 112H382L414 169H86Z"/><path fill="#993d31" d="M166 112H334L354 169H146Z"/><path stroke="#663926" opacity=".55" stroke-width="8" d="M110 126H390M99 146H401M86 165H414"/></svg>
`,
  "scroll.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 170"><g transform="rotate(-20 120 85)" stroke-width="6" stroke-linejoin="round"><path fill="#fdf0cf" stroke="#bc955f" d="M23 44H212Q233 83 212 112H23Z"/><ellipse cx="24" cy="78" rx="15" ry="34" fill="#b7976b" stroke="#fff1cf"/><path fill="#92392c" d="M96 42H132V95L162 152 124 135 93 158 103 114Z"/><circle cx="117" cy="83" r="26" stroke="#e6bc65" fill="#a74330"/><path fill="#f6d389" d="M117 64L122 78 137 83 122 89 117 103 112 89 97 83 112 78Z"/></g></svg>
`
});
