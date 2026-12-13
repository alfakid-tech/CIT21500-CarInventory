
let inventory = getCars();
let selectedCar = -1;

function displayCars() {
    $("#carList").empty();

    for (let i = 0; i < inventory.length; i++) {
        let car = inventory[i];

        let carItem = $("<div>").addClass("carItem");

        let carName = $("<h3>").text(
            car.year + " " + car.make + " " + car.model
        );

        let viewButton = $("<button>").text("View");
        let editButton = $("<button>").text("Edit");
        let deleteButton = $("<button>").text("Delete");

        viewButton.click(function() {
            viewCar(i);
        });

        editButton.click(function() {
            editCar(i);
        });

        deleteButton.click(function() {
            deleteCar(i);
        });

        carItem.append(carName);
        carItem.append(viewButton);
        carItem.append(editButton);
        carItem.append(deleteButton);

        $("#carList").append(carItem);
    }

    if (inventory.length === 0) {
        $("#carList").text("No cars available.");
    }

    console.log(inventory);
}

function getCarInformation() {
    let car = {
        make: $("#make").val().trim(),
        model: $("#model").val().trim(),
        year: Number($("#year").val()),
        color: $("#color").val().trim(),
        price: Number($("#price").val())
    };

    return car;
}

function validCar(car) {
    if (car.make === "" || car.model === "" ||
        car.color === "" || $("#year").val() === "" ||
        $("#price").val() === "" ||
        car.year < 1886 || car.price < 0 ||
        !Number.isInteger(car.year)) {

        $("#status").text("Please enter valid car information.");
        return false;
    }

    return true;
}

function addCar() {
    let car = getCarInformation();

    if (validCar(car) === false) {
        return;
    }

    inventory.push(car);

    displayCars();
    clearFields();

    $("#status").text("Car successfully added!");
    console.log("Car added:", car);
}

function viewCar(index) {
    let car = inventory[index];

    $("#carDetails").empty();

    $("#carDetails").append(
        $("<p>").text("Make: " + car.make)
    );

    $("#carDetails").append(
        $("<p>").text("Model: " + car.model)
    );

    $("#carDetails").append(
        $("<p>").text("Year: " + car.year)
    );

    $("#carDetails").append(
        $("<p>").text("Color: " + car.color)
    );

    $("#carDetails").append(
        $("<p>").text("Price: $" + car.price)
    );
}

function editCar(index) {
    selectedCar = index;

    let car = inventory[index];

    $("#make").val(car.make);
    $("#model").val(car.model);
    $("#year").val(car.year);
    $("#color").val(car.color);
    $("#price").val(car.price);

    viewCar(index);

    $("#status").text("Editing selected car.");
}

function updateCar() {
    if (selectedCar === -1) {
        $("#status").text("Please select a car to edit.");
        return;
    }

    let car = getCarInformation();

    if (validCar(car) === false) {
        return;
    }

    inventory[selectedCar].make = car.make;
    inventory[selectedCar].model = car.model;
    inventory[selectedCar].year = car.year;
    inventory[selectedCar].color = car.color;
    inventory[selectedCar].price = car.price;

    displayCars();
    viewCar(selectedCar);
    clearFields();

    $("#status").text("Car successfully updated!");
    console.log("Car updated:", car);
}

function deleteCar(index) {
    inventory.splice(index, 1);

    displayCars();
    clearFields();

    $("#carDetails").text(
        "Select a car to view its details."
    );

    $("#status").text("Car successfully deleted!");
    console.log("Car deleted.");
}

function clearFields() {
    $("#make").val("");
    $("#model").val("");
    $("#year").val("");
    $("#color").val("");
    $("#price").val("");

    selectedCar = -1;
    $("#status").text("");
}

$(document).ready(function() {
    displayCars();

    $("#addCar").click(addCar);
    $("#updateCar").click(updateCar);
    $("#clearFields").click(clearFields);
});
