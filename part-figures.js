/* Original functional schematics. No unverified PCB layout or robot mounting coordinates. */
const PartFigures = (() => {
  const lens='<circle cx="164" cy="83" r="25"/><circle cx="164" cy="83" r="13" fill="#236b70"/>';
  const chip='<rect x="133" y="52" width="70" height="60" rx="4"/>'+Array.from({length:7},(_,i)=>'<path d="M'+(138+i*10)+' 42v10m0 61v10"/>').join('')+'<path d="M121 63h12m-12 13h12m-12 13h12m-12 13h12m70-39h12m-12 13h12m-12 13h12m-12 13h12"/>';
  const bearing='<circle cx="165" cy="81" r="57"/><circle cx="165" cy="81" r="43"/><circle cx="165" cy="81" r="29"/>'+Array.from({length:16},(_,i)=>'<rect x="160" y="31" width="10" height="14" rx="2" transform="rotate('+i*22.5+' 165 81)" fill="#63999a"/>').join('');
  const paths={
    microphone:'<rect x="147" y="36" width="36" height="64" rx="18"/><path d="M134 78a31 31 0 0 0 62 0m-31 31v17m-20 0h40" fill="none"/>',
    speaker:'<path d="M116 71h23l30-25v78l-30-26h-23z"/><path d="M184 63q18 19 0 40m12-52q29 30 0 61" fill="none"/>',
    remote:'<rect x="127" y="44" width="75" height="78" rx="12"/><path d="M139 66h16m-8-8v16"/><circle cx="182" cy="72" r="5"/>',
    charger:'<rect x="120" y="61" width="72" height="46" rx="6"/><path d="M110 73h10m-10 21h10m72-11h35m-77-15-9 16h13l-6 13" fill="none"/>',
    lamp:'<path d="M120 64q-23 18 0 37h36V64z"/><path d="m166 66 42-12m-42 29h46m-46 15 42 12" fill="none"/>',
    emission:'<circle cx="115" cy="83" r="13"/><path d="M133 83h81m-13-9 13 9-13 9" fill="none"/>',

    lidar:'<ellipse cx="165" cy="113" rx="43" ry="10"/><path d="M122 112V78q43 16 86 0v34q-43 17-86 0z" fill="#73a3a0"/><path d="M122 78a43 43 0 0 1 86 0q-42 17-86 0z" fill="#274b50"/><path d="M215 64l37-18m-34 32h42m-52-28 23-23" fill="none" stroke="#ac632f"/>',
    mid:'<path d="m117 64 64-15 34 16-64 16z M117 64v53l34 16V81z M151 81l64-16v52l-64 16z"/><path d="m120 70 31 15 61-15v25l-61 16-31-14z" fill="#34565a"/><path d="m226 78 35-11m-34 20 42-2" fill="none" stroke="#ac632f"/>',
    l2:'<ellipse cx="165" cy="111" rx="55" ry="13"/><path d="M110 110v-30q55 15 110 0v30q-55 19-110 0z"/><path d="M124 82q8-49 43-52 26 5 38 50-41 20-81 2z" fill="#34575a"/><path d="m216 66 40-16m-34 27 41-4" stroke="#ac632f"/>',
    follow:'<circle cx="110" cy="85" r="12"/><circle cx="221" cy="85" r="12"/><path d="M136 66q19 19 0 38m20-48q30 29 0 58m21-70q41 41 0 82" fill="none" stroke="#ad6331"/>',
    hand:'<path d="M133 107l-15-28q-3-9 5-11l16 16-3-45q1-12 10-8l5 40 1-48q5-10 11-2l3 49 4-43q5-8 10-1l-1 49 9-32q7-9 11-1l-9 50q-4 24-24 30h-20z"/>',
    encoder:'<circle cx="166" cy="81" r="48"/><circle cx="166" cy="81" r="11"/><path d="M166 38v12m32 0-9 9m19 22h-12m-75 0h12m2-29 9 9" fill="none"/><rect x="204" y="73" width="19" height="16" fill="#a66639"/>',
    bearing,chip,camera:lens,stereo:'<rect x="85" y="54" width="165" height="58" rx="18"/><circle cx="110" cy="83" r="15"/><circle cx="226" cy="83" r="15"/><path d="M110 53l58-33 58 33" fill="none" stroke="#ac632f"/>',
    imu:'<rect x="135" y="60" width="52" height="42" rx="4"/><path d="M161 81V23m0 58 77 14m-77-14-37 40" fill="none" stroke="#ad6331"/><circle cx="161" cy="81" r="4"/>',
    cell:'<rect x="115" y="56" width="90" height="55" rx="6"/><path d="M206 70h8v22h-8M127 84h17m-8-8v16m39-8h17"/>',
    heatpipe:'<rect x="42" y="82" width="49" height="22" rx="4" fill="#c78350"/><path d="M62 80v-9q0-10 10-10h132q12 0 12-12V35" fill="none" stroke="#ab673a" stroke-width="12"/><path d="M219 33h45m-45 9h45m-45 9h45" stroke="#47837b"/><path d="M112 85h64m-9-7 9 7-9 7" fill="none"/><text x="62" y="130" text-anchor="middle" stroke="none" fill="#29494b" font-size="14">热端</text><text x="235" y="77" text-anchor="middle" stroke="none" fill="#29494b" font-size="14">散热端</text>',
    plate:'<path d="m87 96 95-48 55 24-94 49z"/><path d="m87 96 56 25 94-49v7l-94 49-56-25z" fill="#8db5aa"/>',
    fan:'<rect x="115" y="34" width="94" height="94" rx="10"/><circle cx="162" cy="81" r="34"/>'+Array.from({length:5},(_,i)=>'<path d="M162 79q-23-4-12-28 20 1 12 28z" transform="rotate('+i*72+' 162 81)" fill="#85a9a6"/>').join(''),
    board:'<rect x="111" y="46" width="108" height="72" rx="5"/><rect x="129" y="61" width="37" height="32" fill="#629494"/><path d="M170 67h34m-34 10h24m-24 10h30m-72 17h73"/>',
    cable:'<path d="M91 61h39v27H91z M199 91h39v25h-39z M130 69c54-40 15 46 69 31m-69-22c44-35 15 48 69 31" fill="none"/>',
    motor:'<path d="M110 63h39v43h-39z M148 55h51q18 25 0 56h-51z M202 74h32v15h-32z"/><path d="M157 62v40m12-40v40m12-40v40"/>',
    arm:'<path d="m99 115 36-58 48 18 26-34m-2 2-1-17m4 18 18-7" fill="none" stroke-width="9"/><circle cx="136" cy="56" r="11"/><circle cx="183" cy="75" r="9"/>',
    link:'<path d="M101 107q-14-15 2-28l86-40q18-6 24 9t-8 26l-82 39q-14 6-22-6z"/><circle cx="115" cy="95" r="8"/><circle cx="198" cy="57" r="8"/>',
    pad:'<path d="M108 92q37-36 83-33l22 46q-50 15-104 1z"/><path d="m119 108 8-9m13 11 9-12m16 12 10-12m14 9 10-10"/>',
    tactile:'<g fill="#74a5a0">'+Array.from({length:15},(_,i)=>'<circle cx="'+(125+(i%5)*18)+'" cy="'+(58+Math.floor(i/5)*18)+'" r="5"/>').join('')+'</g>'
  };
  function kind(n){
    const specific={'camera-audio':'microphone',speaker:'speaker',wireless:'follow',voice:'speaker',lamp:'lamp',charger:'charger',remote:'remote','mid-emitter':'emission','l2-scan':'l2','finger-drive':'motor','finger-link':'link','control-ic':'chip',gate:'chip',angle:'encoder',monitor:'chip','c19-1xxq076':'heatpipe','c05-1rcu4dt':'heatpipe',iss:'follow',dex3:'hand','c13-1y3x0nj':'hand','c02-heolb5':'stereo','c16-7gti77':'encoder','c16-zrvavb':'encoder','c03-1kfstux':'board','c03-vr5r4e':'board','cQ01-1m1f077':'pad','c18-w5gcma':'link','c01-dn2dro':'lidar',mid360:'mid','c01-1dsof9w':'mid',l2:'l2','c14-ak3klw':'bearing',d430:'stereo',rgb:'camera',imu:'imu','mid-imu':'imu','l2-imu':'imu',d4:'chip',rf:'chip',ram:'chip',baseband:'chip',ec20:'radio',wifi:'radio',tactile:'tactile',[PartLayout.d1]:'arm'};
    if(specific[n.id])return specific[n.id];
    if(/均热板|均热件/.test(n.title)&&!/风扇/.test(n.title))return 'plate';
    if(/芯片|RK35|RK806|内存|eMMC|FORESEE|闪存/.test(n.title))return 'chip';
    return {'01':'lidar','02':'camera','03':'board','04':'board','05':'fan','06':'chip','07':'board','08':'board','09':'imu','10':'cell','11':'cell','12':'board','13':'hand','14':'gear','15':'motor','16':'encoder','17':'board','18':'link','19':'fan','20':'cable','Q01':'pad','Q02':'tactile'}[n.p];
  }
  function render(n,oldDrawing,m){
    const k=kind(n), image=paths[k]?'<svg viewBox="0 0 330 156" role="img" aria-label="'+esc(n.title)+'"><g fill="#dae8e4" stroke="#315b60" stroke-width="2.6" stroke-linejoin="round">'+paths[k]+'</g></svg>':oldDrawing(k);
    const ref={lidar:'https://www.hesaitech.com/product/jt128/',mid:'https://www.livoxtech.com/mid-360',l2:'https://www.unitree.com/L2/'}[k];
    const url=ref&&['mid360','l2','c01-dn2dro','c01-1dsof9w'].includes(n.id)?ref:null;
    const researchLink=ComponentMedia.reference(m,n);
    return '<figure class="depth-figure part-figure" data-kind="'+k+'" data-object="'+esc(n.id)+'">'+image+'<figcaption><strong>'+esc(n.title)+'</strong> · '+(k==='heatpipe'?'热管传热示意':'部件功能示意')+(researchLink?' · '+researchLink:url?' · <a href="'+url+'" target="_blank" rel="noopener noreferrer">查看部件原图 ↗</a>':(n.display || ModelProfiles.has(m)) && n.refs?.length?' · '+sourceLinks(n.refs.slice(0,1)):'')+'</figcaption></figure>';
  }
  return {render};
})();
