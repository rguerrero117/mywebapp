"use strict";

let countdownTimer;

const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {

    getElement("#countdown").addEventListener("click", () => {

        // stop any previous timer
        clearInterval(countdownTimer);

        const eventName = getElement("#event").value;
        const eventDateString = getElement("#date").value;
        const messageLbl = getElement("#message");

        // validate input
        if (eventName === "" || eventDateString === "") {
            messageLbl.textContent =
                "Please enter both a name and a date.";
            return;
        }

        // create date object
        const eventDate = new Date(eventDateString);

        if (eventDate.toString() === "Invalid Date") {
            messageLbl.textContent =
                "Please enter a valid date.";
            return;
        }

        function updateCountdown() {

            const currentDate = new Date();

            const seconds =
                Math.floor((eventDate - currentDate) / 1000);

            // countdown finished
            if (seconds <= 0) {
                clearInterval(countdownTimer);

                messageLbl.textContent =
                    `${eventName} has arrived!`;
                return;
            }

            const days =
                Math.floor(seconds / 86400);

            const hours =
                Math.floor((seconds % 86400) / 3600);

            const minutes =
                Math.floor((seconds % 3600) / 60);

            const remainingSeconds =
                seconds % 60;

            const displayDate = eventDate.toDateString();

            messageLbl.textContent =
                `${days} days, ${hours} hours, ${minutes} minutes, ` +
                `${remainingSeconds} seconds until ${eventName} ` +
                `(${displayDate})`;
        }

        // show immediately
        updateCountdown();

        // update every second
        countdownTimer =
            setInterval(updateCountdown, 1000);

    });

    // place cursor in first textbox
    getElement("#event").focus();

});