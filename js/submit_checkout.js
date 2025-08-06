
document.getElementById('form_contact').addEventListener('submit', function(event) {
    event.preventDefault(); 

   
    let email = document.querySelector('input[name="email"]').value.trim();
    let name = document.querySelector('input[name="name"]').value.trim();
    let address = document.querySelector('input[name="address"]').value.trim();
    let phone = document.querySelector('input[name="phone"]').value.trim();

   
    if (email === '' || name === '' || address === '' || phone === '') {
        alert('Please fill in all required fields.');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email address.');
        return;
    }

    if (phone.length < 7) {
        alert('Please enter a valid phone number.');
        return;
    }

    console.log('Email:', email);
    console.log('Name:', name);
    console.log('Address:', address);
    console.log('Phone:', phone);

  
    alert('Operation completed successfully!');


    this.submit();
});

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}
