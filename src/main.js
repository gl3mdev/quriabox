const headerBurger = document.querySelector('.header__burger');
const headerMenu = document.querySelector('.header__menu');
headerBurger.addEventListener('click', () => {
    headerBurger.classList.toggle('active')
    headerMenu.classList.toggle('active')
});

const subscribeForm = document.querySelector('.subscribe__form');
const subscribeInput = subscribeForm.querySelector('.subscribe__input');
const subscribeMessage = document.querySelector('.subscribe__message');
subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('Форма подписки перехвачена!');
    const emailValue = subscribeInput.value.trim();
    console.log('Введенный email:', emailValue, typeof emailValue);
    if (emailValue === '') {
        subscribeMessage.textContent = 'Поле не может быть пустым!';
        subscribeMessage.classList.remove('subscribe__message--success');
        subscribeMessage.classList.add('subscribe__message--error');
    }
    else if (!emailValue.includes('@') || emailValue.length < 5) {
        subscribeMessage.textContent = 'Введите корректный email';
        subscribeMessage.classList.remove('subscribe__message--success');
        subscribeMessage.classList.add('subscribe__message--error');
    }

    else {
        subscribeMessage.textContent = 'Спасибо за подписку!';
        subscribeMessage.classList.remove('subscribe__message--error');
        subscribeMessage.classList.add('subscribe__message--success');
        subscribeForm.reset();
    }
});

const callbackForm = document.querySelector('.callback__form');
const callbackName = callbackForm.querySelector('[name = "user-name"]');
const callbackEmail = callbackForm.querySelector('[name = "user-email"]');
const callbackTextarea = callbackForm.querySelector('.callback__textarea');
const callbackMessage = document.querySelector('.callback__message');
callbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    console.log('Форма перехвачена');
    const nameValue = callbackName.value.trim();
    const emailValue = callbackEmail.value.trim();
    const textareaValue = callbackTextarea.value.trim();
    if (nameValue === '' || nameValue.length < 2) {
        callbackMessage.textContent = 'Введите корректное имя (минимум 2 символа)';
        callbackMessage.classList.remove('callback__message--success');
        callbackMessage.classList.add('callback__message--error');
    }
    else if (emailValue === '' || !emailValue.includes('@') || emailValue.length < 5) {
        callbackMessage.textContent = 'Введите корректный email';
        callbackMessage.classList.remove('callback__message--success');
        callbackMessage.classList.add('callback__message--error');
    }
    else if (textareaValue === '') {
        callbackMessage.textContent = 'Напишите текст сообщения';
        callbackMessage.classList.remove('callback__message--success');
        callbackMessage.classList.add('callback__message--error');
    }

    else {
        callbackMessage.textContent = 'Сообщение успешно отправлено!'
        callbackMessage.classList.remove('callback__message--error');
        callbackMessage.classList.add('callback__message--success');
        const formData = {
            name: nameValue,
            email: emailValue,
            message: textareaValue
        }
        const jsonData = JSON.stringify(formData);
        console.log(jsonData, typeof jsonData)
        callbackForm.reset();
    }
})

subscribeInput.addEventListener('input', () => {
    subscribeMessage.textContent = '';
    subscribeMessage.classList.remove('callback__message--error');
})

const callbackInputs = [callbackName, callbackEmail, callbackTextarea];
callbackInputs.forEach((input) => {
    input.addEventListener('input', () => {
        callbackMessage.textContent = '';
        callbackMessage.classList.remove('callback__message--error');
    })
})

/* Modal */

const btnContact = document.querySelector('.header__btn-contact');
const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal__close')
btnContact.addEventListener('click', () => {
    modal.classList.add('active');
})

modalClose.addEventListener('click', () => {
    modal.classList.remove('active')
})

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
})

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        modal.classList.remove('active');
    }
})

const modalForm = document.querySelector('.modal__form');
const modalName = modalForm.querySelector('[name = "user-name"]');
const modalEmail = modalForm.querySelector('[name = "user-email"]');
const modalMessage = document.querySelector('.modal__message');
modalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameValue = modalName.value.trim();
    const emailValue = modalEmail.value.trim();
    if (nameValue === '' || nameValue.length < 2) {
        modalMessage.textContent = 'Введите корректное имя (минимум 2 символа)';
        modalMessage.classList.remove('modal__message--success');
        modalMessage.classList.add('modal__message--error');
    }
    else if (emailValue === '' || !emailValue.includes('@') || emailValue.length < 5) {
        modalMessage.textContent = 'Введите корректный e-mail';
        modalMessage.classList.remove('modal__message--success');
        modalMessage.classList.add('modal__message--error');
    }
    else {
        modalMessage.textContent = 'Сообщение успешно отправлено!';
        modalMessage.classList.remove('modal__message--error');
        modalMessage.classList.add('modal__message--success');
        modalForm.reset();
    }
}
)
const modalInputs = [modalName, modalEmail];
modalInputs.forEach((input) => {
    input.addEventListener('input', () => {
        modalMessage.textContent = '';
        modalMessage.classList.remove('modal__message--error');
    })
}
)

/* Calculator */

const weightInput = document.querySelector('.calculator__weight');
const tarifSelect = document.querySelector('.calculator__tarif');
const insuranceCheckbox = document.querySelector('.calculator__insurance');
const priceOutput = document.querySelector('.calculator__price');
const calculateTotal = () => {
    const weightValue = Number(weightInput.value);
    const tarifValue = Number(tarifSelect.value);
    let total = weightValue * tarifValue;
    if (insuranceCheckbox.checked === true) {
        total = total + 15;
    }
    priceOutput.textContent = '$' + total;
}
weightInput.addEventListener('input', calculateTotal);
tarifSelect.addEventListener('change', calculateTotal);
insuranceCheckbox.addEventListener('change', calculateTotal);
