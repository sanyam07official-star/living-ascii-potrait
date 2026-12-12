(() => {
  const canvas = document.getElementById('portrait');
  const ctx = canvas.getContext('2d');
  const input = document.getElementById('imageInput');
  const choose = document.getElementById('chooseBtn');
  const empty = document.getElementById('emptyState');
  const density = document.getElementById('density');
  const densityValue = document.getElementById('densityValue');
  const status = document.getElementById('status');
  const wrap = document.getElementById('canvasWrap');
  const reset = document.getElementById('resetBtn');
  const download = document.getElementById('downloadBtn');
  const sample = document.createElement('canvas');
  const sampleCtx = sample.getContext('2d', { willReadFrequently: true });
  const chars = ' .:-=+*#%@';
  let image = null, particles = [], width = 0, height = 0, pointer = {x:-1000,y:-1000}, raf = 0;
  const cell = () => Number(density.value);
  function resize() {
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, Math.floor(rect.width)); height = Math.max(1, Math.floor(rect.height));
    canvas.width = Math.floor(width*dpr); canvas.height = Math.floor(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    if (image) build();
  }
  function build() {
    if (!image) return;
    const step = cell();
    const scale = Math.min(width/image.width, height/image.height);
    const iw = Math.max(1,Math.floor(image.width*scale)), ih = Math.max(1,Math.floor(image.height*scale));
    const ox = (width-iw)/2, oy = (height-ih)/2;
    sample.width = iw; sample.height = ih;
    sampleCtx.clearRect(0,0,iw,ih); sampleCtx.drawImage(image,0,0,iw,ih);
    const pixels = sampleCtx.getImageData(0,0,iw,ih).data;
    particles = [];
    ctx.font = step+'px "DM Mono", monospace'; ctx.textBaseline = 'top';
    for(let y=0;y<ih;y+=step) for(let x=0;x<iw;x+=step) {
      const i=(y*iw+x)*4, a=pixels[i+3]/255;
      if(a<.12) continue;
      const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
      const lum=(.2126*r+.7152*g+.0722*b)/255;
      const char=chars[Math.min(chars.length-1,Math.floor(lum*(chars.length-1)))];
      particles.push({x:ox+x,y:oy+y,ox:ox+x,oy:oy+y,vx:0,vy:0,char,color:`rgba(${r},${g},${b},${a})`});
    }
    empty.hidden = true; status.textContent = particles.length.toLocaleString()+' CHARACTERS · INTERACTIVE';
    if(!raf) animate();
  }
  function animate() {
    raf = requestAnimationFrame(animate);
    ctx.fillStyle='#080a10';ctx.fillRect(0,0,width,height);
    const radius=95;
    ctx.font=cell()+'px "DM Mono", monospace';ctx.textBaseline='top';
    for(const p of particles) {
      const dx=p.x-pointer.x,dy=p.y-pointer.y,dist=Math.hypot(dx,dy);
      if(dist<radius && dist>0) {const force=(1-dist/radius)*1.9;p.vx+=(dx/dist)*force;p.vy+=(dy/dist)*force;}
      p.vx+=(p.ox-p.x)*.055;p.vy+=(p.oy-p.y)*.055;
      p.vx*=.82;p.vy*=.82;p.x+=p.vx;p.y+=p.vy;
      ctx.fillStyle=p.color;ctx.fillText(p.char,p.x,p.y);
    }
  }
  function loadFile(file) {
    if(!file || !file.type.startsWith('image/')) return;
    const url=URL.createObjectURL(file), img=new Image();
    img.onload=()=>{image=img;resize();URL.revokeObjectURL(url);};
    img.onerror=()=>{status.textContent='COULD NOT LOAD IMAGE';URL.revokeObjectURL(url);};
    img.src=url;
  }
  input.addEventListener('change',e=>loadFile(e.target.files[0]));
  choose.addEventListener('click',()=>input.click());
  density.addEventListener('input',()=>{densityValue.value=density.value;if(image)build();});
  wrap.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();pointer={x:e.clientX-r.left,y:e.clientY-r.top};});
  wrap.addEventListener('pointerleave',()=>{pointer={x:-1000,y:-1000};});
  reset.addEventListener('click',()=>{for(const p of particles){p.x=p.ox;p.y=p.oy;p.vx=p.vy=0;}});
  download.addEventListener('click',()=>{
    if(!image){status.textContent='UPLOAD AN IMAGE FIRST';return;}
    const out=document.createElement('canvas');out.width=canvas.width;out.height=canvas.height;
    out.getContext('2d').drawImage(canvas,0,0);
    const a=document.createElement('a');a.download='living-ascii-portrait.png';a.href=out.toDataURL('image/png');a.click();
  });
  if('ResizeObserver' in window) new ResizeObserver(resize).observe(wrap); else window.addEventListener('resize',resize);
  resize();
})();