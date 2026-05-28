let students = [
    {
        name: "Darshan",
        marks: [80, 85, 90]
    },
    {
        name: "Rahul",
        marks: [70, 75, 80]
    },
    {
        name: "Arjun",
        marks: [90, 92, 95]
    }
];

function calculateAverage(marks) {
    let sum = 0;

    for (let i = 0; i < marks.length; i++) {
        sum += marks[i];
    }

    return sum / marks.length;
}

function showStudents() {
    let outputDiv = document.getElementById("output");
    outputDiv.innerHTML = "";

    for (let i = 0; i < students.length; i++) {
        let avg = calculateAverage(students[i].marks);

        outputDiv.innerHTML += `
            <p>
                Name: ${students[i].name} <br>
                Marks: ${students[i].marks.join(", ")} <br>
                Average: ${avg.toFixed(2)}
            </p>
            <hr>
        `;
    }
}