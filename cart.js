console.clear();

// Check karna agar cookies me products hain, toh cart icon ka badge update karna
if(document.cookie.indexOf(',counter=')>=0)
{
    let counter = document.cookie.split(',')[1].split('=')[1]
    document.getElementById("badge").innerHTML = counter
}

// Cart elements ke containers fetch karna
let cartContainer = document.getElementById('cartContainer')

let boxContainerDiv = document.createElement('div')
boxContainerDiv.id = 'boxContainer'

// Function: Cart me select kiye gaye items ko dynamically dikhane ke liye
function dynamicCartSection(ob, itemCounter)
{
    let boxDiv = document.createElement('div')
    boxDiv.id = 'box'
    boxContainerDiv.appendChild(boxDiv)

    // Product ki image
    let boxImg = document.createElement('img')
    boxImg.src = ob.preview
    boxDiv.appendChild(boxImg)

    // Product ka naam aur kitni quantity hai (itemCounter)
    let boxh3 = document.createElement('h3')
    let h3Text = document.createTextNode(ob.name + ' × ' + itemCounter)
    boxh3.appendChild(h3Text)
    boxDiv.appendChild(boxh3)

    // Product ki price
    let boxh4 = document.createElement('h4')
    let h4Text = document.createTextNode('Amount: Rs' + ob.price)
    boxh4.appendChild(h4Text)
    boxDiv.appendChild(boxh4)

    // Total section aur items section ko cart container me dalna
    cartContainer.appendChild(boxContainerDiv)
    cartContainer.appendChild(totalContainerDiv)

    return cartContainer
}

// Total Amount section banana
let totalContainerDiv = document.createElement('div')
totalContainerDiv.id = 'totalContainer'

let totalDiv = document.createElement('div')
totalDiv.id = 'total'
totalContainerDiv.appendChild(totalDiv)

let totalh2 = document.createElement('h2')
let h2Text = document.createTextNode('Total Amount')
totalh2.appendChild(h2Text)
totalDiv.appendChild(totalh2)

// Function: Total Amount update karne ke liye
function amountUpdate(amount)
{
    let totalh4 = document.createElement('h4')
    let totalh4Text = document.createTextNode('Amount: Rs ' + amount)
    totalh4.appendChild(totalh4Text)
    totalDiv.appendChild(totalh4)
    totalDiv.appendChild(buttonDiv)
}

// Place Order button banana
let buttonDiv = document.createElement('div')
buttonDiv.id = 'button'
totalDiv.appendChild(buttonDiv)

let buttonTag = document.createElement('button')
buttonDiv.appendChild(buttonTag)

let buttonLink = document.createElement('a')
buttonLink.href = 'orderPlaced.html' // Order place hone par is page par jayega
buttonTag.appendChild(buttonLink)

let buttonText = document.createTextNode('Place Order')
buttonLink.appendChild(buttonText) // Link ke andar text dalna
buttonTag.onclick = function()
{
    // Order place hone par cookies ko clear kiya ja sakta hai (optional implementation)
    console.log("Order Placed Clicked")
}  

// BACKEND API CALL: Products fetch karke unhe cart me dikhane ke liye
let httpRequest = new XMLHttpRequest()
let totalAmount = 0
httpRequest.onreadystatechange = function()
{
    if(this.readyState === 4)
    {
        if(this.status == 200)
        {
            // API se data milne par use parse karna
            contentTitle = JSON.parse(this.responseText)

            // Cookies se data nikalna: kitne items hain aur unki IDs kya hain
            let counter = Number(document.cookie.split(',')[1].split('=')[1])
            document.getElementById("totalItem").innerHTML = ('Total Items: ' + counter)

            let item = document.cookie.split(',')[0].split('=')[1].split(" ")
            
            let i;
            let totalAmount = 0
            
            // Sabhi items ko process karna jo cart me hain
            for(i=0; i<counter; i++)
            {
                let itemCounter = 1
                // Check karna agar same item multiple baar add hua hai
                for(let j = i+1; j<counter; j++)
                {   
                    if(Number(item[j]) == Number(item[i]))
                    {
                        itemCounter +=1;
                    }
                }
                // Price calculation
                totalAmount += Number(contentTitle[item[i]-1].price) * itemCounter
                // Cart UI me item add karna
                dynamicCartSection(contentTitle[item[i]-1], itemCounter)
                // Loop counter ko skip karna kyunki humne same items count kar liye hain
                i += (itemCounter-1)
            }
            // Pura total amount update karna
            amountUpdate(totalAmount)
        }
    }
    else if(this.status != 200)
    {
        console.log('call failed!');
    }
}

httpRequest.open('GET', 'https://5d76bf96515d1a0014085cf9.mockapi.io/product', true)
httpRequest.send()





