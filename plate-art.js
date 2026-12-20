'use strict';

// Each specimen uses its own aspect ratio. Serial text is fitted to the available
// space so local writing systems can use a font installed on the reader's device.
const plateArt = (() => {
  const backgrounds = {W:'#fbfbf7', Y:'#ffcd21', K:'#191e24', R:'#bb192c', B:'#135599', A:'#88ceeb', S:'#c0c4c3'};
  const names = {W:'white', Y:'yellow', K:'black', R:'red', B:'blue', A:'sky blue', S:'gray', '-':'none'};
  const eu = {AT:'A',BE:'B',BG:'BG',HR:'HR',CY:'CY',CZ:'CZ',DK:'DK',EE:'EST',FI:'FIN',FR:'F',DE:'D',GR:'GR',HU:'H',IE:'IRL',IT:'I',LV:'LV',LT:'LT',LU:'L',MT:'M',NL:'NL',PL:'PL',PT:'P',RO:'RO',SK:'SK',SI:'SLO',ES:'E',SE:'S'};
  const side = {AL:'AL',BA:'BIH',FO:'FO',GI:'GBZ',GE:'GE',IL:'IL',IM:'GBM',XK:'RKS',ME:'MNE',MK:'NMK',NO:'N',RS:'SRB',TR:'TR',UA:'UA',LB:'لبنان',KR:'KOR',SN:'SN'};
  const wide = new Set(['long','eu','band','double','man','flag','date','swiss','lie','ghana','gp','india','russia','kazakh','kyrgyz','senegal','jordan','mongol','sri','oman','dubai','korea']);
  const medium = new Set(['mid','merc','nsw','sa','victoria','queensland','wa','nz','hills','lesotho','greenland','malay','macau','qatar','monaco']);
  const blue='#163d82', red='#ad1734', black='#161a1d', white='#fff';
  function draw(c,p,rear) {
    const base=p.pair[rear?1:0],s=p.style;
    if(base==='-')return '<span class="absentPlate">No front plate</span>';
    let w=wide.has(s)?520:medium.has(s)?380:310,h=wide.has(s)?110:medium.has(s)?132:154;
    if(s==='merc')w=400;
    if(s==='japan'){w=330;h=165}
    if(s==='viet'){w=rear?330:520;h=rear?165:110}
    if(c==='IT'&&!rear){w=360;h=110}
    if((s==='swiss'||s==='lie')&&!rear){w=300;h=80}
    if(s==='monaco'){w=rear?340:260;h=rear?110:90}
    if(s==='nz'){w=360;h=125}
    if(s==='macau'&&rear){w=290;h=160}
    let ink='KRB'.includes(base)?white:black;
    if(['IS','FO','LS','SZ','BO','KH','SM','MC','NG','MP'].includes(c)||['gp','ontario','quebec','bc','california','newyork','gold','penn','washington','wa','victoria','virgin'].includes(s))ink=blue;
    if(c==='BE'||s==='alberta'||s==='queensland')ink=c==='BE'?'#8c1733':red;
    if(s==='florida'||(s==='japan'&&base==='W'))ink='#145334';
    let bg=backgrounds[base],border=ink;
    if(['DK','GL'].includes(c))border='#c42738';
    if(c==='SI')border='#168146';
    if(c==='UA'||c==='DE'||c==='GB'||c==='IL')border='#333a3b';
    let a='',left=15,right=w-15,top=9,bottom=h-9;
    const rect=(x,y,width,height,fill,r=0)=>a+='<rect x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" rx="'+r+'" fill="'+fill+'"/>';
    const dot=(x,y,r,f)=>a+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
    const path=(d,f)=>a+='<path d="'+d+'" fill="'+f+'"/>';
    function label(t,x,y,size,color=ink,width=0,more=''){
      const fit=width?' textLength="'+width+'" lengthAdjust="spacingAndGlyphs"':'';
      a+='<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'"'+fit+' '+more+'>'+t+'</text>';
    }
    function shield(x,y,r,f){
      a+='<g transform="translate('+x+' '+y+') scale('+r/20+')">';
      path('M-18 -20H18V2Q18 15 0 22Q-18 15-18 2Z',f);
      if(c==='HR'){
        for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)rect(-16+i*8,-19+j*8,8,8,white);
      }else if(c==='CH'||c==='SK'){rect(-12,-6,24,7,white);rect(-3,-15,7,24,white)}
      else{path('M-14 1L-4 -11L2 -2L9 -8L15 1L0 16Z','#ffdc6e');dot(0,3,6,blue)}
      a+='</g>';
    }
    function flag(x,y,cc,sz=1){
      a+='<g transform="translate('+x+' '+y+') scale('+sz+')">';
      const rgb=({UA:['#1c77bf','#ffe12a'],RU:[white,'#1851b2',red],GH:['#ce182b','#f7d534','#138047'],LU:['#df202d',white,'#5cbde8'],AR:['#78c8ea',white,'#78c8ea'],PY:[red,white,blue],UY:[white,blue,white,blue,white],PE:[red,white,red],SN:['#199b49','#f4c725',red]})[cc];
      if(rgb)rgb.forEach((col,i)=>['PE','SN'].includes(cc)?rect(i*32/rgb.length,0,32/rgb.length+.2,20,col):rect(0,i*20/rgb.length,32,20/rgb.length+.2,col));
      else if(cc==='BR'){rect(0,0,32,20,'#149251');path('M2 10L16 2L30 10L16 18Z','#ffda36');dot(16,10,5,blue)}
      else if(['FO','IS','NO','GE'].includes(cc)){
        rect(0,0,32,20,cc==='IS'?blue:cc==='NO'?red:white);
        let outer=cc==='FO'?blue:white,inner=cc==='NO'?blue:red;
        rect(0,6,32,8,outer);rect(7,0,8,20,outer);rect(0,8,32,4,inner);rect(9,0,4,20,inner);
        if(cc==='GE')for(const x of [4,24])for(const y of [4,16]){rect(x-2,y-1,4,2,red);rect(x-1,y-2,2,4,red)}
      }else if(cc==='IL'){rect(0,0,32,20,white);rect(0,2,32,2,blue);rect(0,16,32,2,blue);label('✡',16,15,13,blue)}
      else if(cc==='KZ'||cc==='KG'){rect(0,0,32,20,cc==='KZ'?'#1baed0':red);dot(16,10,6,'#ffe04f')}
      a+='</g>';
    }
    rect(1,1,w-2,h-2,bg,9);
    if(s==='gold')rect(4,4,w-8,h-8,'#ffb632',7);
    if(s==='hills'||s==='washington'||s==='virgin'||s==='island'||s==='samoa'){
      const green=s==='hills';
      path('M5 '+(h-23)+'L45 68L90 81L152 35L188 69L212 60L'+(w-5)+' '+(h-50)+'V'+(h-5)+'H5Z',green?'#b1cba9':'#b9d7e9');
      if(s==='samoa'){rect(4,87,w-8,61,'#45a7ce');path('M140 110L155 61L171 49L191 58L208 111Z','#526f72')}
    }
    if(s==='nigeria')path('M62 52L103 35L171 45L236 35L254 71L205 78L183 119L126 108L95 90L60 84Z','#cae7be');
    if(s==='penn'){rect(4,4,w-8,32,'#1f4a93');rect(4,h-30,w-8,26,'#fbc42a')}
    if(s==='newyork'||s==='wa'){
      const y=s==='wa'?29:h-16;
      for(let i=0;i<42;i++)rect(5+i*(w-10)/42,y-((i*7)%14+5),(w-10)/42+1,(i*7)%14+5,s==='wa'?blue:'#a2bad0');
      if(s==='newyork')rect(5,32,w-10,4,'#ffb92f');
    }
    if(s==='wa'){rect(5,4,w-10,23,blue);top=33}
    if(s==='florida'){dot(w/2,82,26,'#ff9f28');dot(w/2+11,57,10,'#55a05b')}
    if(s==='guam'){rect(143,45,19,65,'#bcb9ac',4);rect(134,40,37,16,'#bcb9ac',8);for(let i=0;i<3;i++)dot(150+10*Math.cos(i*2),71+10*Math.sin(i*2),7,'#d24a61')}
    if(s==='marianas'||s==='bc'||s==='puerto'){dot(w/2,77,19,s==='bc'?'#ffb52c':'#92bbca');dot(w/2,77,12,'#f7e7ba')}
    if(s==='texas')label('★',90,30,22);
    if(s==='ontario')label('♛',155,86,23,blue);
    if(s==='quebec')label('⚜',93,30,23,blue);
    if(s==='mexico'||s==='cdmx')rect(6,6,w-12,7,s==='cdmx'?'#9d254f':'#248778');
    if(c==='PE'){flag(23,12,'PE');rect(7,5,w-14,4,'#efbc36')}
    if(['eu','band','date','double','man','korea','senegal'].includes(s)){
      const d=s==='man'?'#bf2035':'#13479a';
      rect(4,4,46,h-8,d,3);left=61;
      if(eu[c])for(let i=0;i<12;i++){const t=i*Math.PI/6;dot(27+14*Math.cos(t),32+14*Math.sin(t),2.1,'#ffda39')}
      else if(['UA','NO','FO','GE','IL','SN'].includes(c))flag(11,20,c);
      else if(c==='LB')path('M27 12L11 36H19L9 46H45L35 36H43Z',white);
      else if(c==='AL')path('M27 21L19 16L15 19L22 23L12 21L16 34L22 31L18 42L27 38L36 42L32 31L38 34L42 21L32 23L39 19L35 16Z',black);
      else if(c==='IM')label('✣',27,41,32,white);
      else if(c==='KR'){dot(26,31,13,'#d8424b');path('M13 31Q22 20 28 31T39 31A13 13 0 0 1 13 31','#5296db')}
      label(eu[c]||side[c],27,83,23,white,Math.min(38,(eu[c]||side[c]).length*16));
      if(s==='double'||s==='date'||s==='senegal'){
        rect(w-49,4,45,h-8,s==='date'?'#ffc526':d,3);right=w-59;
        if(s==='date'){label('10',w-27,42,27,black);label('04',w-27,85,27,black)}
        else if(c==='FR'){shield(w-27,31,13,'#ec4144');label('75',w-27,87,29,white)}
        else if(c==='SN')label('DK',w-27,48,24,white);
        else{dot(w-27,29,13,c==='IT'?'#ffcc20':'#ef5259');dot(w-27,29,9,d);if(c==='IT')label('MI',w-27,86,21,white)}
      }
    }
    if(c==='AT'){rect(51,4,w-56,4,red);rect(51,h-8,w-56,4,red)}
    if(s==='flag'){flag(13,19,'IS',1.25);label('IS',33,89,23);left=67}
    if(s==='merc'){
      rect(3,3,w-6,28,'#174dab',5);flag(w-47,7,c);label('✦ ✦',30,22,14,white);
      label(p.top,w/2,24,21,white);top=36;left=32;label(c,18,114,12);rect(11,47,13,13,'#43484b');
    }
    if(s==='swiss'&&rear){shield(37,55,25,'#df162f');path('M456 30H504V58Q504 72 480 82Q456 72 456 58Z',white);path('M456 30H504L459 66Z','#258bd2');left=78;right=w-78}
    if(s==='lie'){left=10;right=w-10}
    if(['AD','SM','MC'].includes(c)){left=68;shield(36,h*.45,23,c==='MC'?red:blue)}
    if(s==='russia'||s==='kazakh'){
      right=w-122;rect(w-107,4,3,h-8,ink);label(s==='kazakh'?'02':'77',w-54,s==='kazakh'?80:65,59,black,77);
      if(s==='russia'){label('RUS',w-78,92,18);flag(w-53,74,'RU')}
      else{flag(13,16,'KZ',1.5);label('KZ',36,90,27);left=72}
    }
    if(s==='kyrgyz'){left=121;rect(106,4,3,h-8,ink);flag(16,13,'KG');label('KG',74,32,22);label('01',54,89,52)}
    if(s==='india'){left=62;label('IND',32,85,21,blue);dot(32,27,12,'#91bbc9')}
    if(s==='mongol'){left=58;label('♜',29,52,33,red);label('MNG',30,84,14)}
    if(s==='ghana'){right=w-56;flag(w-49,22,'GH');label('GH',w-33,81,23)}
    if(s==='lesotho'){left=69;dot(36,66,26,blue);dot(36,66,19,white);path('M20 74L36 50L52 74Z',blue)}
    if(s==='sri'){left=68;rect(12,15,43,27,'#edac26');rect(15,18,5,21,'#0c784d');rect(20,18,5,21,'#eb7223');rect(26,18,26,21,'#842645');label('WP',34,87,24)}
    if(s==='qatar'){rect(4,4,63,h-8,'#882046',4);for(let i=0;i<9;i++)path('M66 '+(4+i*13.6)+'l12 6.8l-12 6.8Z','#882046');label('قطر',35,52,24,white);label('QATAR',35,93,16,white);left=88}
    if(s==='jordan'){rect(98,4,3,h-8,black);label('الأردن',50,42,24);label('JORDAN',50,78,19);left=115}
    if(s==='oman'){right=w-118;rect(w-104,4,3,h-8,black);label('عمان',w-54,69,34)}
    if(s==='dubai'){left=142;label('دبي',69,49,40);label('DUBAI',69,85,27)}
    if(s==='nsw'){left=53;for(let j=0;j<3;j++)label('NSW'[j],26,43+31*j,28)}
    if(p.top&&s!=='merc'){
      const script=['california','alberta'].includes(s);
      const color=script&&s==='california'||s==='washington'?red:['penn','wa'].includes(s)?white:['CR','PE'].includes(c)||s==='alberta'?blue:ink;
      const y=s==='japan'?45:s==='wa'?23:c==='IE'?20:32;
      label(p.top,w/2,y,s==='japan'?36:c==='IE'?17:script?29:s==='wa'?17:21,color,Math.min(w*.78,p.top.length*(s==='japan'?24:script?14:13)),script?'font-family="Brush Script MT, cursive" font-style="italic"':'');
      top=y+6;
    }
    if(p.bottom&&!(s==='monaco'&&!rear)&&s!=='nsw'){
      label(p.bottom,w/2,h-12,c==='TH'?23:16,c==='KH'?red:ink,Math.min(w*.84,p.bottom.length*(c==='TH'?16:10)));bottom=h-32;
    }
    if(s==='japan'){dot(49,22,5,'#50575b');dot(w-49,22,5,'#50575b');if(rear&&base==='W'){dot(49,22,13,'#858e92');dot(49,22,9,'#cbd2d1')}}
    const size=(bottom-top)*.91,mid=(top+bottom)/2,baseline=mid+size*.35;
    if(p.number.includes('@')){
      const [pre,post]=p.number.split('@'),gap=Math.min(56,h*.42),space=right-left-gap;
      const before=space*pre.length/(pre.length+post.length),cx=left+before+gap/2;
      label(pre,left+before/2,baseline,size,ink,before-4);label(post,cx+gap/2+(space-before)/2,baseline,size,ink,space-before-4);
      if(c==='DE'||c==='IS'){
        if(rear&&c==='DE'){dot(cx,32,18,'#6ea952');dot(cx,32,11,'#a5cf8b')}
        dot(cx,c==='DE'&&rear?75:mid,19,'#687781');dot(cx,c==='DE'&&rear?75:mid,16,'#e5e2d8');dot(cx,c==='DE'&&rear?75:mid,8,red);
      }else if(c==='MK')rect(cx-16,mid-20,32,40,red);
      else if(c==='CO'){dot(cx,mid,6,black)}
      else if(c==='CL')label('★',cx,mid+12,33);
      else shield(cx,mid,gap*.43,['SI','XK','LI'].includes(c)?blue:'#bd2334');
    }else if(s==='japan'){
      label(p.number[0],39,115,47,ink,40);label(p.number.slice(2),192,141,93,ink,237);
    }else if(rear&&(s==='viet'||s==='macau')){
      const [one,...rest]=p.number.split('-');label(one,w/2,70,67);label(rest.join('-'),w/2,141,69,ink,w-39);
    }else{
      const value=s==='sri'?p.number.slice(3):p.number;
      label(value,(left+right)/2,baseline,size,ink,right-left);
    }
    if(c==='CY'&&base==='W'){label('08',w*.54,42,13);label('19',w*.54,78,13)}
    a+='<rect x="3" y="3" width="'+(w-6)+'" height="'+(h-6)+'" rx="8" fill="none" stroke="'+border+'" stroke-width="4"/>';
    return '<svg class="plateIllustration" aria-hidden="true" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" font-family="Arial Narrow,Arial,sans-serif" font-weight="700">'+a+'</svg>';
  }
  return {draw,names};
})();
