'use strict';
// Local Storage
function saveToLocalStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getFromLocalStorage(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
        console.error("Error parsing localStorage item:", key, e);
        return [];
    }
}

// Function for showing a specific section and hiding others
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.display = 'none';
    });

    document.getElementById(sectionId + 'Section').style.display = 'block';

    //Showing dropdown when Add Message or Add Contact is shown
    if (sectionId === 'addMessage') {
        populateLibraryDropdown();
    } else if (sectionId === 'addContact') {
        populateGroupDropdown();
    }
}

// Function for rendering Home page
function renderHome() {
    renderLibraries();
    renderGroups();
 
    document.getElementById('messageHeader').style.display = 'block';
    document.getElementById('messageList').style.display = 'none';
    document.getElementById('contactHeader').style.display = 'block';
    document.getElementById('contactList').style.display = 'none';
    
}

// Function Adding Libraries 
function addLibrary() {
    const name = document.getElementById('libInput').value.trim();
    const libError = document.getElementById('libError');
    if (!name) {
        libError.textContent = 'Library name cannot be blank';
        return;
    } else {
        libError.textContent = '';
    }
    const libs = getFromLocalStorage('libraries');
    libs.push(name);
    saveToLocalStorage('libraries', libs);
    alert('Library added successfully!');
    showSection('home'); 
    renderHome();
}

// Function for Adding Groups
function addGroup() {
    const name = document.getElementById('groupInput').value.trim();
    const groupError = document.getElementById('groupError');
    if (!name) {
        groupError.textContent = 'Group name cannot be blank';
        return;
    } else {
        groupError.textContent = '';
    }
    const groups = getFromLocalStorage('groups');
    groups.push(name);
    saveToLocalStorage('groups', groups);
    alert('Group added successfully!');
    showSection('home'); 
    renderHome();
}

// Function for rendering the libraries list
function renderLibraries() {
    const libs = getFromLocalStorage('libraries');
    const list = document.getElementById('libraryList');
    if (list) {
        list.innerHTML = '';
        libs.forEach(lib => {
            const li = document.createElement('li');
            li.textContent = lib;
            li.onclick = () => showMessages(lib);
            list.appendChild(li);
        });
    }
}

// Function for rendering the groups list
function renderGroups() {
    const groups = getFromLocalStorage('groups');
    const list = document.getElementById('groupList');
    if (list) {
        list.innerHTML = '';
        groups.forEach(g => {
            const li = document.createElement('li');
            li.textContent = g;
            li.onclick = () => showContacts(g);
            list.appendChild(li);
        });
    }
}


// Validation functions for SMS Form
function validateName() {
    const name = document.getElementById('smsName').value.trim();
    const nameError = document.getElementById('nameError');
    if (name === '') {
        nameError.textContent = 'Name cannot be blank';
        return false;
    } else {
        nameError.textContent = '';
        return true;
    }
}

function validateMobile() {
    const mobile = document.getElementById('smsMobile').value.trim();
    const mobileError = document.getElementById('mobileError');
    if (mobile === '') {
        mobileError.textContent = 'Mobile number cannot be blank';
        return false;
    } else if (!/^\d{10}$/.test(mobile)) {
        mobileError.textContent = 'Mobile number must be 10 digits';
        return false;
    } else {
        mobileError.textContent = '';
        return true;
    }
}

function validateEmail() {
    const email = document.getElementById('smsEmail').value.trim();
    const emailError = document.getElementById('emailError');
    if (email === '') {
        emailError.textContent = 'Email cannot be blank';
        return false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = 'Invalid email format';
        return false;
    } else {
        emailError.textContent = '';
        return true;
    }
}

function validateMessage() {
    const message = document.getElementById('smsMessage').value.trim();
    const messageError = document.getElementById('messageError');
    if (message === '') {
        messageError.textContent = 'Message cannot be blank';
        return false;
    } else {
        messageError.textContent = '';
        return true;
    }
}

// Main function to send SMS with validation
function sendSMS() {
    // Performing validation checks
    const isNameValid = validateName();
    const isMobileValid = validateMobile();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    // If any validation fails then the process stops
    if (!isNameValid || !isMobileValid || !isEmailValid || !isMessageValid) {
        return;
    }

    // If all validations pass, proceed to send the SMS
    const name = document.getElementById('smsName').value;
    const mobile = document.getElementById('smsMobile').value;
    const email = document.getElementById('smsEmail').value;
    const message = document.getElementById('smsMessage').value;

    alert(`SMS Sent To: ${name}\nMobile: ${mobile}\nEmail: ${email}\nMessage: ${message}`);
}

