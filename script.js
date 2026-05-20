
const sections = document.querySelectorAll(
'.service-card,.gallery-grid img,.testimonial-card,.price-card,.stat-card'
);

sections.forEach(section => {
  section.classList.add('fade-up');
});

window.addEventListener('scroll', () => {

  sections.forEach(section => {

    const sectionTop = section.getBoundingClientRect().top;

    if(sectionTop < window.innerHeight - 80){
      section.classList.add('show');
    }

  });

});
