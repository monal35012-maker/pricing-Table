const billingToggle = document.getElementById("billingToggle");

const prices = document.querySelectorAll(".price");

const descriptions = document.querySelectorAll(".card p");

billingToggle.addEventListener("change", function () {

    prices.forEach((price, index) => {

        if (billingToggle.checked) {

            price.textContent = "₹" + price.dataset.yearly;

            descriptions[index].textContent = "Per year";

        } else {

            price.textContent = "₹" + price.dataset.monthly;

            descriptions[index].textContent = "Per month";

        }

    });

});

            