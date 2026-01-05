 particlesJS("background-particles", {
    particles: {number:{value:80},color:{value:"#0ff"},shape:{type:"circle"},opacity:{value:0.5},size:{value:3},line_linked:{enable:true,distance:150,color:"#0ff",opacity:0.4,width:1},move:{enable:true,speed:2}}
});

 const pageSections = document.querySelectorAll("section");
const menuLinks = document.querySelectorAll(".menu-link");
const body = document.body;
const colors = ["#0a0a0a","#1a1a2e","#111014","#0f1a1a","#1a0f1a","#10101a"];
let lastIndex = 0;

window.addEventListener("scroll", ()=>{
    let currentId = "";
    pageSections.forEach(sec => {if(scrollY >= sec.offsetTop - 150) currentId = sec.getAttribute("id");});
    menuLinks.forEach((link,i)=>{
        link.classList.remove("active");
        if(link.getAttribute("href").includes(currentId)){
            link.classList.add("active");
            lastIndex=i;
        }
    });
});

 const fadeElements = document.querySelectorAll(".fade-effect");
const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {if(entry.isIntersecting) entry.target.classList.add("visible");});
},{threshold:0.3});
fadeElements.forEach(el=>fadeObserver.observe(el));

 const slideElements = document.querySelectorAll('.slide-in-left, .slide-in-right');
function animateSlide() {
    const triggerBottom = window.innerHeight * 0.85;
    slideElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if(elementTop < triggerBottom){
            el.classList.add('visible');
        } else {el.classList.remove('visible');}
    });
}
window.addEventListener('scroll', animateSlide);
animateSlide();

 const skillBars = document.querySelectorAll(".progress");
window.addEventListener("scroll", ()=>{
    const skillsSec = document.querySelector(".skills-section");
    if(skillsSec && window.scrollY + window.innerHeight >= skillsSec.offsetTop + 100){
        skillBars[0].style.width="95%";
        skillBars[1].style.width="90%";
        skillBars[2].style.width="85%";
        skillBars[3].style.width="80%";
    }
});

 document.getElementById("contactForm").addEventListener("submit", e=>{
    e.preventDefault();
    alert("Message sent! I will contact you soon.");
    e.target.reset();
});

 const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalClose = document.querySelector(".close-btn");

document.querySelectorAll(".project-card").forEach(card=>{
    card.addEventListener("click", ()=>{
        modalTitle.textContent = card.dataset.title;
        modalDesc.textContent = card.dataset.desc;
        modal.style.display="flex";
    });
});

modalClose.addEventListener("click", ()=>{ modal.style.display="none"; });
window.addEventListener("click", e=>{ if(e.target===modal) modal.style.display="none"; });

 document.getElementById("themeSwitch").addEventListener("click", ()=>{
    document.body.classList.toggle("light-mode");
    if(document.body.classList.contains("light-mode")){
        document.body.style.background="#f0f0f0";
        document.body.style.color="#111";
    } else {
        document.body.style.background=colors[lastIndex % colors.length];
        document.body.style.color="#fff";
    }
});
