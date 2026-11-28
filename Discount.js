let nameValidation = () => {
    const name = document.getElementById('productName').value.trim();
    const nameError = document.getElementById('name-err');

    if (name === '') {
        nameError.innerHTML = 'Name is required';
        return false;
    } else {
        nameError.innerHTML = '';
        return true;
    }
};

let discountValidation = () => {
    const discount = document.getElementById('discount').value;
    const discountError = document.getElementById('discount-err');

    if (discount === '') {
        discountError.innerHTML = 'Discount is required';
        return false;
    } else if (discount < 1 || discount > 100) {
        discountError.innerHTML = 'Discount must be 1 to 100';
        return false;
    } else {
        discountError.innerHTML = '';
        return true;
    }
};

let startDateValidation = () => {
    const date = document.getElementById('startDate').value;
    const dateError = document.getElementById('start-err');

    if (date === '') {
        dateError.innerHTML = 'Start date is required';
        return false;
    } else {
        dateError.innerHTML = '';
        return true;
    }
};
let endDateValidation = () => {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const dateError = document.getElementById('end-err');

    if (endDate === '') {
        dateError.innerHTML = 'End date is required';
        return false;
    } else if (startDate !== '' && endDate <= startDate) {
        dateError.innerHTML = 'End date must be after start date';
        return false;
    } else {
        dateError.innerHTML = '';
        return true;
    }
};


let formValidation = () => {
    if (
    nameValidation() &&
        discountValidation() &&
        startDateValidation() &&
        endDateValidation()
    ) {
        alert('Discount Created Successfully!');
        return true;
    }
    return false;
};