// Function to populate the library dropdown
function populateLibraryDropdown() {
    const libs = getFromLocalStorage('libraries');
    const dropdown = document.getElementById('msgLibrary');
    dropdown.innerHTML = ''; // Clear existing options
    libs.forEach(lib => {
        const option = document.createElement('option');
        option.value = lib;
        option.text = lib;
        dropdown.add(option);
    });
}

// Function to populate the group dropdown
function populateGroupDropdown() {
    const groups = getFromLocalStorage('groups');
    const dropdown = document.getElementById('contactGroup');
    dropdown.innerHTML = ''; // Clear existing options
    groups.forEach(group => {
        const option = document.createElement('option');
        option.value = group;
        option.text = group;
        dropdown.add(option);
    });
}



// Add Message function
function addMessage() {
    const library = document.getElementById('msgLibrary').value;
    const message = document.getElementById('msgText').value.trim();
    const messageError = document.getElementById('messageError');

    if (!message) {
        messageError.textContent = 'Message cannot be blank';
        return;
    } else {
        messageError.textContent = '';
    }

    const messages = getFromLocalStorage('messages');
    messages.push({
        library,
        message
    });
    saveToLocalStorage('messages', messages);
    alert('Message added successfully!');
    showSection('home'); // Redirect to home page
    renderHome();
}

// Validation functions for Add Contact
function validateNameContact() {
    const name = document.getElementById('contactName').value.trim();
    const nameError = document.getElementById('nameErrorContact');
    if (name === '') {
        nameError.textContent = 'Name cannot be blank';
        return false;
    } else {
        nameError.textContent = '';
        return true;
    }
}

function validateMobileContact() {
    const mobile = document.getElementById('contactMobile').value.trim();
    const mobileError = document.getElementById('mobileErrorContact');
    if (mobile === '') {
        mobileError.textContent = 'Mobile number cannot be blank';
        return false;
    } else if (!/^\d{10}$/.test(mobile)) {
        mobileError.textContent = 'Mobile number must be 10 digits';
        return false;
    } else {
        mobileError.textContent = '';
        return true;
    }
}

function validateEmailContact() {
    const email = document.getElementById('contactEmail').value.trim();
    const emailError = document.getElementById('emailErrorContact');
    if (email === '') {
        emailError.textContent = 'Email cannot be blank';
        return false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.textContent = 'Invalid email format';
        return false;
    } else {
        emailError.textContent = '';
        return true;
    }
}

// Add Contact function
function addContact() {
    const group = document.getElementById('contactGroup').value;
    const nameValid = validateNameContact();
    const mobileValid = validateMobileContact();
    const emailValid = validateEmailContact();

    if (!nameValid || !mobileValid || !emailValid) {
        return;
    }

    const name = document.getElementById('contactName').value.trim();
    const mobile = document.getElementById('contactMobile').value.trim();
    const email = document.getElementById('contactEmail').value.trim();

    const contacts = getFromLocalStorage('contacts');
    contacts.push({
        group,
        name,
        mobile,
        email
    });
    saveToLocalStorage('contacts', contacts);
    alert('Contact added successfully!');
    showSection('home'); // Redirect to home page
    renderHome();
}

// Function for showing messages for a specific library
function showMessages(libName) {
    const allMessages = JSON.parse(localStorage.getItem('messages')) || [];
    const list = document.getElementById('messageList');
    const header = document.getElementById('messageHeader');

// Step 1: Getting only messages that belong to the selected library
let messages = [];
for (let i = 0; i < allMessages.length; i++) {
    if (allMessages[i].library === libName) {
        messages.push(allMessages[i]);
        // console.log(allMessages[i]);
        
    }
}

// Step 2: Clear the existing message list on the screen
list.innerHTML = '';

// Step 3: Go through each message and add it to the list
for (let i = 0; i < messages.length; i++) {
    let li = document.createElement('li'); // Creating a new element <li>
    li.textContent = messages[i].message;  // Putting the text inside <li>

    // When the message is clicked, it should be copied to the input box
    li.onclick = function () {
        document.getElementById('smsMessage').value = messages[i].message;
    };

    list.appendChild(li); // Add <li> to the list
    }

    // Show message section
    header.style.display = 'block';
    list.style.display = 'block';

}

// Function for showing contacts for a specific group

function showContacts(groupName){
    const contacts = getFromLocalStorage('contacts').filter(c=> c.group === groupName);
    const list = document.getElementById('contactList');
    const header = document.getElementById('contactHeader');
    if (list){
        list.innerHTML = '';
        contacts.forEach(c=> {
            // console.log(c);
            const li = document.createElement('li');
            li.textContent = c.name;
            li.onclick = () => {
                document.getElementById('smsName').value = c.name;
                document.getElementById('smsMobile').value = c.mobile;
                document.getElementById('smsEmail').value = c.email;
            }
            list.appendChild(li);
        });
        // Showing Contacts
        header.style.display = 'block';
        list.style.display='block';
    }

}