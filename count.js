

let count=0;
let click=0;
function increaseCount(){
    
    count++;
    document.getElementById("count").textContent = count;
    
        document.getElementById("imgR").style.display="block";
        document.getElementById("imgS").style.display="none"
    
}

function decreaseCount(){
    count--;
    click++;

    document.getElementById("count").textContent = count;
    
        document.getElementById("imgD").style.display="block";
        document.getElementById("imgS").style.display="none";
    
    
}

function resetCount(){
    count = 0;
    click=0;
    document.getElementById("count").textContent = count;
    if( click == 0  ){
        document.getElementById("imgS").style.display="block";
        document.getElementById("imgD").style.display="none";
        document.getElementById("imgR").style.display="none";
    }
    
  
    

    }



