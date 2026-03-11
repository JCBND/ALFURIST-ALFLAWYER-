
document.querySelectorAll('.ajax-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Останавливаем перезагрузку страницы

        const formData = new FormData(this);
        const submitBtn = this.querySelector('button');
        const originalBtnText = submitBtn.innerText;

        submitBtn.innerText = 'Отправка...';
        submitBtn.disabled = true;

        fetch('send.php', {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (response.ok) {
                alert('Спасибо! Ваша заявка принята.'); // Или замени на красивое модальное окно
                this.reset(); // Очищаем поля формы
            } else {
                alert('Ошибка сервера. Попробуйте позже.');
            }
        })
        .catch(error => {
            alert('Произошла ошибка при отправке.');
        })
        .finally(() => {
            submitBtn.innerText = originalBtnText;
            submitBtn.disabled = false;
        });
    });
});
