const form = document.getElementById("checkoutForm");

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        validateForm();
    });

    function validateForm() {
        let fname = document.getElementById("fname");
        let email = document.getElementById("email");
        let country = document.getElementById("country");
        let card = document.getElementById("card");
        let expDate = document.getElementById("expDate");

        function validateField(field, condition) {
            if (condition) {
                field.classList.remove("error-field");
                field.classList.add("valid-field");
                return true;
            } else {
                field.classList.remove("valid-field");
                field.classList.add("error-field");
                return false;
            }
        }

        let a = validateField(fname, fname.value.trim().length >= 5);
        let b = validateField(email, email.validity.valid);
        let c = validateField(country, country.value !== "");
        let d = validateField(card, card.value.trim().length >= 16);
        let e = validateField(expDate, expDate.value !== "");

        if (a && b && c && d && e) {
            alert("Form submitted successfully!");
            form.reset();
        }
    }