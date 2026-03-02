import { hostelServices } from "./services/hostelservices.js";
import "./UI/ui.js";
let service = new hostelServices();
// getting initial rooms
console.log("Initial rooms:", service.getvaccantroom());
try {
    // adding data
    service.addResident("Sneha", 22, "9876543210", 101, "2026-03-01");
    service.addResident("Amrita", 23, "9999999999", 102, "2026-03-01");
    console.log("After adding:", service.getResidents);
    console.log("rooms available", service.getvaccantroom);
}
catch (e) {
    console.log("Error occured", e);
}
