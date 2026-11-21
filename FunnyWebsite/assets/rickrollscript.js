const url = window.location.href;
let index = url.indexOf("?id=");
if (index < 0){
    window.close();
}
const id = url.substring(index + 4);
const json = {
    id: id
};
fetch("/rolled", {
    method: "POST", 
    headers: {"Content-Type": "application/json"}, 
    body: JSON.stringify(json)
}).then(rawresponse => rawresponse.json()).then(response => {
    document.getElementById('message').innerText += " " + response.username;
});
