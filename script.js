//logic to fill the table;

let display=()=>{
let tb=document.querySelector("table");
let data=localStorage.getItem("passwords");

if(data==null){
    tb.innerHTML="no data to show ";
}
else {
    let arr=JSON.parse(data);
    let str="";
    for(let i=0;i<arr.length;i++){
        const ele=arr[i];
                 str += `<tr>
                <td>${ele.website}</td>
                <td>${ele.username}</td>
                <td>${ele.password}</td>
                <td>${"delete"}</td>
            </tr>`;
    }
    tb.innerHTML=tb.innerHTML+str;
}
}
//finished

display();
document.querySelector(".btn").addEventListener("click", (e) => {
    e.preventDefault();
    console.log("clcikeddd");
    console.log(username.value, password.value);
    let passwords = localStorage.getItem("passwords");
    console.log(passwords);
    if (passwords == null) {
        let json = [];
        json.push({ website:website.value,username: username.value, password: password.value });
        localStorage.setItem("passwords", JSON.stringify(json));
    }
    else {
        json = JSON.parse(localStorage.getItem("passwords"));
        json.push({ website:website.value,username: username.value, password: password.value });
        localStorage.setItem("passwords", JSON.stringify(json));
    }
    display();
})

//logic to store data 

