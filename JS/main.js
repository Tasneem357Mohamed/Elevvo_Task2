const form = document.querySelector('#contact-form');
const parentDiv = document.querySelector(".child-2");
const title = document.querySelector(".child-2 .title");

let Messages = [];
let iD = 0;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener('submit', (e) => {

    e.preventDefault();
    const existingError = parentDiv.querySelector(".error-message");
    if (existingError) {
        existingError.remove();
    }
    const firstName = document.querySelector(".first-name").value.trim();
    const lastName = document.querySelector(".last-name").value.trim();
    const email = document.querySelector(".email-input").value.trim();
    const subject = document.getElementById("select-list").value.trim();
    const message = document.querySelector(".message-content").value.trim();
    if(firstName === "" || lastName === "" || email === "" || subject === "" || message === "")
    {
        const errorMessage = document.createElement("p");
        errorMessage.classList.add("error-message");
        errorMessage.textContent = "Please fill in all the required fields.";
        parentDiv.insertBefore(errorMessage, form);
        return;
    }
    if(!emailPattern.test(email))
    {
        const errorMessage = document.createElement("p");
        errorMessage.classList.add("error-message");
        errorMessage.textContent = "Email Format is Invalid !!!";
        parentDiv.insertBefore(errorMessage, form);
        return;
    }
    const message_obj = {
        id: iD,
        first_name: firstName,
        last_name: lastName,
        Email: email,
        Subject: subject,
        message: message
    };
    Messages.push(message_obj);
    localStorage.setItem('Messages', JSON.stringify(Messages));
    iD += 1;
    alert("Your message is sent successfully, and we will review it soon.")
    form.reset();
});
