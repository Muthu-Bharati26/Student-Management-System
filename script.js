let nameform=document.getElementById("nameform");
let regform=document.getElementById("regform");
let ageform=document.getElementById("ageform");
let courseform=document.getElementById("courseform");
let add=document.getElementById("add");
let cancel=document.getElementById("cancel");
let tables=document.getElementById("tables");
let editid=null;
add.addEventListener("click",(event)=>{
    event.preventDefault();
    if(nameform.value===""){
        alert("must fill all fields")
        return
    }

    if(editid){
        edittext()
    }
    else{
        save();
    }
    
})
cancel.addEventListener("click",(event)=>{
    event.preventDefault();
    regform.value=""
    nameform.value=""
    ageform.value=""
    courseform.value="";
})

let arr = JSON.parse(localStorage.getItem("Muthu")) || [];
arr.forEach((val)=> adddom(val));

function save(){
    console.log("save")
    let val={
        id:Number(regform.value.trim()),
        name:nameform.value.trim(),
        age:ageform.value.trim(),
        course:courseform.value.trim()
    }
    arr.push(val);
    localStorage.setItem("Muthu", JSON.stringify(arr));
    adddom(val);
    regform.value=""
    nameform.value=""
    ageform.value=""
    courseform.value="";

}
function adddom(val){
    console.log("add")
    let tr=document.createElement('tr');
    tr.setAttribute("id",val.id);
    tr.innerHTML=`<td class="Reg">${val.id}</td>
            <td class="name">${val.name}</td>
            <td class="age">${val.age}</td>
            <td class="course">${val.course}</td>
            <td class="tb"><button class="edit">Edit</button></td>
            <td class="tb"><button class="del">Delete</button></td>`
    
    tables.appendChild(tr)
}

//delete
tables.addEventListener("click",(event)=>{
    if(event.target.classList.contains("del")){
        let del=event.target.closest("tr");
        let id=Number(del.getAttribute("id"))
        arr = JSON.parse(localStorage.getItem("Muthu"))
        arr = arr.filter(val => val.id !== id);
        localStorage.setItem("Muthu", JSON.stringify(arr));
        del.remove();
    }
})

//edit
let tr;
tables.addEventListener("click",(event)=>{
    if(event.target.classList.contains("edit")){
        tr=event.target.closest("tr");
        let id=Number(tr.getAttribute("id"));
        arr = JSON.parse(localStorage.getItem("Muthu"))
        let filtered=arr.filter(val =>val.id===id);
        editid=id;
        filtered.forEach(val=>{
            regform.value=val.id
            nameform.value=val.name
            ageform.value=val.age
            courseform.value=val.course 
        })
        editid=id;

    }
})

function edittext(){
    let firstchild=tr.querySelector(".Reg");
    let secondchild=tr.querySelector(".name");
    let thirdchild=tr.querySelector(".age");
    let fourchild=tr.querySelector(".course");
    firstchild.innerText=Number(regform.value.trim())
    secondchild.innerText=nameform.value.trim()
    thirdchild.innerText=ageform.value.trim()
    fourchild.innerText=courseform.value.trim()
    tr.setAttribute("id",Number(regform.value.trim()) );
    JSON.parse(localStorage.getItem("Muthu"))
    arr=arr.map(val =>{
        if(val.id===editid){
            val.id=Number(regform.value.trim())
            val.name=nameform.value.trim()
            val.age=ageform.value.trim()
            val.course=courseform.value.trim()
        }
        return val;
    })
    localStorage.setItem("Muthu", JSON.stringify(arr));
    regform.value=""
    nameform.value=""
    ageform.value=""
    courseform.value=""
    editid=null

}
let search=document.getElementById("search")
search.addEventListener("keyup", () => {

    let searchValue = search.value.toLowerCase();

    // get latest data from localStorage
    arr = JSON.parse(localStorage.getItem("Muthu")) || [];

    // filter by Register No OR Name
    let filtered = arr.filter(val => 
        val.id.toString().includes(searchValue) ||
        val.name.toLowerCase().includes(searchValue)
    );

    tables.innerHTML = "";

    filtered.forEach(val => adddom(val));

});

