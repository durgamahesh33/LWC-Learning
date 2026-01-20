function beforesubmit(){
    
    let ipleaddate = document.querySelector(".ipleaddate");
    let opleaddate = document.querySelector(".opleaddate");

    let formattedDate = new Date(ipleaddate.value).toLocaleDateString("en-IN");
    opleaddate.value = formattedDate;
}