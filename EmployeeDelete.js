
let idValidation = () => {
    const id = document.getElementById('empID').value.trim();
    const idError = document.getElementById('id-err');

    if (id === '') {
        idError.innerHTML = 'Employee ID is required';
        return false;
    } else {
        idError.innerHTML = '';
        return true;
    }
};

let nameValidation = () => {
    const name = document.getElementById('empName').value.trim();
    const nameError = document.getElementById('name-err');

    if (name === '') {
        nameError.innerHTML = 'Employee Name is required';
        return false;
    } else {
        nameError.innerHTML = '';
        return true;
    }
};

let formValidation = () => {

    if (idValidation() && nameValidation()) {

        let confirmDelete = confirm('Are you sure you want to delete this employee?');

        if (confirmDelete) {
            alert('Employee Deleted Successfully!');
            return true;
        } else {
            return false;
        }
    }

    return false;
};
