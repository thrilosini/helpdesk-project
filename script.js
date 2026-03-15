function login(){

let user=document.getElementById("username").value
let pass=document.getElementById("password").value

if(user=="sunmathi" && pass=="2504")
window.location="dashboard.html"
else
alert("Invalid Login")

}

function addData(){

let date=document.getElementById("date").value
let count=parseInt(document.getElementById("count").value)

let data=JSON.parse(localStorage.getItem("records")) || []

data.push({date:date,count:count})

localStorage.setItem("records",JSON.stringify(data))

alert("Data Saved")

}

function showData(){

let data=JSON.parse(localStorage.getItem("records")) || []

let table=document.getElementById("dataTable")

data.forEach(d=>{

table.innerHTML+=`<tr>
<td>${d.date}</td>
<td>${d.count}</td>
</tr>`

})

}

function loadDashboard(){

let data=JSON.parse(localStorage.getItem("records")) || []

let counts=data.map(d=>d.count)

let total=counts.length

let sum=counts.reduce((a,b)=>a+b,0)

let avg=sum/total || 0

let max=Math.max(...counts,0)

let min=Math.min(...counts,0)

document.getElementById("total").innerText=total
document.getElementById("average").innerText=avg.toFixed(2)
document.getElementById("max").innerText=max
document.getElementById("min").innerText=min

}

function calculateProbability(){

let data=JSON.parse(localStorage.getItem("records")) || []

let freq={}

data.forEach(d=>{
freq[d.count]=(freq[d.count]||0)+1
})

let total=data.length

let table=document.getElementById("probTable")

let labels=[]
let values=[]

for(let key in freq){

let prob=(freq[key]/total).toFixed(2)

table.innerHTML+=`<tr>
<td>${key}</td>
<td>${freq[key]}</td>
<td>${prob}</td>
</tr>`

labels.push(key)
values.push(freq[key])

}

let ctx=document.getElementById("chart")

new Chart(ctx,{
type:'bar',
data:{
labels:labels,
datasets:[{
label:'Frequency',
data:values
}]
}
})

}