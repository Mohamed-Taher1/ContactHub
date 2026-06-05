var contactNameInput = document.getElementById('contactName');
var contactPhoneInput = document.getElementById('contactPhone');
var contactEmailInput = document.getElementById('contactEmail');
var contactAddressInput = document.getElementById('contactAddress');
var contactGroupInput = document.getElementById('contactGroup');
var contactNotesInput = document.getElementById('contactNotes');
var contactPhotoInput = document.getElementById('contactPhoto');
var favoriteCheck = document.getElementById('favoriteCheck');
var emergencyCheck = document.getElementById('emergencyCheck');
var contactsContainer = document.getElementById('contactsContainer');
var saveContactBtn = document.getElementById('saveContactBtn');
var searchContactInput = document.getElementById('searchContactInput');
var nameError = document.getElementById('nameError');
var phoneError = document.getElementById('phoneError');
var emailError = document.getElementById('emailError');
var totalCount = document.getElementById('totalCount');
var favoriteCount = document.getElementById('favoriteCount');
var emergencyCount = document.getElementById('emergencyCount');
var favoritesContainer = document.getElementById('favoritesContainer');
var emergencyContainer = document.getElementById('emergencyContainer');
var currentIndex;



function openForm() {
    document.getElementById('formLayer').style.display = 'flex';
}

function closeForm() {
    document.getElementById('formLayer').style.display = 'none';
}

var contactList = JSON.parse(localStorage.getItem("contactList")) || [] ;
displayContactList();

function addContact() {

    if (
        validateAllInputs(contactNameInput) == false ||
        validateAllInputs(contactPhoneInput) == false ||
        validateAllInputs(contactEmailInput) == false
    ) {
        return;
    }

    var contactPhoto;

    if (contactPhotoInput.files[0]) {
        contactPhoto = contactPhotoInput.files[0].name;
    } else {
        contactPhoto = 'avatar-2.jpg';
    }

    var contact = {
        name: contactNameInput.value,
        phone: contactPhoneInput.value,
        email: contactEmailInput.value,
        address: contactAddressInput.value,
        group: contactGroupInput.value,
        notes: contactNotesInput.value,
        photo: contactPhoto,
        favorite: favoriteCheck.checked,
        emergency: emergencyCheck.checked
    }

    contactList.push(contact);

    localStorage.setItem('contactList', JSON.stringify(contactList))

    displayContactList();

    clearInputs();
    closeForm();

    Swal.fire({
    icon: 'success',
    title: 'Contact Added!',
    text: 'The contact has been added successfully.',
    timer: 1500,
    showConfirmButton: false
});

}


function clearInputs () {
    contactNameInput.value = null ;
 contactPhoneInput.value = null ;
 contactEmailInput.value = null ;
 contactAddressInput.value = null ;
 contactGroupInput.value = null ;
 contactNotesInput.value = null ;
 contactPhotoInput.value = null ;
 favoriteCheck.checked = false ;
 emergencyCheck.checked = false ;

 contactNameInput.classList.remove('is-valid', 'is-invalid');
    contactPhoneInput.classList.remove('is-valid', 'is-invalid');
    contactEmailInput.classList.remove('is-valid', 'is-invalid');

    nameError.classList.add('d-none');
    phoneError.classList.add('d-none');
    emailError.classList.add('d-none');

}

function validateAllInputs(element) {
    var regex = {
        contactName: /^[a-zA-Z ]{2,50}$/,
        contactPhone: /^(010|011|012|015)[0-9]{8}$/,
        contactEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    };

    var errorMessages = {
        contactName: nameError,
        contactPhone: phoneError,
        contactEmail: emailError
    };

    var id = element.id;
    var value = element.value;

    if (id == 'contactEmail' && value == '') {
        element.classList.remove('is-invalid');
        element.classList.remove('is-valid');
        errorMessages[id].classList.add('d-none');
        return true;
    }

    if (regex[id].test(value) == true) {
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        errorMessages[id].classList.add('d-none');
        return true;
    } else {
        element.classList.add('is-invalid');
        element.classList.remove('is-valid');
        errorMessages[id].classList.remove('d-none');
        return false;
    }
}



