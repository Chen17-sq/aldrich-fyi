// Two inks, paper, and the same grain as the paper crane. All paths are
// constructed here from fixed geometry. No company copy or URLs enter the SVG.
const postcardPrint = (() => {
  const blue = '#193da5', red = '#ef522d', paper = '#f8f2df', sky = '#c0d6ed';
  const repeat = (n, draw) => Array.from({length:n}, (_,i)=>draw(i)).join('');
  const path = (d, fill=blue, stroke='none', w=1) =>
    '<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
  const line = (d, c=blue, w=2) => path(d,'none',c,w);
  const oval = (x,y,rx,ry,c,stroke='none',w=1) =>
    '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+w+'"/>';
  const disc = (x,y,r,c) => oval(x,y,r,r,c);
  const box = (x,y,w,h,c) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
  const rotate = (deg, art, x=120, y=120) => '<g transform="rotate('+deg+' '+x+' '+y+')">'+art+'</g>';
  const layer = art => '<g class="moving-ink">'+art+'</g>';
  const field = color => box(-420,-250,1080,740,color);
  const sparkle = (x,y,r,c) => path('M'+x+' '+(y-r)+'q0 '+r+' '+r+' '+r+'q-'+r+' 0 -'+r+' '+r+'q0 -'+r+' -'+r+' -'+r+'q'+r+' 0 '+r+' -'+r, c);
  const globe = (x,y,r,c) => repeat(7, i=>oval(x,y,r*(i+1)/7,r,'none',c,1.6)) +
    repeat(5, i=>oval(x,y,r,r*(i+1)/6,'none',c,1.55));
  const waves = (n,y,c,w,step) => repeat(n, i=>line('M-110 '+(y+i*step)+'q31 -26 62 0t62 0t62 0t62 0t62 0t62 0t62 0t62 0',c,w));
  const cube = (x,y,s,solid) => '<g transform="translate('+x+' '+y+') scale('+s+')">'+
    path('M0 -48L42 -24V24L0 48L-42 24V-24Z',solid?blue:paper,blue,2) +
    path('M-42 -24L0 -48L42 -24L0 0Z',solid?red:paper,blue,2) +
    path('M-42 -24L0 0V48L-42 24Z',paper,blue,2) +
    (solid ? repeat(6,i=>line('M-42 '+(-18+i*7)+'l42 24',blue,2)) : '')+'</g>';
  const designs = {
    // Pikaia. Two voices, one conversation.
    mic: () => field(sky) +
      path('M22 43H167V143H67L31 174V143H22Z',blue) +
      repeat(15,i=>{const h=[6,11,21,31,17,8,14,28,36,25,13,6,14,11,5][i];return box(38+i*8,93-h,4,2*h,paper);}) +
      layer(path('M95 119H218V193H199V218L171 193H95Z',red)+repeat(3,i=>disc(126+30*i,156,7,paper))),
    // AxiLab. Sleep ripples.
    sleep: () => field(blue) +
      layer(disc(117,86,61,paper)+disc(143,62,52,blue)+sparkle(166,56,15,red)+sparkle(189,110,7,paper)+sparkle(40,45,6,paper))+
      waves(8,174,paper,2.2,7)+waves(2,237,red,3,7),
    // Ateve. Looking through a world of results.
    search: () => field(paper) + disc(76,88,53,red)+
      line('M146 150L224 228',blue,30) + disc(107,104,82,blue) +
      disc(107,104,73,paper) + rotate(-24,globe(107,104,67,blue),107,104)+layer(disc(133,82,14,red)),
    // Intent. Interleaved voices.
    dots: () => field(red)+
      repeat(8,i=>line('M-150 '+(36+i*8)+'H84a'+(84-i*8)+' '+(84-i*8)+' 0 0 1 '+(84-i*8)+' '+(84-i*8),paper,4))+
      rotate(180,repeat(8,i=>line('M-150 '+(36+i*8)+'H84a'+(84-i*8)+' '+(84-i*8)+' 0 0 1 '+(84-i*8)+' '+(84-i*8),blue,4)))+
      layer(disc(57,113,24,paper)+disc(183,127,24,blue)),
    // Million. A passage made of angle brackets.
    brackets: () => {
      const angle = repeat(8,i=>line('M'+(55+i*6)+' '+(-31+i*16)+'l'+(-119+i*10)+' '+(151-i*16)+'l'+(119-i*10)+' '+(151-i*16),paper,3.4));
      return field(blue)+angle+rotate(180,angle)+layer(disc(120,120,32,red)+line('M112 141l16 -42',paper,4));
    },
    // Paperboy. A folded page on its way.
    news: () => field(sky)+
      repeat(6,i=>line('M-110 '+(210+i*9)+'L65 '+(146+i*9),blue,2))+
      layer(path('M15 107L225 36L148 206L92 151L56 178L61 125Z',paper)+
        path('M61 125L225 36L80 140L56 178Z',red)+path('M80 140L225 36L148 206Z',blue)+
        path('M56 178L80 140L92 151Z',blue)+repeat(5,i=>line('M'+(112+i*12)+' '+(151+i*9)+'l'+(83-i*14)+' '+(-86+i*2),paper,1.5))),
    calendar: () => field(paper)+disc(182,48,43,red)+
      path('M19 109L120 22L221 109V211H19Z',blue)+
      repeat(16,i=>box(39+(i%4)*43,111+Math.floor(i/4)*24,32,13,paper))+
      layer(disc(141,143,18,red)+disc(120,74,19,paper)+line('M120 60V74L131 80',blue,3)),
    // YouWare. A landscape inside a stack of windows.
    cursor: () => field(blue)+
      repeat(4,i=>{
        const x=20+i*13, y=32+i*15;
        return path('M'+x+' '+y+'h160v118h-160Z',paper,blue,2.5)+line('M'+x+' '+(y+17)+'h160',blue,2)+
          repeat(3,j=>disc(x+9+j*8,y+8.5,2.1,j===0?red:blue));
      })+
      disc(165,131,26,red)+path('M60 179L106 126L144 169L163 151L218 186V194H60Z',sky)+
      path('M60 185L119 150L159 183L198 160L218 175V194H60Z',blue)+
      layer(path('M65 132L135 174L104 179L122 210L103 220L87 188L68 212Z',red,paper,3)),
    toy: () => field(red)+repeat(3,i=>rotate(-18+9*i,path('M42 26H198V213H42Z',paper,blue,2.5)))+
      box(52,36,136,139,sky)+path('M70 129V64L100 85Q119 76 140 85L170 64V129A50 36 0 0 1 70 129Z',blue)+
      disc(99,118,13,paper)+disc(141,118,13,paper)+disc(103,118,6,blue)+disc(145,118,6,blue)+
      layer(path('M110 133H130L120 143Z',red)+sparkle(166,45,29,red)+sparkle(52,173,24,blue)),
    stride: () => field(sky)+disc(160,67,46,red)+
      path('M-120 235L74 67L202 222L294 137V430H-120Z',paper)+
      path('M-140 286L74 67L56 129L86 113L39 206H-140Z',blue)+
      path('M-240 344L174 97L400 295V450H-240Z',blue)+
      layer(line('M-20 275L145 206L78 198L151 159L126 155L173 109',paper,5)+disc(173,109,6,red)),
    hub: () => field(paper)+
      repeat(10,i=>rotate(-37,oval(83,120,49+i*4,90,'none',blue,2.3))) +
      layer(repeat(9,i=>rotate(37,oval(157,120,44+i*4,90,'none',red,2.2)))+disc(120,137,18,blue)),
    speaker: () => field(blue)+
      repeat(15,i=>oval(120,120,46+i*8,46+i*8,'none',i%4===0?sky:paper,1.6))+
      layer(disc(120,120,62,red)+disc(120,120,32,blue)+disc(120,120,18,paper)+disc(120,120,5,blue)),
    nodes: () => field(sky)+
      repeat(5,i=>line('M-100 '+(40+i*10)+'H48Q'+(90+i*8)+' '+(40+i*10)+' '+(90+i*8)+' 120T175 '+(163+i*10)+'H400',blue,4))+
      layer(box(28,32,50,55,blue)+disc(120,120,32,red)+path('M156 202l29 -49 29 49Z',blue)),
    washer: () => field(blue) + path('M39 21H201V219H39Z',paper)+disc(58,41,6,red)+box(151,37,32,8,blue)+
      line('M39 57H201',blue,3)+disc(120,132,66,blue)+disc(120,132,57,sky)+
      path('M64 135Q95 104 120 132T176 132A56 56 0 0 1 64 135Z',blue)+
      layer(repeat(4,i=>line('M'+(76+i*4)+' '+(144+i*7)+'q21 -15 44 0t'+(44-i*4)+' 0',paper,1.8))+disc(142,105,17,red)+disc(112,91,7,paper)),
    star: () => field(red) + repeat(16,i=>rotate(i*22.5,path('M120 120L113 22L127 22Z',paper)))+
      layer(sparkle(120,120,93,blue)+disc(113,117,3.5,paper)+disc(127,117,3.5,paper)+
        line('M112 127Q120 136 128 127',paper,2)+sparkle(46,42,15,paper)+sparkle(202,179,12,paper)),
    waypoint: () => field(paper) + repeat(9,i=>line('M'+(30+10*i)+' 263V'+(21+i*10)+'H'+(210-10*i)+'V'+(213-i*10)+'H'+(155-4*i),blue,4))+
      layer(path('M120 175C103 151 79 125 79 100A41 41 0 1 1 161 100C161 125 137 151 120 175Z',red)+disc(120,100,16,paper)),
    coffee: () => field(paper)+
      layer(disc(149,64,42,red)+repeat(4,i=>line('M'+(66+i*13)+' 99q-18 -19 0 -37t0 -37',blue,4)))+
      oval(178,137,29,24,'none',blue,10)+path('M34 113H178V129A72 67 0 0 1 34 129Z',blue)+
      repeat(4,i=>line('M'+(53+i*7)+' 121q0 39 30 60',paper,1.5)) + box(20,198,192,7,red),
    fold: () => field(sky)+cube(120,161,1.24,false)+cube(69,131,1.24,false)+cube(171,131,1.24,true)+
      layer(cube(120,83,1.24,true)),
    match: () => field(blue)+rotate(-38,
      repeat(5,i=>line('M99 '+(76+i*9)+'H67a'+(44-i*9)+' '+(44-i*9)+' 0 1 0 0 '+(88-i*18)+'H99a'+(44-i*9)+' '+(44-i*9)+' 0 1 0 0 '+(-88+i*18),paper,4))+
      layer(line('M129 76H177a44 44 0 0 1 0 88H129a44 44 0 1 1 0 -88Z',red,21)+line('M96 146H62M96 155H62M96 164H62',paper,4))),
    ring: () => field(sky)+rotate(-38,
      repeat(16,i=>oval(120,105+2*i,100,54,'none',blue,2)) + oval(120,105,84,37,'none',paper,18)+
      oval(120,105,75,28,'none',blue,2)+oval(120,105,93,46,'none',blue,2))+
      layer(disc(162,60,17,red)+sparkle(163,60,8,paper)),
    chip: () => field(blue)+repeat(4,k=>rotate(k*90,
      repeat(7,i=>line('M'+(84+i*12)+' 120V62l'+((i-3)*14)+' -36V-120',paper,2.4)+disc(84+i*12,62,4,sky))))+
      box(70,70,100,100,blue)+repeat(4,i=>path('M'+(72+i*6)+' '+(72+i*6)+'h'+(96-i*12)+'v'+(96-i*12)+'h-'+(96-i*12)+'Z','none',paper,2))+
      layer(box(97,97,46,46,red)),
    atom: () => field(paper)+
      repeat(8,i=>rotate(-21+i*6,line('M120 120C-10 7 250 7 120 120S250 265 120 120Z',blue,2.2)))+
      layer(disc(120,120,18,red)+disc(152,55,8,red)+disc(94,181,7,blue)),
    robot: () => field(sky)+box(22,196,147,21,blue)+box(50,168,57,28,blue)+
      line('M78 172L61 88L143 52L182 116',blue,30)+line('M78 172L61 88L143 52L182 116',paper,3)+
      disc(61,88,24,blue)+disc(61,88,13,paper)+disc(143,52,22,blue)+disc(143,52,10,red)+
      line('M160 147V126L182 112L204 126V147',blue,9)+layer(disc(182,154,17,red)),
    audio: () => field(red)+
      repeat(2,k=>'<g transform="'+(k?'translate(240 0) scale(-1 1)':'')+'">'+
        path('M120 124Q79 99 21 105V186Q82 183 120 203Z',blue)+
        repeat(6,i=>line('M120 '+(135+i*11)+'Q87 '+(108+i*12)+' 32 '+(114+i*12),paper,2.1))+'</g>')+
      layer(repeat(13,i=>{const h=[6,13,18,10,26,41,23,12,31,19,23,15,7][i];return box(46+i*12,62-h,5,2*h,paper);})),
  };
  return key => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class','print-art');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('viewBox','0 0 240 240');
    svg.innerHTML = (designs[key] || designs.star)() +
      '<rect x="-420" y="-250" width="1080" height="740" fill="url(#print-grain)" class="grain"/>';
    return svg;
  };
})();
