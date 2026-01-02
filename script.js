// ------------ REGISTER USER ------------
function registerUser() {
    let data = {
        fullname: document.getElementById("fullname").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
        document.getElementById("res").innerText = result.msg;
    });
}

// ------------ LOGIN USER ------------
function loginUser() {
    let data = {
        email: document.getElementById("loginEmail").value,
        password: document.getElementById("loginPassword").value
    };

    fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(result => {
        document.getElementById("loginRes").innerText = result.msg;

        if (result.token) {
            localStorage.setItem("authToken", result.token);
        }
    });
}
