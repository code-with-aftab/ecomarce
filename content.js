// console.clear();

let contentTitle;

// Cookie check for debugging
console.log(document.cookie);

// Function: Dynamic product card banane ke liye
// Isme product object (ob) pass hota hai aur ye HTML elements create karta hai
function dynamicClothingSection(ob) {
  // Main product box
  let boxDiv = document.createElement("div");
  boxDiv.id = "box";

  // Product link jo detail page (contentDetails.html) par le jayega
  let boxLink = document.createElement("a");
  boxLink.href = "contentDetails.html?" + ob.id; // URL me product id pass ho rahi hai

  // Product Image
  let imgTag = document.createElement("img");
  imgTag.src = ob.preview;

  // Details section (name, brand, price)
  let detailsDiv = document.createElement("div");
  detailsDiv.id = "details";

  // Product Name
  let h3 = document.createElement("h3");
  let h3Text = document.createTextNode(ob.name);
  h3.appendChild(h3Text);

  // Product Brand
  let h4 = document.createElement("h4");
  let h4Text = document.createTextNode(ob.brand);
  h4.appendChild(h4Text);

  // Product Price
  let h2 = document.createElement("h2");
  let h2Text = document.createTextNode("rs  " + ob.price);
  h2.appendChild(h2Text);

  // Sabhi elements ko structure me arrange karna
  boxDiv.appendChild(boxLink);
  boxLink.appendChild(imgTag);
  boxLink.appendChild(detailsDiv);
  detailsDiv.appendChild(h3);
  detailsDiv.appendChild(h4);
  detailsDiv.appendChild(h2);

  // Pura card return karna
  return boxDiv;
}

// HTML se containers fetch karna jahan products display honge
let mainContainer = document.getElementById("mainContainer");
let containerClothing = document.getElementById("containerClothing");
let containerAccessories = document.getElementById("containerAccessories");

// BACKEND API CALL: Products fetch karne ke liye
let httpRequest = new XMLHttpRequest();

httpRequest.onreadystatechange = function() {
  // Check agar request complete (4) aur successful (200) hai
  if (this.readyState === 4) {
    if (this.status == 200) {
      // JSON data ko JS object me convert karna
      contentTitle = JSON.parse(this.responseText);
      
      // Cart counter update karna agar cookie me data hai
      if (document.cookie.indexOf(",counter=") >= 0) {
        var counter = document.cookie.split(",")[1].split("=")[1];
        document.getElementById("badge").innerHTML = counter;
      }

      // Loop through products: Clothing aur Accessories ko alag-alag dikhana
      for (let i = 0; i < contentTitle.length; i++) {
        if (contentTitle[i].isAccessory) {
          // Accessories category
          containerAccessories.appendChild(
            dynamicClothingSection(contentTitle[i])
          );
        } else {
          // Clothing category
          containerClothing.appendChild(
            dynamicClothingSection(contentTitle[i])
          );
        }
      }
    } else {
      console.log("call failed!");
    }
  }
};

// API Endpoint jahan se products milenge
httpRequest.open(
  "GET",
  "https://5d76bf96515d1a0014085cf9.mockapi.io/product",
  true
);
httpRequest.send();

