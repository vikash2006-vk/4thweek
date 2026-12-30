const navItems=[['Home','/'],['About','/about/'],['Students','/students/'],['Add Student','/students/add/'],['Courses','/courses/'],['Contact','/contact/']];
const current=location.pathname;
document.getElementById('navbar').innerHTML=`<nav class="navbar navbar-expand-lg sticky-top"><div class="container"><a class="navbar-brand" href="/"><span class="brand-mark">S</span>StudentHub</a><button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav ms-auto">${navItems.map(([label,url])=>`<li class="nav-item"><a class="nav-link ${current===url?'active':''}" ${current===url?'aria-current="page"':''} href="${url}">${label}</a></li>`).join('')}</ul></div></div></nav>`;
const STORAGE_KEY='studenthub_records_v1';
function getStudents(){
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter(s => s && typeof s === 'object') : [];
  } catch (error) {
    console.error('Could not read student records from browser storage:', error);
    return [];
  }
}
function saveStudents(items){
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch (error) {
    console.error('Could not save student records:', error);
    return false;
  }
}
function setupStudentForm(){
  const form = document.getElementById('studentForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const field = id => document.getElementById(id);
    const student = {
      name: field('name').value.trim(),
      roll: field('roll').value.trim(),
      email: field('email').value.trim(),
      phone: field('phone').value.trim(),
      department: field('department').value,
      year: field('year').value
    };
    const alertBox = field('formAlert');
    const rows = getStudents();
    if (rows.some(s => String(s.roll || '').toLowerCase() === student.roll.toLowerCase())) {
      alertBox.innerHTML = '<div class="alert alert-warning">That roll number already exists. Please use a unique roll number.</div>';
      return;
    }
    rows.push(student);
    if (!saveStudents(rows)) {
      alertBox.innerHTML = '<div class="alert alert-danger">Could not save the student. Check that browser storage is enabled, then try again.</div>';
      return;
    }
    form.reset();
    alertBox.innerHTML = '<div class="alert alert-success">Student saved successfully! <a href="/students/">View student directory</a>.</div>';
  });
}
function renderStudents(){
  const body = document.getElementById('studentRows');
  if (!body) return;
  const searchInput = document.getElementById('searchInput');
  const deptFilter = document.getElementById('deptFilter');
  const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const dept = deptFilter ? deptFilter.value : '';
  const rows = getStudents().filter(s => {
    const name = String(s.name || '');
    const roll = String(s.roll || '');
    const email = String(s.email || '');
    const department = String(s.department || '');
    return (!dept || department === dept) && [name, roll, email, department].some(v => v.toLowerCase().includes(q));
  });
  body.innerHTML = rows.map(s => `<tr><td class="fw-semibold">${escapeHtml(s.roll || '')}</td><td>${escapeHtml(s.name || '')}</td><td>${escapeHtml(s.email || '')}</td><td><span class="course-tag">${escapeHtml(s.department || '')}</span></td><td>${escapeHtml(s.year || '')}</td><td><button class="btn btn-sm btn-outline-danger" onclick="deleteStudent('${encodeURIComponent(String(s.roll || ''))}')">Delete</button></td></tr>`).join('');
  const emptyState = document.getElementById('emptyState');
  if (emptyState) emptyState.classList.toggle('d-none', rows.length > 0);
}
function deleteStudent(encodedRoll){
  const roll = decodeURIComponent(encodedRoll);
  if (!confirm('Delete this student record?')) return;
  const remaining = getStudents().filter(s => String(s.roll || '') !== roll);
  if (!saveStudents(remaining)) {
    alert('Could not delete the student record. Please check browser storage.');
    return;
  }
  renderStudents();
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const courses=[{name:'Web Development',code:'CSE201',desc:'Learn to build responsive websites using HTML, CSS, JavaScript, and Bootstrap.',level:'Core',icon:'⌘'},{name:'Database Management',code:'CSE202',desc:'Understand data models, SQL queries, relational databases, and normalization.',level:'Core',icon:'▤'},{name:'Programming in Java',code:'CSE203',desc:'Practice object-oriented programming, classes, collections, and exception handling.',level:'Programming',icon:'☕'},{name:'Computer Networks',code:'CSE204',desc:'Explore network layers, addressing, routing, and common internet protocols.',level:'Core',icon:'⌁'}];
function renderCourses(){document.getElementById('courseGrid').innerHTML=courses.map(c=>`<div class="col-md-6"><article class="course-card"><div class="d-flex justify-content-between align-items-start mb-4"><div class="action-icon mb-0">${c.icon}</div><span class="course-tag">${c.level}</span></div><div class="muted small fw-bold mb-2">${c.code}</div><h2 class="h5">${c.name}</h2><p class="muted mb-0">${c.desc}</p></article></div>`).join('');}
async function setupContactForm(){
 const form=document.getElementById('contactForm');
 if(!form)return;
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  const alertBox=document.getElementById('contactAlert');
  const button=form.querySelector('button[type=submit]');
  const payload={title:`Message from ${document.getElementById('contactName').value.trim()}`,body:document.getElementById('message').value.trim(),userId:1,email:document.getElementById('contactEmail').value.trim()};
  button.disabled=true;button.textContent='Sending…';
  alertBox.innerHTML='<div class="alert alert-info">Sending your message to the demo API…</div>';
  try{
   const response=await fetch('https://jsonplaceholder.typicode.com/posts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
   if(!response.ok)throw new Error(`HTTP ${response.status} ${response.statusText}`);
   const result=await response.json();
   alertBox.innerHTML=`<div class="alert alert-success"><strong>Request successful!</strong> Demo API returned HTTP ${response.status}. Reference ID: ${escapeHtml(result.id)}. The test API does not permanently store messages.</div>`;
   form.reset();
  }catch(error){alertBox.innerHTML=`<div class="alert alert-danger">Could not send the request. ${escapeHtml(error.message)}. Check your internet connection and the Network tab, then try again.</div>`;}
  finally{button.disabled=false;button.textContent='Send message';}
 });
}
