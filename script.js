function submitForm(){

  const n=document.getElementById('f-name').value.trim();

  const e=document.getElementById('f-email').value.trim();

  const r=document.getElementById('f-role').value;

  const m=document.getElementById('f-msg').value.trim();

  const err=document.getElementById('f-err');

  if(!n || !e || !r || !m){

    err.style.display='block';

    return;
  }

  err.style.display='none';

  document.getElementById('form-content').style.display='none';

  document.getElementById('f-success').style.display='block';
}

function resetForm(){

  ['f-name','f-email','f-msg'].forEach(id=>
    document.getElementById(id).value=''
  );

  document.getElementById('f-role').value='';

  document.getElementById('form-content').style.display='block';

  document.getElementById('f-success').style.display='none';
}