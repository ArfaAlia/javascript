let editRow = null;

document.getElementById("studentForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let course = document.getElementById("course").value.trim();

    document.getElementById("nameError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("phoneError").innerHTML = "";
    document.getElementById("courseError").innerHTML = "";

    let valid = true;

    if (name == "") {
        document.getElementById("nameError").innerHTML = "Enter Name";
        valid = false;
    }

    if (email == "") {
        document.getElementById("emailError").innerHTML = "Enter Email";
        valid = false;
    }

    if (phone == "") {
        document.getElementById("phoneError").innerHTML = "Enter Phone";
        valid = false;
    }

    if (course == "") {
        document.getElementById("courseError").innerHTML = "Enter Course";
        valid = false;
    }

    if (!valid) return;

    let table = document.getElementById("studentTable");

    if (editRow == null) {

        let row = table.insertRow();

        row.insertCell(0).innerHTML = table.rows.length;
        row.insertCell(1).innerHTML = name;
        row.insertCell(2).innerHTML = email;
        row.insertCell(3).innerHTML = phone;
        row.insertCell(4).innerHTML = course;

        row.insertCell(5).innerHTML =
            `<button class="btn btn-warning btn-sm" onclick="editStudent(this)">Edit</button>
             <button class="btn btn-danger btn-sm" onclick="deleteStudent(this)">Delete</button>`;

    } else {

        editRow.cells[1].innerHTML = name;
        editRow.cells[2].innerHTML = email;
        editRow.cells[3].innerHTML = phone;
        editRow.cells[4].innerHTML = course;

        editRow = null;

        document.getElementById("submitBtn").innerHTML = "Register Student";
    }

    document.getElementById("studentForm").reset();

});

function editStudent(button) {

    editRow = button.parentElement.parentElement;

    document.getElementById("fullName").value = editRow.cells[1].innerHTML;
    document.getElementById("email").value = editRow.cells[2].innerHTML;
    document.getElementById("phone").value = editRow.cells[3].innerHTML;
    document.getElementById("course").value = editRow.cells[4].innerHTML;

    document.getElementById("submitBtn").innerHTML = "Update Student";

}

function deleteStudent(button) {

    button.parentElement.parentElement.remove();

    let table = document.getElementById("studentTable");

    for (let i = 0; i < table.rows.length; i++) {
        table.rows[i].cells[0].innerHTML = i + 1;
    }

}

let table = document.getElementById("studentTable");

let row = table.insertRow();

row.insertCell(0).innerHTML = "1";
row.insertCell(1).innerHTML = "Ara Alia";
row.insertCell(2).innerHTML = "alia@gmail.com";
row.insertCell(3).innerHTML = "03001234567";
row.insertCell(4).innerHTML = "Web Development";
row.insertCell(5).innerHTML =
`<button class="btn btn-warning btn-sm" onclick="editStudent(this)">Edit</button>
 <button class="btn btn-danger btn-sm" onclick="deleteStudent(this)">Delete</button>`;