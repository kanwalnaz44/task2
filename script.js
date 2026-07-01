const patients = [
    { name: "Ali", bill: 2000 },
    { name: "Sara", bill: 4500 },
    { name: "Ahmed", bill: 1500 },
    { name: "Ayesha", bill: 6000 },
    { name: "Hamza", bill: 3000 }
];

const showReport = () => {

    console.clear();

    console.log("===== Hospital Billing Report =====");

// for each method 
    console.log("All Patients");
    patients.forEach((patient) => {
        console.log(patient.name, "-", patient.bill);
    });

    // map method
    const serviceCharges = patients.map((patient) => ({
        name: patient.name,
        bill: patient.bill + 500
    }));

    console.log("Bills After Service Charges");
    console.log(serviceCharges);

    // filter
    const highBills = patients.filter((patient) => patient.bill > 3000);

    console.log("Bills Greater Than 3000");
    console.log(highBills);

    // find method
    const firstPatient = patients.find((patient) => patient.bill > 5000);

    console.log("First Bill Greater Than 5000");
    console.log(firstPatient);

    // reduce method
    const total = patients.reduce((sum, patient) => sum + patient.bill, 0);

    console.log("Total Hospital Bill =", total);

}