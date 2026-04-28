console.clear()

// URL se Product ID nikalna (jo index.html se pass ki gayi thi)
let id = location.search.split('?')[1]
console.log(id)

// Check karna agar cookie me pehle se kuch products hain, toh cart badge update karna
if(document.cookie.indexOf(',counter=')>=0)
{
    let counter = document.cookie.split(',')[1].split('=')[1]
    document.getElementById("badge").innerHTML = counter
}

// Function: Product ki details dynamically page par dikhane ke liye
function dynamicContentDetails(ob)
{
    // Main Container create karna
    let mainContainer = document.createElement('div')
    mainContainer.id = 'containerD'
    document.getElementById('containerProduct').appendChild(mainContainer);

    // Image Section: Jahan badi image dikhegi
    let imageSectionDiv = document.createElement('div')
    imageSectionDiv.id = 'imageSection'

    let imgTag = document.createElement('img')
     imgTag.id = 'imgDetails'
     imgTag.src = ob.preview

    imageSectionDiv.appendChild(imgTag)

    // Product Details Section: Name, Brand, Price, Description
    let productDetailsDiv = document.createElement('div')
    productDetailsDiv.id = 'productDetails'

    // Name
    let h1 = document.createElement('h1')
    let h1Text = document.createTextNode(ob.name)
    h1.appendChild(h1Text)

    // Brand
    let h4 = document.createElement('h4')
    let h4Text = document.createTextNode(ob.brand)
    h4.appendChild(h4Text)

    // Price
    let detailsDiv = document.createElement('div')
    detailsDiv.id = 'details'

    let h3DetailsDiv = document.createElement('h3')
    let h3DetailsText = document.createTextNode('Rs ' + ob.price)
    h3DetailsDiv.appendChild(h3DetailsText)

    // Description Title
    let h3 = document.createElement('h3')
    let h3Text = document.createTextNode('Description')
    h3.appendChild(h3Text)

    // Description Text
    let para = document.createElement('p')
    let paraText = document.createTextNode(ob.description)
    para.appendChild(paraText)

    // Product Preview: Chhoti images jo click karne par badi image change karengi
    let productPreviewDiv = document.createElement('div')
    productPreviewDiv.id = 'productPreview'

    let h3ProductPreviewDiv = document.createElement('h3')
    let h3ProductPreviewText = document.createTextNode('Product Preview')
    h3ProductPreviewDiv.appendChild(h3ProductPreviewText)
    productPreviewDiv.appendChild(h3ProductPreviewDiv)

    // Sari preview images ko loop karke add karna
    for(let i=0; i<ob.photos.length; i++)
    {
        let imgTagProductPreviewDiv = document.createElement('img')
        imgTagProductPreviewDiv.id = 'previewImg'
        imgTagProductPreviewDiv.src = ob.photos[i]
        
        // Image click event: Badi image ko change karne ke liye
        imgTagProductPreviewDiv.onclick = function(event)
        {
            document.getElementById("imgDetails").src = this.src 
        }
        productPreviewDiv.appendChild(imgTagProductPreviewDiv)
    }

    // Add to Cart Button Section
    let buttonDiv = document.createElement('div')
    buttonDiv.id = 'button'

    let buttonTag = document.createElement('button')
    buttonDiv.appendChild(buttonTag)

    let buttonText = document.createTextNode('Add to Cart')
    
    // Button click: Cart me item add karna (Cookies ka use karke)
    buttonTag.onclick  =   function()
    {
        let order = id+" "
        let counter = 1
        if(document.cookie.indexOf(',counter=')>=0)
        {
            // Purane orders me naya product ID jodna
            order = id + " " + document.cookie.split(',')[0].split('=')[1]
            // Counter badhana
            counter = Number(document.cookie.split(',')[1].split('=')[1]) + 1
        }
        // Cookie update karna
        document.cookie = "orderId=" + order + ",counter=" + counter
        // Badge update karna
        document.getElementById("badge").innerHTML = counter
    }
    buttonTag.appendChild(buttonText)

    // Sab kuch main container me append karna
    mainContainer.appendChild(imageSectionDiv)
    mainContainer.appendChild(productDetailsDiv)
    productDetailsDiv.appendChild(h1)
    productDetailsDiv.appendChild(h4)
    productDetailsDiv.appendChild(detailsDiv)
    detailsDiv.appendChild(h3DetailsDiv)
    detailsDiv.appendChild(h3)
    detailsDiv.appendChild(para)
    productDetailsDiv.appendChild(productPreviewDiv)
    productDetailsDiv.appendChild(buttonDiv)

    return mainContainer
}

// BACKEND API CALL: Product ki details specific ID se lane ke liye
let httpRequest = new XMLHttpRequest()
{
    httpRequest.onreadystatechange = function()
    {
        if(this.readyState === 4 && this.status == 200)
        {
            let contentDetails = JSON.parse(this.responseText)
            dynamicContentDetails(contentDetails) // Details ko UI me dikhana
        }
    }
}

httpRequest.open('GET', 'https://5d76bf96515d1a0014085cf9.mockapi.io/product/'+id, true)
httpRequest.send()  

