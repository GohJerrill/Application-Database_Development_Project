const {json} = require("express");
const {format} = require("mysql2");

function ShowErrorPopup(error,Note) {
    const popup = document.getElementById("Error_Popup");
    const Error_Message = document.getElementById("Error_Message");
    const ERROR_BRUH = document.getElementById("ERROR_BRUH")

    Error_Message.textContent = `Type: ${error}`;
    ERROR_BRUH.textContent = Note
    popup.classList.remove("Hidden");
}

function Close() {
    const popup = document.getElementById("Error_Popup");
    popup.classList.add("Hidden");
}



function ShowErrorPopup(errorMessage, troubleshootingSteps) {
    const popup = document.getElementById("Error_Popup");
    const Error_Message = document.getElementById("Error_Message");
    const ERROR_BRUH = document.getElementById("ERROR_BRUH");

    Error_Message.textContent = errorMessage; 
    ERROR_BRUH.textContent = troubleshootingSteps;
    popup.classList.remove("Hidden");
}

function LoadDataStatus(){
    fetch('/Status', {
        method: "GET",
    })
        .then((response) => {
            if (!response.ok) {
                return response.text().then(text => { 
                    throw new Error(`${response.status} ${response.statusText}: ${text}`);
                });
            }
            return response.json();
        })
        .then((data) => {
            DynamicStatus(data);
        })
        .catch((error) => {
            let troubleshootingSteps = ""; 

            if (error.message.startsWith("Failed to fetch")) {
                troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
            } else if (error.message.startsWith("400 Bad Request")) {
                troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
            } else if (error.message.startsWith("404 Not Found")) {
                troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
            } else if (error.message.startsWith("500 Internal Server Error")) {
                troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
            } else if (error.message.startsWith("SyntaxError")) {
                troubleshootingSteps = "You type invalid data brother need check your codes again boss";
            } else if (error.message.startsWith("TypeError")) {
                troubleshootingSteps = "Type error deh.";
            }
            else {
                troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
            }

            ShowErrorPopup(error.message, troubleshootingSteps);
            
        });

}


function LoadData() {
    fetch('/Items', {
        method: "GET",
    })
        .then((response) => {
            if (!response.ok) {
                return response.text().then(text => { 
                    throw new Error(`${response.status} ${response.statusText}: ${text}`);
                });
            }
            return response.json();
        })
        .then((data) => {
            DynamicItems(data);
        })
        .catch((error) => {
            let troubleshootingSteps = ""; 

            if (error.message.startsWith("Failed to fetch")) {
                troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
            } else if (error.message.startsWith("400 Bad Request")) {
                troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
            } else if (error.message.startsWith("404 Not Found")) {
                troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
            } else if (error.message.startsWith("500 Internal Server Error")) {
                troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
            } else if (error.message.startsWith("SyntaxError")) {
                troubleshootingSteps = "You type invalid data brother need check your codes again boss";
            } else if (error.message.startsWith("TypeError")) {
                troubleshootingSteps = "Type error deh.";
            }
            else {
                troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
            }

            ShowErrorPopup(error.message, troubleshootingSteps);
            
        });
}


