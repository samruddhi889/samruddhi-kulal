const express = require("express");

const app = express();

app.use(express.json());


// DONOR DATA

let donors = [
    {
        id: 1,
        name: "Rahul",
        bloodGroup: "O+",
        contact: "9876543210",
        location: "Bangalore"
    },

    {
        id: 2,
        name: "Priya",
        bloodGroup: "A+",
        contact: "9876543211",
        location: "Mysore"
    }
];


// EMERGENCY REQUEST DATA

let requests = [
    {
        id: 1,
        patient: "Ananya",
        bloodGroup: "O+",
        quantity: 2,
        hospital: "City Hospital",
        location: "Bangalore",
        status: "Pending"
    }
];


// HOME PAGE

app.get("/", function(req, res) {

    res.send("Blood Donor Finder Server is Running");

});


// GET ALL DONORS

app.get("/api/donors", function(req, res) {

    res.json(donors);

});


// ADD DONOR

app.post("/api/donors", function(req, res) {

    const name = req.body.name;
    const bloodGroup = req.body.bloodGroup;
    const contact = req.body.contact;
    const location = req.body.location;


    if (!name || !bloodGroup || !contact || !location) {

        return res.status(400).json({
            message: "Please fill all donor details"
        });

    }


    const donor = {

        id: donors.length + 1,

        name: name,

        bloodGroup: bloodGroup,

        contact: contact,

        location: location

    };


    donors.push(donor);


    res.status(201).json({

        message: "Donor registered successfully",

        donor: donor

    });

});


// SEARCH DONOR BY BLOOD GROUP

app.get("/api/search/:bloodGroup", function(req, res) {

    const bloodGroup = req.params.bloodGroup;


    const result = donors.filter(function(donor) {

        return donor.bloodGroup === bloodGroup;

    });


    res.json(result);

});


// GET ALL EMERGENCY REQUESTS

app.get("/api/requests", function(req, res) {

    res.json(requests);

});


// CREATE EMERGENCY REQUEST

app.post("/api/requests", function(req, res) {

    const patient = req.body.patient;
    const bloodGroup = req.body.bloodGroup;
    const quantity = req.body.quantity;
    const hospital = req.body.hospital;
    const location = req.body.location;


    if (
        !patient ||
        !bloodGroup ||
        !quantity ||
        !hospital ||
        !location
    ) {

        return res.status(400).json({

            message: "Please fill all emergency details"

        });

    }


    const request = {

        id: requests.length + 1,

        patient: patient,

        bloodGroup: bloodGroup,

        quantity: quantity,

        hospital: hospital,

        location: location,

        status: "Pending"

    };


    requests.push(request);


    res.status(201).json({

        message: "Emergency request created successfully",

        request: request

    });

});


// UPDATE REQUEST STATUS

app.put("/api/requests/:id", function(req, res) {

    const id = parseInt(req.params.id);


    const request = requests.find(function(item) {

        return item.id === id;

    });


    if (!request) {

        return res.status(404).json({

            message: "Request not found"

        });

    }


    request.status = req.body.status;


    res.json({

        message: "Request status updated",

        request: request

    });

});


// DELETE DONOR

app.delete("/api/donors/:id", function(req, res) {

    const id = parseInt(req.params.id);


    const donor = donors.find(function(item) {

        return item.id === id;

    });


    if (!donor) {

        return res.status(404).json({

            message: "Donor not found"

        });

    }


    donors = donors.filter(function(item) {

        return item.id !== id;

    });


    res.json({

        message: "Donor deleted successfully"

    });

});


// ================= FRONTEND JAVASCRIPT =================

// REGISTER DONOR

document.getElementById("donorForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document.getElementById("name").value;

        const bloodGroup =
            document.getElementById("bloodGroup").value;

        const contact =
            document.getElementById("contact").value;

        const location =
            document.getElementById("location").value;


        fetch("/api/donors", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                name: name,

                bloodGroup: bloodGroup,

                contact: contact,

                location: location

            })

        })

        .then(function(response) {

            return response.json();

        })

        .then(function(data) {

            document.getElementById("message").innerText =
                data.message;

        });

    }
);


// SHOW ALL DONORS

function showDonors() {

    fetch("/api/donors")

    .then(function(response) {

        return response.json();

    })

    .then(function(data) {

        displayDonors(data);

    });

}


// SEARCH DONOR

function searchDonor() {

    const blood =
        document.getElementById("searchBlood").value;


    if (blood === "") {

        document.getElementById("message").innerText =
            "Please select a blood group";

        return;

    }


    fetch("/api/search/" + blood)

    .then(function(response) {

        return response.json();

    })

    .then(function(data) {

        displayDonors(data);

    });

}


// DISPLAY DONORS

function displayDonors(data) {

    let output = "";


    if (data.length === 0) {

        output = "<p>No donors found.</p>";

    }


    for (let i = 0; i < data.length; i++) {

        output += `

        <div class="donor">

            <b>Name:</b> ${data[i].name}<br>

            <b>Blood Group:</b> ${data[i].bloodGroup}<br>

            <b>Contact:</b> ${data[i].contact}<br>

            <b>Location:</b> ${data[i].location}

        </div>

        `;

    }


    document.getElementById("donorList").innerHTML =
        output;

}


// CREATE EMERGENCY REQUEST

document.getElementById("requestForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const patient =
            document.getElementById("patient").value;

        const bloodGroup =
            document.getElementById("requestBlood").value;

        const quantity =
            document.getElementById("quantity").value;

        const hospital =
            document.getElementById("hospital").value;

        const location =
            document.getElementById("requestLocation").value;


        fetch("/api/requests", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                patient: patient,

                bloodGroup: bloodGroup,

                quantity: quantity,

                hospital: hospital,

                location: location

            })

        })

        .then(function(response) {

            return response.json();

        })

        .then(function(data) {

            document.getElementById("message").innerText =
                data.message;

        });

    }
);


// SHOW EMERGENCY REQUESTS

function showRequests() {

    fetch("/api/requests")

    .then(function(response) {

        return response.json();

    })

    .then(function(data) {

        let output = "";


        for (let i = 0; i < data.length; i++) {

            output += `

            <div class="request">

                <b>Patient:</b> ${data[i].patient}<br>

                <b>Blood Group:</b> ${data[i].bloodGroup}<br>

                <b>Quantity:</b> ${data[i].quantity}<br>

                <b>Hospital:</b> ${data[i].hospital}<br>

                <b>Location:</b> ${data[i].location}<br>

                <b>Status:</b> ${data[i].status}

            </div>

            `;

        }


        document.getElementById("requestList").innerHTML =
            output;

    });

}


// START SERVER

app.listen(3000, function() {

    console.log(
        "Server running at localhost:3000"
    );

});