


const cont = document.getElementById("cont");


 async function sendRequest (){
    try{
    const  resp = await fetch('https://jsonplaceholder.typicode.com/users');
    const  data = await resp.json();
    return data;
    }catch(error){console.log(error)}
}    



 function creator (data){
    const user = {};


 data.then((res)=>{

    console.log(res)

    for (let item of res){
        const user_block    = document.createElement("div");

        const user_span     = document.createElement("span");////name
        const user_span2    = document.createElement("span");/// id

        const btn_a_tag     = document.createElement("a");

              btn_a_tag.addEventListener("click",(e)=>{



                console.log(e.target)
                console.log(item.name)
                user.name = item.name;
                user.id   = item.id;

            localStorage.setItem("user",JSON.stringify(user) );
            window.open('/html/user.index.html',"_blank")


              })


        user_span.textContent    = `Name:  ${item.name}`;
        user_span2.textContent   = `Id:    ${item.id}`; 
        btn_a_tag.textContent    = 'Get user detail'

        user_block.append(user_span,user_span2,btn_a_tag);
        
        cont.append(user_block);

    }




 })   

}

creator(sendRequest());




