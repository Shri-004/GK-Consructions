const litem1 = document.getElementById("litem-1");
const litem2 = document.getElementById("litem-2");
const litem3 = document.getElementById("litem-3");
const litem4 = document.getElementById("litem-4");
const litem5 = document.getElementById("litem-5");
const litem6 = document.getElementById("litem-6");

const arr1 = document.getElementById("arrow-1");
const arr2 = document.getElementById("arrow-2");
const arr3 = document.getElementById("arrow-3");
const arr4 = document.getElementById("arrow-4");
const arr5 = document.getElementById("arrow-5");
const arr6 = document.getElementById("arrow-6");
const imgdiv = document.getElementById("img-div");
console.log(imgdiv);
console.log(litem1,litem2,litem3,litem4,litem5,litem6);

function displayarr(x)
{
    console.log(x);
    const l = x.substring(x.length-1);
    console.log(l);
    const arr = document.getElementById("arrow-".concat(l));
    console.log(arr);
    // nid = "arr".concat(x.substring(x.length-1));
    // console.log(nid);
    // arr.style.display = "inline-block";
    // arr.style.display="none";
    arr.style.visibility="visible";
    if(l==1)
    {
        imgdiv.style.background="url('villa-1.png')";
        imgdiv.style.backgroundSize="contain";
        // imgdiv.style.transform="translateY(0px)";
        // const trans = 100;
       
    }
    else if(l==2)
    {
        imgdiv.style.background="url('villa-2.png')";
        imgdiv.style.backgroundSize="contain";
        // imgdiv.style.transform="translateY(100px)";
    }
    else if(l==3)
    {
        console.log("villa 3 is displayed");
        imgdiv.style.background="url('villa-3.png')";
        // imgdiv.style.transform="translateY(200px)";
    }
    else if(l==4)
    {
        console.log("villa 4 is displayed");
        imgdiv.style.background="url('villa-4.png')";
        imgdiv.style.backgroundSize="contain";
        // imgdiv.style.transform="translateY(300px)";
    }
    else if(l==5)
    {
        console.log("villa 5 is displayed");
        imgdiv.style.background="url('villa-5.png')";
        imgdiv.style.transform="translateY(200px)";
    }
    else if(l==6)
    {
        console.log("villa 6 is displayed");
        imgdiv.style.background="url('villa-6.png')";
        imgdiv.style.transform="translateY(250px)";
    }
    // imgdiv.style.backgroundSize="cover";
    imgdiv.style.height="550px";
    // imgdiv.style.width="300px";
    imgdiv.style.backgroundRepeat="no-repeat";
    

    

}
function hidearr(x)
{
    console.log(x);
    const l = x.substring(x.length-1);
    console.log(l);
    const arr = document.getElementById("arrow-".concat(l));
    console.log(arr);
    // nid = "arr".concat(x.substring(x.length-1));
    // console.log(nid);
    // arr.style.display = "inline-block";
    // arr.style.display="none";
    arr.style.visibility="hidden";
    // arr.style.transform="transition()";
    arr.style.transition="0.5ms";
    // arr.style.backgroundColor="blue";
}