function displayContact(index) {

    var contactCardMarkup = '';
    var favBadge = '';
    var emergencyBadge = '';
    var emergencyTag = '';

    if (contactList[index].favorite == true) {
        favBadge = `
            <span class="contact-badge fav-badge d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-star"></i>
            </span>
        `;
    }

    if (contactList[index].emergency == true) {
        emergencyBadge = `
            <span class="contact-badge emergency-badge d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-heart-pulse"></i>
            </span>
        `;

        emergencyTag = `
            <span class="tag emergency-tag">
                <i class="fa-solid fa-heart-pulse me-1"></i>
                Emergency
            </span>
        `;
    }

     contactCardMarkup = `
        <div class="col-12 col-md-6">
            <div class="contact-card bg-white rounded-4 overflow-hidden">
                <div class="contact-body p-4">
                    <div class="d-flex gap-3 mb-3">
                        <div class="contact-img position-relative">
                            <img
                                src="images/${contactList[index].photo}"
                                alt="contact img"
                                class="rounded-3"
                            />

                            ${favBadge}
                            ${emergencyBadge}
                        </div>

                        <div>
                            <h3 class="h5 fw-bold mb-1">${contactList[index].name}</h3>

                            <div class="d-flex align-items-center gap-2 text-muted">
                                <span class="mini-icon phone-mini d-flex justify-content-center align-items-center">
                                    <i class="fa-solid fa-phone"></i>
                                </span>
                                <span>${contactList[index].phone}</span>
                            </div>
                        </div>
                    </div>

                    <div class="contact-info d-flex align-items-center gap-2 mb-3">
                        <span class="mini-icon mail-mini d-flex justify-content-center align-items-center">
                            <i class="fa-solid fa-envelope"></i>
                        </span>
                        <span class="text-muted">${contactList[index].email}</span>
                    </div>

                    <div class="contact-info d-flex align-items-center gap-2 mb-3">
                        <span class="mini-icon location-mini d-flex justify-content-center align-items-center">
                            <i class="fa-solid fa-location-dot"></i>
                        </span>
                        <span class="text-muted">${contactList[index].address}</span>
                    </div>

                    <div class="contact-tags d-flex gap-2">
                        <span class="tag group-tag">${contactList[index].group}</span>
                        ${emergencyTag}
                    </div>
                </div>

                <div class="contact-actions border-top d-flex justify-content-between align-items-center p-3">
                    <div class="d-flex gap-2">
                        <a href="tel:${contactList[index].phone}" class="action-btn call-btn border-0 d-flex justify-content-center align-items-center text-decoration-none">
                            <i class="fa-solid fa-phone"></i>
                        </a>

                        <a href="mailto:${contactList[index].email}" class="action-btn message-btn border-0 d-flex justify-content-center align-items-center text-decoration-none">
                            <i class="fa-solid fa-envelope"></i>
                        </a>
                    </div>

                    <div class="d-flex gap-2">
                        <button onclick="toggleFavorite(${index})" class="action-btn star-btn border-0">
    <i class="fa-solid fa-star"></i>
</button>

                        <button onclick="toggleEmergency(${index})" class="action-btn heart-btn border-0">
    <i class="fa-solid fa-heart-pulse"></i>
</button>

                        <button onclick="editContact(${index})" class="action-btn edit-btn border-0">
                            <i class="fa-solid fa-pen"></i>
                        </button>

                        <button onclick="deleteContact(${index})" class="action-btn delete-btn border-0">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    contactsContainer.innerHTML += contactCardMarkup;
}

function displayContactList() {

     contactsContainer.innerHTML = '';

    for (var i = 0; i < contactList.length; i++) {
        displayContact(i);
    }

      updateStats();
    displaySideLists();
}

function updateStats() {
    var favCounter = 0;
    var emergencyCounter = 0;

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].favorite == true) {
            favCounter++;
        }

        if (contactList[i].emergency == true) {
            emergencyCounter++;
        }
    }

    totalCount.innerHTML = contactList.length;
    favoriteCount.innerHTML = favCounter;
    emergencyCount.innerHTML = emergencyCounter;
}

function displaySideLists() {
    var favMarkup = '';
    var emergencyMarkup = '';

    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].favorite == true) {
            favMarkup += `
                <div class="side-contact rounded-3 d-flex justify-content-between align-items-center p-3 mb-3">
                    <div class="d-flex align-items-center gap-3">
                        <img src="images/${contactList[i].photo}" alt="contact img" class="side-img rounded-3">

                        <div>
                            <h4 class="h6 fw-bold mb-0">${contactList[i].name}</h4>
                            <span class="text-muted">${contactList[i].phone}</span>
                        </div>
                    </div>

                    <a href="tel:${contactList[i].phone}" class="side-btn fav-call border-0 d-flex justify-content-center align-items-center text-decoration-none">
                        <i class="fa-solid fa-phone"></i>
                    </a>
                </div>
            `;
        }

        if (contactList[i].emergency == true) {
            emergencyMarkup += `
                <div class="side-contact rounded-3 d-flex justify-content-between align-items-center p-3 mb-3">
                    <div class="d-flex align-items-center gap-3">
                        <img src="images/${contactList[i].photo}" alt="contact img" class="side-img rounded-3">

                        <div>
                            <h4 class="h6 fw-bold mb-0">${contactList[i].name}</h4>
                            <span class="text-muted">${contactList[i].phone}</span>
                        </div>
                    </div>

                    <a href="tel:${contactList[i].phone}" class="side-btn emergency-call border-0 d-flex justify-content-center align-items-center text-decoration-none">
                        <i class="fa-solid fa-phone"></i>
                    </a>
                </div>
            `;
        }
    }

    favoritesContainer.innerHTML = favMarkup;
    emergencyContainer.innerHTML = emergencyMarkup;
}

function toggleFavorite(index) {
    contactList[index].favorite = !contactList[index].favorite;

    localStorage.setItem('contactList', JSON.stringify(contactList));

    displayContactList();
}

function toggleEmergency(index) {
    contactList[index].emergency = !contactList[index].emergency;

    localStorage.setItem('contactList', JSON.stringify(contactList));

    displayContactList();
}


 function deleteContact(index) {
    Swal.fire({
        title: 'Delete Contact?',
        text: 'Are you sure you want to delete this contact?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Delete',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#DC2626',
        cancelButtonColor: '#6B7280'
    }).then(function (result) {
        if (result.isConfirmed) {
            contactList.splice(index, 1);

            localStorage.setItem('contactList', JSON.stringify(contactList));

            displayContactList();

            Swal.fire({
                icon: 'success',
                title: 'Deleted!',
                text: 'Contact has been deleted.',
                timer: 1200,
                showConfirmButton: false
            });
        }
    });
}



function editContact(index) {
    currentIndex = index;

    contactNameInput.value = contactList[index].name;
    contactPhoneInput.value = contactList[index].phone;
    contactEmailInput.value = contactList[index].email;
    contactAddressInput.value = contactList[index].address;
    contactGroupInput.value = contactList[index].group;
    contactNotesInput.value = contactList[index].notes;
    favoriteCheck.checked = contactList[index].favorite;
    emergencyCheck.checked = contactList[index].emergency;

    saveContactBtn.setAttribute('onclick', 'updateContact()');
    saveContactBtn.innerHTML = '<i class="fa-solid fa-check me-2"></i> Update Contact';

    openForm();
}

function updateContact() {

    if (
        validateAllInputs(contactNameInput) == false ||
        validateAllInputs(contactPhoneInput) == false ||
        validateAllInputs(contactEmailInput) == false
    ) {
        return;
    }
        
    var contactPhoto

    if (contactPhotoInput.files[0]) {
        contactPhoto = contactPhotoInput.files[0].name;
    } else {
        contactPhoto = contactList[currentIndex].photo;
    }

     var contact = {
        name: contactNameInput.value,
        phone: contactPhoneInput.value,
        email: contactEmailInput.value,
        address: contactAddressInput.value,
        group: contactGroupInput.value,
        notes: contactNotesInput.value,
        photo: contactPhoto,
        favorite: favoriteCheck.checked,
        emergency: emergencyCheck.checked
    }
    contactList.splice(currentIndex,1, contact)
    localStorage.setItem('contactList', JSON.stringify(contactList))

     contactsContainer.innerHTML = '';
    displayContactList();

    clearInputs();
    closeForm();

    saveContactBtn.setAttribute('onclick', 'addContact()');
saveContactBtn.innerHTML = '<i class="fa-solid fa-check me-2"></i> Save Contact';

Swal.fire({
    icon: 'success',
    title: 'Contact Updated!',
    text: 'The contact has been updated successfully.',
    timer: 1500,
    showConfirmButton: false
});

}

function searchContact() {
        contactsContainer.innerHTML = ''; 
        var searchKeyword = searchContactInput.value.toLowerCase(); 

        for (var i=0 ; i<contactList.length ; i++) { 
            if(
            contactList[i].name.toLowerCase().includes(searchKeyword) ||
            contactList[i].phone.toLowerCase().includes(searchKeyword) ||
            contactList[i].email.toLowerCase().includes(searchKeyword)
                
            ) 

            displayContact(i)
        }
    }


