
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
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailError.innerHTML = 'Enter a valid email';
        return false;
    } else {
        emailError.innerHTML = '';
        return true;
    }
};

let phoneValidation = () => {
    const phone = document.getElementById('phone').value.trim();
    const phoneError = document.getElementById('phone-err');

    if (phone === '') {
        phoneError.innerHTML = 'Phone number is required';
        return false;
    } else if (!/^\d{11}$/.test(phone)) {
        phoneError.innerHTML = 'Phone number must be 11 digits';
        return false;
    } else {
        phoneError.innerHTML = '';
        return true;
    }
};

let positionValidation = () => {
    const position = document.getElementById('position').value;
    const positionError = document.getElementById('position-err');

    if (position === '') {
        positionError.innerHTML = 'Please select a position';
        return false;
    } else {
        positionError.innerHTML = '';
        return true;
    }
};

let dateValidation = () => {
    const date = document.getElementById('joiningDate').value;
    const dateError = document.getElementById('date-err');

    if (date === '') {
        dateError.innerHTML = 'Joining date is required';
        return false;
    } else {
        dateError.innerHTML = '';
        return true;
    }
};

let formValidation = () => {

    if (
        nameValidation() &&
        emailValidation() &&
        phoneValidation() &&
        positionValidation() &&
        dateValidation()
    ) {
        alert('Employee Updated Successfully!');
        return true;
    }

    return false;
};
