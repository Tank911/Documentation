(function(){
  var drop=document.getElementById('drop'), input=document.getElementById('file'),
      list=document.getElementById('list'), msg=document.getElementById('msg'),
      clearBtn=document.getElementById('clear'), downloads=null;

  claude_init();
  function claude_init(){
    try{
      if(window.claude && window.claude.use){
        window.claude.use('downloads').then(function(d){downloads=d}).catch(function(){});
      }
    }catch(e){}
  }

  function fmt(n){return n>1048576?(n/1048576).toFixed(2)+' MB':Math.max(1,Math.round(n/1024))+' KB'}

  function convert(file){
    return new Promise(function(res,rej){
      var url=URL.createObjectURL(file), img=new Image();
      img.onload=function(){
        var c=document.createElement('canvas');
        c.width=img.naturalWidth;c.height=img.naturalHeight;
        c.getContext('2d').drawImage(img,0,0);
        URL.revokeObjectURL(url);
        c.toBlob(function(b){b?res({blob:b,w:c.width,h:c.height}):rej(new Error('Conversion failed'))},'image/png');
      };
      img.onerror=function(){URL.revokeObjectURL(url);rej(new Error('Could not read image'))};
      img.src=url;
    });
  }

  function addItem(file){
    var li=document.createElement('li'), th=document.createElement('img'),
        info=document.createElement('div'), nm=document.createElement('div'),
        mt=document.createElement('div'), act=document.createElement('div');
    info.className='info';nm.className='name';mt.className='meta';
    var base=file.name.replace(/\.[^.]+$/,'')||'image';
    nm.textContent=base+'.png';mt.textContent='Converting…';
    info.appendChild(nm);info.appendChild(mt);
    li.appendChild(th);li.appendChild(info);li.appendChild(act);
    list.appendChild(li);clearBtn.hidden=false;

    convert(file).then(function(r){
      th.src=URL.createObjectURL(r.blob);
      mt.textContent=r.w+'×'+r.h+' · '+fmt(file.size)+' → '+fmt(r.blob.size);
      var b=document.createElement('button');b.textContent='Download';
      b.onclick=function(){save(base+'.png',r.blob,b)};
      act.appendChild(b);
    }).catch(function(e){mt.textContent=e.message;mt.className='meta err'});
  }

  function save(name,blob,btn){
    if(downloads){
      downloads.save({filename:name,data:blob}).then(function(){
        msg.textContent='Saved '+name;
      }).catch(function(e){
        msg.textContent=(e&&e.code==='declined')?'Save cancelled.':'Could not save here. Open the page in a browser or on a computer to download.';
      });
    }else{
      msg.textContent='Downloads are not available in this view. Open the page in a browser to save the file.';
    }
  }

  function handle(files){
    var n=0;
    Array.prototype.forEach.call(files,function(f){
      if(/^image\/jpe?g$/i.test(f.type)||/\.jpe?g$/i.test(f.name)){addItem(f);n++}
    });
    msg.textContent=n?'':'Please choose JPEG (.jpg / .jpeg) files.';
  }

  drop.onclick=function(){input.click()};
  drop.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();input.click()}};
  input.onchange=function(){handle(input.files);input.value=''};
  ['dragenter','dragover'].forEach(function(t){drop.addEventListener(t,function(e){e.preventDefault();drop.classList.add('over')})});
  ['dragleave','drop'].forEach(function(t){drop.addEventListener(t,function(e){e.preventDefault();drop.classList.remove('over')})});
  drop.addEventListener('drop',function(e){handle(e.dataTransfer.files)});
  clearBtn.onclick=function(){list.innerHTML='';clearBtn.hidden=true;msg.textContent=''};
})();