    const weatherform=document.querySelector(".weatherform");
    const cityinput=document.querySelector(".cityinput");
    const card=document.querySelector(".card");
    const apikey="0f23956bc5d48b8dc006e82fd37d6800";
 weatherform.addEventListener("submit", async event=>{

    event.preventDefault(); // to stop refreshing the page since the form do that
    const city=cityinput.value;
    if(city){
        try{
            const weatherdata=await getweatherData(city);
            displayweatherinfo(weatherdata);
        }
        catch(error){
            console.error(error);
            displayerror(error);
        }
    }
    else{
        displayerror("please enter a city");
    }
 });

 async function getweatherData(){
    const city=cityinput.value;
    const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;

    const response= await fetch(apiurl);
    console.log(response);
    if(!response.ok){
        throw new Error("could not fetch the data");
    }
    const data=await response.json();
    return data;
 }
 function displayweatherinfo(data){

    console.log(data);
    const{name:city, main:{temp,humidity}, weather:[{description,id}]}=data;
    console.log(description);// just checking
    card.textContent="";
    card.style.display="flex";
    const citydisplay=document.createElement("h1");
    const tempdisplay=document.createElement("p");
    const humiditydisplay=document.createElement("p");
    const descdisplay=document.createElement("p");
    const weatheremmoji=document.createElement("p");

    citydisplay.textContent=city;
    tempdisplay.textContent=`${(temp-273.15).toFixed(1)} °C`;
    humiditydisplay.textContent=`Humidity: ${humidity} %`;
    descdisplay.textContent=description;
    weatheremmoji.textContent=getweatherEmoji(id);
    citydisplay.classList.add("citydisplay");
    tempdisplay.classList.add("tempdisplay");
    humiditydisplay.classList.add("humiditydisplay")
    descdisplay.classList.add("descdisplay")
    weatheremmoji.classList.add("weatheremmoji")
    card.appendChild(citydisplay);
    card.appendChild(tempdisplay);
    card.appendChild(humiditydisplay);
    card.appendChild(descdisplay);
    card.appendChild(weatheremmoji);
 }
 function getweatherEmoji(weatherid){// these functions changes the id to the suitable emoji
   if(weatherid>=200&& weatherid<300){ 
return "⛈️";
}
    else if(weatherid>=300&& weatherid<400){
        document.body.style.background = "url('images/light-rain.jpg') no-repeat fixed center / cover";
        return "🌦️";
    }
    else if(weatherid>=500&& weatherid<600){
        document.body.style.background = "url('images/heavy rain.jpg') no-repeat fixed center / cover ";
      return "🌧️";}
    else if(weatherid>=600&& weatherid<700){
        document.body.style.background = "url('images/snow.jpg') no-repeat fixed center / cover";
      return "🌨️";}
    else if(weatherid>=700&& weatherid<800){
        document.body.style.background = "url('images/fog.jpg') no-repeat fixed center / cover";
      return "🌫️";}
    else  if(weatherid===800){
        document.body.style.background = "url('images/sunny.jpg') no-repeat fixed center / cover";
      return "☀️";}
    else if(weatherid >= 801 && weatherid < 810){
        document.body.style.background = "url('images/cloudy.jpg') no-repeat fixed center / cover";
      return "☁️";}
    else{
        return "?";}
   }
 function displayerror(message){
     const errordisplay=document.createElement("p");
     errordisplay.textContent=message;
     errordisplay.classList.add("errordisplay");

     card.textContent="";
     card.style.display="flex";
     card.appendChild(errordisplay);
 }

function buttonBackround() {
    const btn1 = document.getElementById("button-color");
    btn1.textContent = "Dark Mode";
    document.body.style.backgroundColor = "antiquewhite";

    btn1.addEventListener("click", () => {
        if (document.body.style.backgroundColor === "antiquewhite") {
            document.body.style.backgroundColor = "black";
            btn1.textContent = "Light Mode";
            btn1.style.backgroundColor = "antiquewhite";
            btn1.style.color = "black";
            cityinput.style.backgroundColor = "black";
            cityinput.style.border = "2px solid white";
            cityinput.style.color = "white";
            cityinput.style.boxShadow = "2px 2px 20px white";
        } else {
            document.body.style.backgroundColor = "antiquewhite";
            btn1.textContent = "Dark Mode";
            btn1.style.backgroundColor = "black";
            btn1.style.color = "aliceblue";
               cityinput.style.boxShadow = "2px 2px 20px black";
            cityinput.style.backgroundColor = "white";
            cityinput.style.border = "1px solid #ccc";
            cityinput.style.color = "black";
        }
    });
}
