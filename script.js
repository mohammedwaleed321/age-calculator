const date = new Date();
let current_year = date.getFullYear();
const Name = document.getElementById("name");
const Year = document.getElementById("year");
function calculate() {
    let result = 0;
    console.log('current year is ' + current_year);
    if(Name.value == "") {
        alert('please enter your name');
    }
    if(Year.value == "") {
        alert('please enter your birthyear');
    }
    if(Year.value < 1900 || Year.value >= current_year) {
        alert('invaild input');
    }
    if(Name.value != "" && Year.value != "" && Year.value >= 1900 && Year.value < current_year) {
        result = current_year - Year.value;
        alert(Name.value + " age is: " + result);
    }
}