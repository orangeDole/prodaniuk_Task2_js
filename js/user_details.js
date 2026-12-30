const user = localStorage.getItem("user");
const btn = document.getElementById("btn");
const user_posts  = document.getElementById("user_posts");//// titlte of Posts (html cont )

import  {vars} from './users.ids.file.js'


let user_object = JSON.parse(user)
/// event listener for each cont of posts ;
let counter = 0;/////counter for users cont post - reloads if more than 10 elements in a cont 


async function getData(userId){
const resp = await fetch(`https://jsonplaceholder.typicode.com/users/?id=${userId.id}`);
const data = await resp.json();

if (resp.ok){painter(data);};
return ;
}

getData(user_object);




async function painter (arg){

    for (let item of arg ){
    vars.city.textContent = item.address.city;
    vars.geo.textContent  = `Lat:${item.address.geo.lat} :
                             lng:${item.address.geo.lng}`;
    vars.str.textContent   = `Str:${item.address.street}` ;
    vars.suite.textContent = `Suite:${item.address.suite}`;
    vars.zip.textContent   = `Zip:${item.address.zipcode}`;


    vars.bs.textContent      = `${item.company.bs}`;
    vars.catchPh.textContent = `CatchPhrase :${item.company.catchPhrase}`
    vars.name.textContent    = `Name:${item.company.name}`;

    vars.email.textContent   =`Email: ${item.email}`;
    vars.id.textContent      =`Id:${item.id}`;
    vars.phone.textContent   = `Phone:${item.phone}`;
    vars.usr_name.textContent = `Person:${item.name}`
    vars.website.textContent  =`WebSite: ${item.website}`
    }
}




async function get_posts(userPosts){///// fetching posts ;

    try{
    const  resp  =  await fetch(`https://jsonplaceholder.typicode.com/users/${userPosts}/posts`)
    const  data =   await resp.json();

     localStorage.setItem("user_posts",JSON.stringify(data))
    }catch(err){
        console.log(err)
    }


}


btn.addEventListener("click",()=>{
++counter;
if (counter >1 ){
    counter = 0;
window.location.reload();

}

    get_posts(user_object.id);

let user = JSON.parse(localStorage.getItem("user_posts"));///current user posts 

for (let item of user){

    const  div =  document.createElement("div");
    const btn_for_posts =  document.createElement("button");
          btn_for_posts.textContent ='Get info of current post';

    btn_for_posts.addEventListener("click",()=>{
        localStorage.setItem("current-post",item.id);

        window.open('/html/post-details.html')
    })      

    div.textContent = `post ID ${item.id}:${item.title} `;

    div.append(btn_for_posts)
    user_posts.append(div);
    }



})


