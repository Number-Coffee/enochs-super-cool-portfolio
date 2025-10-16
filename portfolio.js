const popTart = document.getElementById('poptart-section')
const toaster = document.getElementById('toaster-section')
const projects = document.getElementById('projects-section')

const observer = new IntersectionObserver((entries)=>{
    entries.forEach((entry)=>{
        if(entry.isIntersecting){
            entry.target.classList.remove('hide')
            entry.target.classList.add('show')
        }else{
            entry.target.classList.remove('show')
            entry.target.classList.add('hide')
        }
    })
})
const sections = document.querySelectorAll(".container")
sections.forEach((section)=>{
    observer.observe(section)
})

const susBTN = document.getElementById("suspiciousBTN")
let slideCounter = 0
const projectsPopup = document.getElementById("projects-popup")

function openTab(tab){
    if(slideCounter < 10){
        alert("you need to charge it up (drag it)")
    }else if( toast < 4 && slideCounter >= 10){
        alert("not enough toast lil bro. try again")
    }
    else{
        if(tab === "projects" && slideCounter >= 10 && toast >= 4){
        slideCounter = 0
        susBTN.value = "TOUCH ME"
        projectsPopup.classList.add('popanim')
    }
    }
    
}
function closeTab(tab){
    if(tab === "projects" ){
        projectsPopup.classList.remove('popanim')
        
    }
}
document.addEventListener("keydown",(key)=>{
    if(key.keyCode == "27"){
        earnToast("this was a secret dev key i put in heheh")
    }
})
susBTN.addEventListener("mouseleave", ()=>{
    console.log(slideCounter)
    if(slideCounter === 0 || slideCounter === 1){
        if(slideCounter % 2 === 0){
            susBTN.classList.add('slideRight')
            slideCounter ++
            susBTN.innerText = susBTN.innerText + slideCounter + "%"
        }else{
            susBTN.classList.add('slideLeft')
            slideCounter ++
            susBTN.innerText = susBTN.innerText + slideCounter + "%"
        }
//only plays 3rd time and above
    }else{
        if(slideCounter % 2 === 0){
            susBTN.classList.remove('slideRight')
            susBTN.classList.remove('slideLeft')
            susBTN.classList.add('slideRight2')
            slideCounter ++
            susBTN.value = slideCounter/10 *100 + "%"
        }else{
            susBTN.classList.add('slideLeft')
            slideCounter ++
            susBTN.value =  slideCounter/10 *100 + "%"
        }
    }
})
let toast = 0
const projectLink = document.getElementById("projectsLink")
projectLink.addEventListener("mouseenter",()=>{
    if(toast === 0){
        alert("You can't acess this yet. Find all the gold coins first.")
    }else{
        return
    }
})
function earnToast(message){
    setTimeout(alert(message),200000)
    toast++
    document.getElementById("toastcount").innerText = toast
}
document.getElementById("toastpng").addEventListener("mousedown",()=>{
    if(btime < 1){
        earnToast(`you took the toast from the toaster. (+1 toast)`)
        btime ++
    }else{
        alert("THERE IS NO MORE TOAST HERE. GET OUTTTTTTT")
        open("https://www.youtube.com/watch?v=J2Pp0JjjtsY&list=RDJ2Pp0JjjtsY&start_radio=1")
    }
})
document.getElementById("contactbtn").addEventListener("mousedown",()=>{
    if(atime < 1){
        earnToast(`as you click the email button, a peice of toast magicallly appears. (+1 toast)`)
        atime++
    }else{
        alert("okay, thats ENOUGH emails. stop. please.")
    }
})
document.getElementById("poptartessay").addEventListener("mousedown",()=>{
    if(ctime < 1){
        earnToast(`prepare your eyes for greatness(+1 apology toast)`)
        ctime++
    }else{
        let thoughts = prompt("Wasn't that so WONDERFUL? (yes or no)") 
        if(thoughts == "yes" || thoughts == "YES"){
            alert("i know (;")
        }else if(thoughts == "no" || thoughts == "NO"){
            alert("okay i didn't know you were a HATER.. (prepare for trouble)")
            while(true){
                console.log("hehehehhe")
            }
        }

    }
})
document.getElementById("hiddentoaster").addEventListener("mousedown",()=>{
    if(dtime < 1){
        earnToast(`you've found a hidden peice of toast... good job?(+1 toast)`)
        dtime++
    }else{
        alert("theres no more toast here. Check back to see if you missed any other easter eggs; or maybe check the projects?")
    }
})
let atime = 0;
let btime = 0;
let ctime = 0;
let dtime = 0;