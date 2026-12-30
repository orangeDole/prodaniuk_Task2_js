const current_post = localStorage.getItem("current-post");
const cont_user    = document.getElementById('cont_user')
async function get_current_user_post(postId){

    try{
    const resp = await fetch (`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
    const data = await resp.json();
    console.log(data)

data.forEach((element)=>{
const div  = document.createElement("div");/// post id (maybe)
const span = document.createElement("span");// id
const span_Name = document.createElement("span");
      span_Name.textContent =`Name:${element.name}`;

const grid_div  = document.createElement("div");///cont for coments 
      grid_div.classList.add("grid_div");


const p = document.createElement("p")////// coments;      
      p.textContent = `Comment:${element.body}`

      div.textContent =`postId :${element.postId}`;
      span.textContent = `id:${element.id}`

     grid_div.append(p);

      div.append(span,span_Name,grid_div)
      cont_user.append(div)
})


    }catch(err){
        console.log(err)
    }

}
get_current_user_post(current_post);


