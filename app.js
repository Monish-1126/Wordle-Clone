let cr=1;
let solution="STORE";
let cur="";
let btn=document.querySelectorAll(".keys button");
btn.forEach(button=>{
    button.addEventListener("click",(e)=>{
        if(e.target.innerText=="ENTER") enter();
        else
        letter(e.target.innerText);
    });
}); 
document.addEventListener("keydown",(e)=>{
    if(e.key==="Enter")  enter();
    else if(e.key==="Backspace"){e.preventDefault();bckspace();}
    else if(e.key.length === 1 && /[a-z]/i.test(e.key))   letter(e.key);
});
let i=0;
function letter(e){
    let r=document.querySelector(".r"+cr);
    let b=r.querySelectorAll(".ubx");
    let c=e.toUpperCase();
    if(cur.length<5){
        cur+=c;
        b[i].innerText=c;
        i++;
    }
}
function enter(e){
    let r=document.querySelector(".r"+cr);
    let b=r.querySelectorAll(".ubx");
    if(cur.length==5){
        for(let j=0;j<5;j++){
            if(cur[j]==solution[j])
                b[j].style.backgroundColor="#548d4e";
            else if(solution.includes(cur[j]))
                b[j].style.backgroundColor="#b49f3b"
            else
                b[j].style.backgroundColor="#3a3a3c";
        }
        cr++;
        i=0;
        if(cur===solution){
            gameover();
        }
        if(cr==7)
            gameover();
        cur="";        
    }
}
let pop=document.querySelector(".popup");
let poptext=document.querySelectorAll(".popup p");
let overlay=document.querySelector(".overlay");
let pg=document.querySelector(".playagain");
pg.addEventListener("click",()=>{
    cur="";
    cr=1;
    i=0;
    document.querySelectorAll(".ubx").forEach(e=>{
        e.innerText="";
        e.style.backgroundColor="#131313"
    })
    pop.style.display="none";
    overlay.style.display="none";
});
function gameover(){
    if(cur===solution){
        poptext[0].innerText="Congratulations!";
        poptext[1].innerText="You Wonn!!"
        pop.style.display="flex";
        overlay.style.display="flex";
    }
    else{
        poptext[0].innerText="You Lost! Better luck next time";
        poptext[1].innerText="The word was "+solution;
        pop.style.display="flex";
        overlay.style.display="flex";
    }
}
function bckspace(e){
    let r=document.querySelector(".r"+cr);
    let b=r.querySelectorAll(".ubx");
    cur = cur.slice(0, -1);
    i--;
    b[i].innerText="";
}