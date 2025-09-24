let caseNo = document.getElementById("caseNo");
let consultNo = document.getElementById("consultNo");
let awardNo = document.getElementById("awardNo");
let cusNo = document.getElementById("cusNo");

let n1 = 224;
let n2 = 35;
let n3 = 58;
let n4 = 94;
let count = 0;
let mytimer = setInterval(countup,10);
let mytimer1 = setInterval(countup1,120);
let mytimer2 = setInterval(countup2,90);
let mytimer3 = setInterval(countup3,40);


function countup()
{
    count+=1;
    caseNo.innerText = count;
    if(count >= n1)
    {
    clearInterval(mytimer);
    count=0;
    }
}
function countup1()
{
    count+=1;
    consultNo.innerText = count;
    if(count >= n2)
    {
    clearInterval(mytimer1);
    count=0;
    }
}
function countup2()
{
    count+=1;
    awardNo.innerText = count;
    if(count >= n3)
    {
    clearInterval(mytimer2);
    count=0;
    }
}
function countup3()
{
    count+=1;
    cusNo.innerText = count+"%";
    if(count >= n4)
    clearInterval(mytimer3);
}