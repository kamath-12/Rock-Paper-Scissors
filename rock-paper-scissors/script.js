let userscore = 0;
let compscore = 0;
const choices = document.querySelectorAll(".choice");
const msg=document.querySelector('#msg');
const userscorepara=document.querySelector(".yours");
const compscorepara=document.querySelector(".comp");
const genComputerChoice=()=>{
const options=["rock","paper","scissors"];
const rin=Math.floor(Math.random()*3);
return options[rin];
}

const drawgame=()=>{
    console.log("game was draw");
    msg.innerText="game was draw! Play Again";
    msg.style.backgroundColor="black";
}
const showwinner=(userwin,userChoice,compchoice)=>{
    if(userwin){
        userscore++;
        userscorepara.innerText=userscore;
        console.log("you win!");
        msg.innerText=`You win! Your ${userChoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compscore++;
        compscorepara.innerText=compscore;
        console.log("you lose");
       msg.innerText=`You lose! ${compchoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}

const playgame=(userChoice)=>{
    console.log("user choice= ",userChoice);
    const compchoice=genComputerChoice();
    console.log("computer choice: ", compchoice);
    if(userChoice===compchoice){
        drawgame();
    }
    else {
      let userwin=true;
      if(userChoice==="rock"){
        userwin=compchoice==="paper"?false:true;
      }
      else if(userChoice==="paper"){
        userwin=compchoice==="scissors"?false:true;
      }
      else{
        userwin=compchoice==="rock"?false:true;
      }
      showwinner(userwin,userChoice,compchoice);
    }
}

choices.forEach(choice => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playgame(userChoice);
    })
})