function LoadDataLocation(){
    
    var LocationArray = [];

    fetch('/Locations', {
        method: "GET",
    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) =>  {
        LocationArray = data
        DynamicLocation(LocationArray)
        // console.log(LocationArray)

    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}

function LoadDataPaymentMethod(){
    
    var PaymentMethodArray = [];

    fetch('/payment_method', {
        method: "GET",
    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) => {
        PaymentMethodArray = data
        dynamicPaymentMethod(PaymentMethodArray)
        console.log(PaymentMethodArray)
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}

function LoadDataPaymentMethodDashboard(){
    
    var PaymentMethodArray = [];

    fetch('/payment_method', {
        method: "GET",
    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) => {
        PaymentMethodArray = data
        PieChart(PaymentMethodArray, 'doughnut')
        console.log(PaymentMethodArray)
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}

function LoadSalesDashboard(){
    
    var SalesArray = [];

    fetch('/Dashboard_Sales', {
        method: "GET",
    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) => {
        SalesArray = data
        LineChart(SalesArray, 'line')
        console.log(SalesArray)
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}

function LoadDataMachinesMethod(){

    var MachineMethodArray = [];

    fetch('Machines/', {
        method: "GET",
    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) => {
        MachineMethodArray = data   
        dynamicMachinesMethod(MachineMethodArray)
        //console.log(MachineMethodArray)

    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}


function DynamicItems(Items_Array) {
    
    var ItemsList = document.getElementById("DynamicItemsData");

    var Output = "";

    for (var i = 0; i < Items_Array.length; i++) {
        var availabilityText = Items_Array[i].availability === 1 ? "Available" : "Not Available";
        var availabilityClass = Items_Array[i].availability === 1 ? "available" : "not-available";

        Output += `
        
        <div class="Products">
            <button type='button' onclick='showDeleteConfirmation(this)' restID='${Items_Array[i].item_id}'>
                <img class="Delete" src="delete.png" alt="">
            </button>
            <button type = 'button' onclick = 'EditItems(this)' restID = '${Items_Array[i].item_id}'>
                <img class = "Edit" src = "Edit.png" alt = "">
            </button>
            <img src="${Items_Array[i].item_image}" alt="${Items_Array[i].item_name}">
            <h1 class="Title">${Items_Array[i].item_name}</h1>
            <p class = "Quantity">Quantity: ${Items_Array[i].item_quantity}</p>
            <p class="Price">$${Items_Array[i].item_cost}</p>
            <div class="Style">
                <p class="Availability ${availabilityClass}">${availabilityText}</p>
            </div>
        </div>
        `;
    }

    ItemsList.innerHTML = Output;
}

function DynamicStatus(Status_Array) {

    var ItemsList = document.getElementById("DynamicStatusData");

    var Output = "";

    for (var i = 0; i < Status_Array.length; i++) {

        Output += `

        <div class="Products">
            
            <img src="${Status_Array[i].Image}" alt="${Status_Array[i].Image}">

            <div class = "Why">
                <h2 class "PleaseWhy">${Status_Array[i].status_name}</h2>
            </div>

        </div>
        `;
    }

    ItemsList.innerHTML = Output;
}

function DynamicLocation(Location_Array) {
    var ItemsList = document.getElementById("DynamicLocationData");
    var output = "";

    for (var i = 0; i < Location_Array.length; i++) {
        var schoolClassName = `school-${Location_Array[i].school.replace(/ /g, '-')}`; 

        output += `
            <tr>
                <td><span class="${schoolClassName}">${Location_Array[i].school}</span></td>
                <td>${Location_Array[i].block}</td>
                <td>${Location_Array[i].floor}</td>
            </tr>
        `;
    }

    ItemsList.innerHTML = output;
}

function DeleteLocations(){

    var formElement = document.getElementById("InsertItemsForm");

    var formdata = new FormData(formElement);

    var ItemsData = Object.fromEntries(formdata.entries());

    var jsonString = JSON.stringify(ItemsData);

    fetch('/Items', {
        method: "POST",
        headers: {
            'Content-Type' : 'application/json'
        },
        body: jsonString,
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then(data => {
        alert("A new Vending Machine have been added!");
        location.href = "ADMIN PAGE - ITEMS.html";
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });

} 

function dynamicPaymentMethod(Payment_Array){

    var ItemsList = document.getElementById("DynamicPaymentData");

    var output = "";

    for (var i = 0; i<Payment_Array.length; i++){

        output += `

        <div class = "Products4">
            
            <img src = "${Payment_Array[i].Images}" alt = "${Payment_Array[i].Images}">

            <h3 class = "NAME">${Payment_Array[i].payment_name}</h3>

        </div>
        `
    }
    ItemsList.innerHTML = output
}


function dynamicMachinesMethod(Machine_Array){

    var ItemsList = document.getElementById("DynamicMachinesData");

    var output = "";

    for (var i =0; i<Machine_Array.length; i++){

    
        output += `


        <tr>

            <td>${Machine_Array[i].vendor_name}</td>

            <td>
                ${Machine_Array[i].school} <br>
                Block: ${Machine_Array[i].block} <br>
                Level: ${Machine_Array[i].floor} <br>
            </td>

            <td>${Machine_Array[i].status_name}</td>

            <td>
                <button type='button' onclick='PutUpstairs(this)' restID='${Machine_Array[i].vending_machine_id}'> 
                    <img class="Action" src="Magnifying.png" alt="">
                </button>
            </td>
        
        </tr>

        ` 
    }
    ItemsList.innerHTML =  output
}


/* ================================================= */


function PutUpstairs(Button){

    var id = Button.getAttribute("restID");
    location.href = "ADMIN PAGE - VENDING ITEMS.html?id="+id;
};


function LoadVendingMachineId(){

    var VendingMachineArray = []
    var params = new URLSearchParams(location.search);
    var id = params.get("id");
    var api_url = "/Vending_Payment/"+id;

    
    fetch(api_url, {
        method: "GET",
    })
        .then(response => {
            if (!response.ok) {
                return response.text().then(text => { 
                    throw new Error(`${response.status} ${response.statusText}: ${text}`);
                });
            }
            return response.json();
        })
        .then(data => {
            VendingMachineArray = data;
            GETVendingMachinePaymentId(VendingMachineArray)
            //console.log("Fetched Array:", VendingMachineArray);
        })
        .catch((error) => {
            let troubleshootingSteps = ""; 

            if (error.message.startsWith("Failed to fetch")) {
                troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
            } else if (error.message.startsWith("400 Bad Request")) {
                troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
            } else if (error.message.startsWith("404 Not Found")) {
                troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
            } else if (error.message.startsWith("500 Internal Server Error")) {
                troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
            } else if (error.message.startsWith("SyntaxError")) {
                troubleshootingSteps = "You type invalid data brother need check your codes again boss";
            } else if (error.message.startsWith("TypeError")) {
                troubleshootingSteps = "Type error deh.";
            }
            else {
                troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
            }

            ShowErrorPopup(error.message, troubleshootingSteps);
            
        });
    

}

function LoadVendingItemsId(){

    var VendingMachineItems = []
    var params = new URLSearchParams(location.search);
    var id = params.get("id");
    var api_url = "/Vending_Items/"+id;

    
    fetch(api_url, {
        method: "GET",
    })
        .then(response => {
            if (!response.ok) {
                return response.text().then(text => { 
                    throw new Error(`${response.status} ${response.statusText}: ${text}`);
                });
            }
            return response.json();
        })
        .then(data => {
            VendingMachineItems = data;
            GETVENDINGITEMS(VendingMachineItems)
            //console.log("Fetched Array:", VendingMachineItems);
        })
        .catch((error) => {
            let troubleshootingSteps = ""; 

            if (error.message.startsWith("Failed to fetch")) {
                troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
            } else if (error.message.startsWith("400 Bad Request")) {
                troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
            } else if (error.message.startsWith("404 Not Found")) {
                troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
            } else if (error.message.startsWith("500 Internal Server Error")) {
                troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
            } else if (error.message.startsWith("SyntaxError")) {
                troubleshootingSteps = "You type invalid data brother need check your codes again boss";
            } else if (error.message.startsWith("TypeError")) {
                troubleshootingSteps = "Type error deh.";
            }
            else {
                troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
            }

            ShowErrorPopup(error.message, troubleshootingSteps);
            
        });
    

}

function GETVendingMachinePaymentId(PaymentMachineArray){

    var ItemsList = document.getElementById("DynamicMachinePaymentID");

    var Output = ""

    Output += `

    <h1 class = "Title">Vendor Name: ${PaymentMachineArray[0].vendor_name}</h1>

    <p class = "Payment">Payment Accepted: </p>

    <div class = "Wrap">
    
    
    `
    for (var i =0; i<PaymentMachineArray.length; i++){

        Output += `
        


            <p>${PaymentMachineArray[i].payment_name}</p>

        
        `
    }

    Output += `

    </div>
    
    
    
    `

    

    ItemsList.innerHTML = Output

}

function GETVENDINGITEMS(VendingItemsArray){

    var ItemList = document.getElementById("Vending_Items_ID")

    var Title = document.getElementById("")

    var output = ""

    for (var i = 0; i<VendingItemsArray.length; i++){

        var availabilityText = VendingItemsArray[i].availability === 1 ? "Available" : "Not Available";
        var availabilityClass = VendingItemsArray[i].availability === 1 ? "available" : "not-available";

        output += `

        <div class="Products6">

            <div class = "Image">
                <img src="${VendingItemsArray[i].item_image}" alt="${VendingItemsArray[i].item_name}">
            </div>

            <h1 class="Title">${VendingItemsArray[i].item_name}</h1>

            <p class="Price">
                $${VendingItemsArray[i].item_cost}
            </p>

            <div class="Style">
                <p class="Availability ${availabilityClass}">
                ${availabilityText}
                </p>
            </div>
        </div> 
        `
    }

    ItemList.innerHTML = output
}


function AddItemsData(){

    var formElement = document.getElementById("InsertItemsForm");

    var formdata = new FormData(formElement);

    var ItemsData = Object.fromEntries(formdata.entries());

    var jsonString = JSON.stringify(ItemsData);

    fetch('/Items', {
        method: "POST",
        headers: {
            'Content-Type' : 'application/json'
        },
        body: jsonString,
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then(data => {
        alert("A new Vending Machine have been added!");
        location.href = "ADMIN PAGE - ITEMS.html";
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });

} 

function AddLocationData() {

    
    var formElement = document.getElementById("InsertLocationForm");

    var formdata = new FormData(formElement);

    var ItemsData = Object.fromEntries(formdata.entries());

    var jsonString = JSON.stringify(ItemsData);

    fetch('/Locations', {
        method: "POST",
        headers: {
            'Content-Type' : 'application/json'
        },
        body: jsonString,
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then(data => {
        alert("A New Location have been added!");
        location.href = "ADMIN PAGE - LOCATION.html";
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });

}




function deleteItem() {
    if (itemIdToDelete === null) {
        console.error("No item ID to delete.");
        return;
    }

    const API_URL = "/Items/" + itemIdToDelete;

    fetch(API_URL, {
        method: 'DELETE'
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then(data => {
        alert("Item Successfully Deleted");
        location.href = "ADMIN PAGE - ITEMS.html"; // Reload the page to update the list
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    })

    .finally(() => {
         closeDeleteConfirmation(); 
    });
} 

function EditItems(Button){

    var id = Button.getAttribute("restID")
    location.href = "Update.html?id="+ id
    
}

function Loaditems(){

    var ItemsArray = [];

    var params = new URLSearchParams(location.search);

    var id = params.get("id")

    var API_URL = '/Items/'+id;

    fetch(API_URL, {
        method: "GET"
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then (data => {
        ItemsArray = data
        console.log(ItemsArray);
        SetItemsIntoForm(ItemsArray[0])
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}

function SetItemsIntoForm(Items){

    document.getElementById("ItemName").value = Items.item_name

    document.getElementById("ItemImage").value = Items.item_image

    document.getElementById("Price").value = Items.item_cost

    document.getElementById("Availability").value = Items.availability

    document.getElementById("Quantity").value = Items.item_quantity

}


function UpdateItems() {
    var params = new URLSearchParams(location.search);
    var id = params.get("id");
    var API_URL = "/Items/" + id;

    var formElement = document.getElementById("EditItemsForm");
    var formData = new FormData(formElement);
    var ItemsData = Object.fromEntries(formData.entries());
    var JSONItems = JSON.stringify(ItemsData);

    fetch(API_URL, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSONItems
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then(data => {
        alert("Item updated successfully!");
        location.href = "ADMIN PAGE - ITEMS.html";
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}

/* =============== DASHBOARD STUFF BRUHHHHHHHHHHHHHH =================*/

function LoadCharts(){

    var Charts = [];

    fetch('/Dashboard_Sales', {
        method: "GET",

    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) => {
        Charts = data
        SetChartsIntoForm(Charts)
        console.log(Charts)
       
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}

/* ============================= */

function UpdateCharts() {
    // Collect all input fields
    const updates = [];
    const fieldIdMap = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ];

    fieldIdMap.forEach((month, index) => {
        const inputField = document.getElementById(month);
        if (inputField) {
            updates.push({
                SalesID: index + 1, // Assuming SalesID matches index + 1
                Month: month,
                Revenue: inputField.value, // New revenue value from the form
            });
        }
    });

    // Send updates to the server
    fetch('/Dashboard_Sales', {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
    })
        .then(response => {
            if (!response.ok) {
                return response.text().then(text => { 
                    throw new Error(`${response.status} ${response.statusText}: ${text}`);
                });
            }
            return response.json();
        })
        .then(data => {
            console.log(data.Message);
            alert("Successfully updated records!")
            location.href = "ADMIN PAGE - HOME.html";
        })
        .catch((error) => {
            let troubleshootingSteps = ""; 

            if (error.message.startsWith("Failed to fetch")) {
                troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
            } else if (error.message.startsWith("400 Bad Request")) {
                troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
            } else if (error.message.startsWith("404 Not Found")) {
                troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
            } else if (error.message.startsWith("500 Internal Server Error")) {
                troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
            } else if (error.message.startsWith("SyntaxError")) {
                troubleshootingSteps = "You type invalid data brother need check your codes again boss";
            } else if (error.message.startsWith("TypeError")) {
                troubleshootingSteps = "Type error deh.";
            }
            else {
                troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
            }

            ShowErrorPopup(error.message, troubleshootingSteps);
            
        });
}



/* ====================== */
function SetChartsIntoForm(Chart_Array) {
   
    Chart_Array.forEach((chart) => {
        const month = chart.Month; 
        const revenue = chart.Revenue;

        const fieldIdMap = {
            January: "January",
            February: "February",
            March: "March",
            April: "April",
            May: "May",
            June: "June",
            July: "July",
            August: "August",
            September: "September",
            October: "October",
            November: "November",
            December: "December",
        };

        if (fieldIdMap[month]) {
            document.getElementById(fieldIdMap[month]).value = revenue;
        }
    });
}


function LoadDashboardMachines(){

    var MachinesArray = [];

    fetch('/Dashboard_Vendings', {
        method: "GET",

    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) => {
        MachinesArray = data
        DashboardMachines(MachinesArray)
        console.log(MachinesArray)
       
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}

function LoadDashboardItems(){
    
    var ItemsArray = [];
    fetch('/Dashboard_Items', {
        method: "GET",
    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) => {
        ItemsArray = data
        DashboardItems(ItemsArray)
        console.log(ItemsArray)
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
    
}

function LoadDataLocationDashboard() {
    var Location_Array = [];
    fetch('/Dashboard_Locations', {
        method: "GET",
    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) => {
        Location_Array = data
        DashboardLocations(Location_Array) 
        console.log(Location_Array)
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}

function DashboardMachines(Machine_Array) {

    var ItemsList = document.getElementById("Content");

    var Output = "";

    for (var i = 0; i < Machine_Array.length; i++) {

        Output += `

        
        <div class = "BRUH">${Machine_Array[i].status_name} : ${Machine_Array[i].machine_count}</div>

        `;
    }

    ItemsList.innerHTML = Output;
}

function DashboardItems(Item_Array) {
    var ItemsList = document.getElementById("Content2");
    var Output = "";

    for (var i = 0; i < Item_Array.length; i++) {
        // Determine the CSS class based on the status
        let colorClass = Item_Array[i].status === "Available" ? "blue-text" : "red-text";

        Output += `
        <div class="BRUH2">
            <p class="Header ${colorClass}">${Item_Array[i].status}</p>
            <p class="Count">---> ${Item_Array[i].count}</p>
        </div>
        `;

    }

    ItemsList.innerHTML = Output;
}

function DashboardLocations(LocationArray) {

    var ItemsList = document.getElementById("Content3");

    var Output = "";

    for (var i = 0; i < LocationArray.length; i++) {

        Output += `

        
        <div class = "BRUH3">${LocationArray[i].school_name} : ${LocationArray[i].count}</div>

        `;
    }

    ItemsList.innerHTML = Output;
}


/* ============================== */

function PieChart(Data, Type) {
    const ctx = document.getElementById('myChart').getContext('2d');

    new Chart(ctx, {
        type: Type,
        data: {
            labels: Data.map(row => row.payment_name), // Correctly map payment names for the pie chart labels
            datasets: [{
                label: "Popularity of Payment Methods", // Single label for the dataset
                data: Data.map(row => row.Popularity), // Map Popularity values for the dataset
                borderWidth: 1,
                backgroundColor: [
                    'rgba(41,155,99,1)',
                    'rgba(54,162,235,1)',
                    'rgba(255,206,86,1)',
                    'rgba(120,46,139,1)'
                ],
                borderColor: [
                    'rgb(75, 106, 91)',
                    'rgba(54,162,235,1)',
                    'rgba(255,206,86,1)',
                    'rgba(120,46,139,1)'
                ],
            }]
        },
        options: {
            responsive: true,
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.raw || 0;
                            return `${label}: ${value}`;
                        }
                    }
                }
            }
        }
    });
}

function LineChart(Data, Type) {

    const ctx = document.getElementById('myChart2').getContext('2d');

    new Chart(ctx, {
        type: Type,
        data: {
            labels: Data.map(row => row.Month), 
            datasets: [{
                label: "Revenue in $", 
                data: Data.map(row => row.Revenue), 
                borderWidth: 1,
                backgroundColor: [
                    '#45cc2d',
                ],
                borderColor: [
                    '#45cc2d',
                ],
                borderWidth: 3
            }]
        },
        options: {
            responsive: true
        }
    });
}


/* =================REMINDER====================== */

function LoadReminder(){
    
    var ReminderArray = [];

    fetch('/Reminder', {
        method: "GET",
    })
    .then ((response) => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then((data) =>  {
        ReminderArray = data
        GetRemindersData(ReminderArray)

    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });
}


function AddRemindersData() {

    
    var formElement = document.getElementById("InsertReminderForm");

    var formdata = new FormData(formElement);

    var ItemsData = Object.fromEntries(formdata.entries());

    var jsonString = JSON.stringify(ItemsData);

    fetch('/Reminder', {
        method: "POST",
        headers: {
            'Content-Type' : 'application/json'
        },
        body: jsonString,
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then(data => {
        alert("A New Reminder have been added!");
        location.href = "ADMIN PAGE - REMINDER.html";
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    });

}


function DeleteData(buttonElement){
    var id = buttonElement.getAttribute("restID");
    var api_url = "/Reminder/"+ id;


    fetch (api_url,{
        method:"DELETE"
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => { 
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then(data => {
        alert("Reminder Successfully Deleted, hope you accomplished it HEHEH");
        location.href = "ADMIN PAGE - REMINDER.html"; // Reload the page to update the list
    })
    .catch((error) => {
        let troubleshootingSteps = ""; 

        if (error.message.startsWith("Failed to fetch")) {
            troubleshootingSteps = "Check network connection and the server address usally is because never put 127.0.0.1";
        } else if (error.message.startsWith("400 Bad Request")) {
            troubleshootingSteps = "This request was wrong brother, Check your method maybe is something to do with that";
        } else if (error.message.startsWith("404 Not Found")) {
            troubleshootingSteps = "The request cannot find in the server maybe the fetch API route you included is wrong, need check boss";
        } else if (error.message.startsWith("500 Internal Server Error")) {
            troubleshootingSteps = "Error happen on server bro, maybe your API route in server.js got some issues, need go check boss";
        } else if (error.message.startsWith("SyntaxError")) {
            troubleshootingSteps = "You type invalid data brother need check your codes again boss";
        } else if (error.message.startsWith("TypeError")) {
            troubleshootingSteps = "Type error deh.";
        }
        else {
            troubleshootingSteps = "An unexpected error occur, I think need check your console brother HEHEH";
        }

        ShowErrorPopup(error.message, troubleshootingSteps);
        
    })
}

  function GetRemindersData(Reminder_Array) {
    var ItemsList = document.getElementById("DynamicReminderData");
    var output = "";

    for (var i = 0; i < Reminder_Array.length; i++) {
        var priorityClass = `priority-${Reminder_Array[i].Reminder_Priority.replace(/ /g, '-')}`;
        let completeButton = ""; 

        if (Reminder_Array[i].Reminder_Status !== "Completed") { 
            completeButton = `
                <button onclick="UpdateReminderStatus('${Reminder_Array[i].Reminder_id}', this)">
                    <img class="Action complete-icon" src="accept.png" alt="Complete">
                </button>
            `;
        }

        output += `
            <tr>
                <td>${Reminder_Array[i].Reminder_Name}</td>
                <td>${Reminder_Array[i].Reminder_Description}</td>
                <td><span class="${priorityClass}">${Reminder_Array[i].Reminder_Priority}</span></td>
                <td>${Reminder_Array[i].Reminder_Status}</td>
                <td>
                    <button onclick="DeleteData(this)" restID='${Reminder_Array[i].Reminder_id}'>
                        <img class="Action" src="Out of Order.png" alt="Out of Order">
                    </button>
                    ${completeButton}
                </td>
            </tr>
        `;
    }

    ItemsList.innerHTML = output;
}


function UpdateReminderStatus(reminderId, buttonElement) {
    const api_url = `/Reminder/${reminderId}`;
    const updatedStatus = { Reminder_Status: "Completed" };

    fetch(api_url, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedStatus),
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => {
                throw new Error(`${response.status} ${response.statusText}: ${text}`);
            });
        }
        return response.json();
    })
    .then(data => {

        buttonElement.remove();
        location.href = "ADMIN PAGE - REMINDER.html"
        alert("CONGRATS BROTHERRRRRRR");
    })
    .catch(error => {
        let troubleshootingSteps = "";
  
        if (error.message.startsWith("Failed to fetch")) {
          troubleshootingSteps = "Check your network connection and server address.";
        } else if (error.message.startsWith("400 Bad Request")) {
          troubleshootingSteps = "Check your API request method and payload.";
        } else if (error.message.startsWith("404 Not Found")) {
          troubleshootingSteps = "Verify your API endpoint.";
        } else if (error.message.startsWith("500 Internal Server Error")) {
          troubleshootingSteps = "There might be an issue on the server.";
        } else {
          troubleshootingSteps = "An unexpected error occurred.";
        }
  
        ShowErrorPopup(error.message, troubleshootingSteps);
      });
}









