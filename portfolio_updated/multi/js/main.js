
// main.js - shared
document.addEventListener('DOMContentLoaded', ()=> {
  // Smooth scrolling for anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // Contact form fallback - opens mail client with prefilled content
  const contactForm = document.getElementById('contact-form');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = this.querySelector('[name=name]').value || 'No name';
      const email = this.querySelector('[name=email]').value || 'No email';
      const message = this.querySelector('[name=message]').value || '';
      const subject = encodeURIComponent('Portfolio message from ' + name);
      const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
      window.open('mailto:suveethasuvai@gmail.com?subject=' + subject + '&body=' + body);
    });
  }
});
