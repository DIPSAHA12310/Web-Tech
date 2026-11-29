
// Name Validation
let nameValidation = () => {

    const name = document.getElementById('name').value.trim();
    const error = document.getElementById('name-err');

    if (name === '') {
        error.innerHTML = 'Name is required';
        return false;
    }

    error.innerHTML = '';
    return true;
};


// Email Validation
let emailValidation = () => {

    const email = document.getElementById('email').value.trim();
    const error = document.getElementById('email-err');

    if (email === '') {
        error.innerHTML = 'Email is required';
        return false;
    }

    error.innerHTML = '';
    return true;
};


// Phone Validation
let PhoneNumberValidation = () => {

    const phone = document.getElementById('phoneNumber').value.trim();
    const error = document.getElementById('number-err');

    if (phone === '') {
        error.innerHTML = 'Phone number is required';
        return false;
    }

    else if (!/^\d{11}$/.test(phone)) {
        error.innerHTML = 'Phone number must be 11 digits';
        return false;
    }

    error.innerHTML = '';
    return true;
};


// Position Validation
let positionValidation = () => {

    const position = document.getElementById('position').value;
    const error = document.getElementById('position-err');

    if (position === '') {
        error.innerHTML = 'Please select a position';
        return false;
    }

    error.innerHTML = '';
    return true;
};


// Date Validation
let dateValidation = () => {

    const date = document.getElementById('joining_date').value;
    const error = document.getElementById('date-err');

    if (date === '') {
        error.innerHTML = 'Joining date is required';
        return false;
    }

    error.innerHTML = '';
    return true;
};


// Form Validation
let formValidation = () => {

    if (
        nameValidation() &&
        emailValidation() &&
        PhoneNumberValidation() &&
        positionValidation() &&
        dateValidation()
    ) {

        // Get Form Information
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phoneNumber').value;
        const position = document.getElementById('position').value;
        const date = document.getElementById('joining_date').value;

        // Show Information in Table
        document.getElementById('ShowID').innerHTML = 'E001';
        document.getElementById('ShowName').innerHTML = name;
        document.getElementById('ShowEmail').innerHTML = email;
        document.getElementById('ShowPhone').innerHTML = phone;
        document.getElementById('ShowPosition').innerHTML = position;
        document.getElementById('ShowDate').innerHTML = date;
        document.getElementById('ShowStatus').innerHTML = 'Active';

        // Show Hidden Table
        document.getElementById('table').hidden = false;

        alert('Employee Added Successfully!');

        return false;
    }

    return false;
};
