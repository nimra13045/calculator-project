const display = document.querySelector('#text');

function appendValue(value) {
    display.value += value;
}

function cleardisplay() {
    display.value = '';
}

function delchat() {
    display.value = display.value.slice(0, -1);
}

function calculator() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
