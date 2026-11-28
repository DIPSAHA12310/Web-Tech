let productValidation = () => {
    const product = document.getElementById('product').value;
    const productError = document.getElementById('product-err');

    if (product === '') {
        productError.innerHTML = 'Please select a product';
        return false;
    } else {
        productError.innerHTML = '';
        return true;
    }
};


let categoryValidation = () => {
    const category = document.getElementById('category').value;
    const categoryError = document.getElementById('category-err');

    if (category === '') {
        categoryError.innerHTML = 'Please select a category';
        return false;
    } else {
        categoryError.innerHTML = '';
        return true;
    }
};


let descriptionValidation = () => {
    const description = document.getElementById('description').value.trim();
    const descriptionError = document.getElementById('description-err');

    if (description === '') {
        descriptionError.innerHTML = 'Description is required';
        return false;
    } else {
        descriptionError.innerHTML = '';
        return true;
    }
};


let formValidation = () => {
    if (
        productValidation() &&
        categoryValidation() &&
        descriptionValidation()
    ) {
        alert('Category Assigned Successfully!');
        return true;
    }

    return false;
};