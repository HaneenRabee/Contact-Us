const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');

function clearErrors() {
    document.querySelectorAll('.error').forEach(e => {
        e.classList.remove('display-error');
        e.textContent = '';
    });
}

function showError(id, msg) {
    const el = document.getElementById(id);
    el.textContent = msg;
    el.classList.add('display-error');
}

form.addEventListener('submit', function(e) {
    e.preventDefault();
    clearErrors();
    let valid = true;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    if (name === '' || !/^[A-Za-z\s]+$/.test(name)) {
        showError('name-error', 'Please enter a valid name');
        valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('email-error', 'Please enter a valid email');
        valid = false;
    }
    if (subject.length < 5) {
        showError('subject-error', 'Subject must be at least 5 characters');
        valid = false;
    }
    if (message.length < 10) {
        showError('message-error', 'Message must be at least 10 characters');
        valid = false;
    }

    if (valid) {
        Swal.fire({ icon: 'success', title: 'Sent!', confirmButtonColor: '#f40078' });
        form.reset();
    }
});