const hour = document.getElementById("hrs")
const minute = document.getElementById("mins")
const second = document.getElementById("secs")


setInterval(()=>{
    let time = new Date();
    hour.innerHTML = (time.getHours()<10?"0":"") + time.getHours();
    minute.innerHTML = (time.getMinutes()<10?"0":"") + time.getMinutes();
    second.innerHTML = (time.getSeconds()<10?"0":"") + time.getSeconds();
}, 1000)