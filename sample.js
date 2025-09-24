const imgdiv = document.getElementById("img-div");
function displayarr(x)
{
    console.log(x);
    const l = x.substring(x.length-1);
    console.log(l);
    // const arr = document.getElementById("arrow-".concat(l));
    // console.log(arr);
    // nid = "arr".concat(x.substring(x.length-1));
    // console.log(nid);
    // arr.style.display = "inline-block";
    // arr.style.display="none";
    // arr.style.visibility="visible";
    if(l==1)
    {
        imgdiv.style.background="url('villa-3.png')";
        // imgdiv.style.backgroundSize="contain";
        // imgdiv.style.transition="background-image 1s ease";
        imgdiv.style.transform="translateY(0px)";
        // const trans = 100;
       
    }
    else if(l==2)
    {
        imgdiv.style.background="url('villa-4.png')";
        // imgdiv.style.backgroundSize="contain";
        imgdiv.style.transform="translateY(20px)";
    }
    else if(l==3)
    {
        console.log("villa 3 is displayed");
        imgdiv.style.background="url('villa-3.png')";
        imgdiv.style.transform="translateY(40px)";
    }
    else if(l==4)
    {
        console.log("villa 4 is displayed");
        imgdiv.style.background="url('villa-4.png')";
        // imgdiv.style.backgroundSize="contain";
        imgdiv.style.transform="translateY(100px)";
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