// Order place hone par cart ko clear karna (Cookies ko reset karke)
document.cookie = "orderId="+0 +",counter="+0

// API setup order detail ko server par bhejne ke liye
let httpRequest = new XMLHttpRequest(),
jsonArray,
method = "GET",
jsonRequestURL = "https://5d76bf96515d1a0014085cf9.mockapi.io/order";

// Pehle purane orders fetch karna
httpRequest.open(method, jsonRequestURL, true);
httpRequest.onreadystatechange = function()
{
    if(httpRequest.readyState == 4 && httpRequest.status == 200)
    {
        // JSON data ko JS object me convert karna
        jsonArray = JSON.parse(httpRequest.responseText)
        console.log(jsonArray)    
        
        // Naya order object array me push karna
        jsonArray.push(
            {
                "id": (jsonArray.length)+1, 
                "amount": 200, // Dummy amount
                "product":["userOrder"]
            })

        // Naye data ko POST request ke zariye server par bhejna
        // Note: MockAPI par aksar ye simple tarike se kaam karta hai
        httpRequest.open("POST", jsonRequestURL, true)
        httpRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded")
        httpRequest.send(jsonArray)
    }
}
httpRequest.send(null);

