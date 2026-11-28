
let nameValidation = () => {
    const name = document.getElementById('name').value.trim();
    const nameError = document.getElementById('name-err');

    if (name === '') {
        nameError.innerHTML = 'Name is required';
        return false;
    } else {
        nameError.innerHTML = '';
        return true;
    }
};

let emailValidation = () => {
    const email = document.getElementById('email').value.trim();
    const emailError = document.getElementById('email-err');

    if (email === '') {
        emailError.innerHTML = 'Email is required';
        return false;
    } else {
        emailError.innerHTML = '';
        return true;
    }
};

let PhoneNumberValidation = () => {
    const phone = document.getElementById('phoneNumber').value.trim();
    const phoneError = document.getElementById('number-err');
    if (phone === '') {
        phoneError.innerHTML = 'phone number is required';
        return false;
    }

    else if(phone.length <10) {
       phoneError.innerHTML = 'phone number must be at list 11 digit' ;
       return false;
    }

    return true;
};

let positionValidation = () => {
    const position = document.getElementById('position').value;
    const positionError = document.getElementById('position-err');

    if (position === '') {
        positionError.innerHTML = 'Please select a position';
        return false;
    }
    else {
        positionError.innerHTML = '';
        return true;
    }
};

let dateValidation = () => {
    const date = document.getElementById('joining_date').value;
    const dateError = document.getElementById('date-err');

    if (date === '') {
        dateError.innerHTML = 'Joining date is required';
        return false;
    }
    else {
        dateError.innerHTML = '';
        return true;
    }
};
let statusValidation = () => {
    const active = document.getElementById('active').checked;
    const inactive = document.getElementById('inactive').checked;

    const statusError = document.getElementById('status-err');

    if (active === false && inactive === false) {
        statusError.innerHTML = 'Status is required';
        return false;
    }
    else {
        statusError.innerHTML = '';
        return true;
    }
};

let formValidation = () => {

    if (
        nameValidation() &&
        emailValidation() &&
        PhoneNumberValidation() &&
        positionValidation() &&
        dateValidation() &&
        statusValidation()
    ) 
    {
        alert('Successful!');
        return true;
    }

    return false;
};
