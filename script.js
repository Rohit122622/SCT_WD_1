window.addEventListener('scroll', function() {
  const navbar = document.getElementById('navbar');
  if(window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    
    
    document.querySelectorAll('.nav-link').forEach(nav => nav.classList.remove('active'));

    
    this.classList.add('active');

    const targetId = this.getAttribute('data-target');

    
    document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active'));

    
    document.getElementById(targetId).classList.add('active');
  });
});
