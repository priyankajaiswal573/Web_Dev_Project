import {Rooms} from "../model/rooms.js";
import {Resident} from "../model/residents.js";
import {roomsAvailability} from "../data/roomsData.js";

export class hostelServices{
    private rooms:Rooms[] = [];
    private resident:Resident[] = [];    // An array of objects where each object follows the Resident interface.

    constructor(){
      this.loadData();
    }
  // storing locally = in browser
    loadData():void{
        const storedRooms = localStorage.getItem("rooms");
        const storedResidents = localStorage.getItem("residents");

        // console.log(storedRooms);
        // console.log(storedResidents);
        
        if(storedRooms){     //
            this.rooms = JSON.parse(storedRooms);  // converting json into normal object - if i am getting data convert and give

        }else{
            this.rooms = roomsAvailability;  // i am not getting data 
        }

        if(storedResidents){

            this.resident = JSON.parse(storedResidents);  // if resident data available use it to parse.

        }else{
            this.resident = []; // use this empty array, we r not having any data of resident
        }

        console.log(this.rooms);
        console.log(this.resident);
        
        
    }


    //getters and setters to get rooms data
    get getRooms(){
        return this.rooms;
    }
    get getResidents(){
        return this.resident;
    }

    //storing the data
    saveData(){
        localStorage.setItem("rooms",JSON.stringify(this.rooms));
        localStorage.setItem("residents",JSON.stringify(this.resident));
    }

// adding resident 
addResident(
        name: string, age: number, phone: string, roomNumber: number, checkInDate: string,
    ) {
        const room = this.rooms.find((r) => r.roomNumber === roomNumber);//=== value and type;
        if (!room) {
            throw new Error("Room does not exist");
        }
        else if (room.isOccupied) {
            throw new Error("Room is already occupied");
        }
        const newResident: Resident = {
            id: Date.now().toString()+Math.random().toString().slice(2,6),
            name: name,
            age: age,
            phone: phone,
            roomNumber: roomNumber,
            checkIndate:checkInDate,
        };
        this.resident.push(newResident);
        room.isOccupied = true;
        this.saveData();
        // console.log(this.rooms);
        // console.log(this.resident);
    }



    // delete data 
    deleteResident(residentId: string): void {

    console.log("Before delete:", this.resident);


    // Finding resident index
    const residentIndex = this.resident.findIndex(
        (yoyo) => yoyo.id === residentId
    );

    if (residentIndex === -1) {
        throw new Error("Resident id not found");
    }

    // Getting the resident info
    const residentToDelete = this.resident[residentIndex];

    // Finding the room of that resident
    const roomie = this.rooms.find(
        (r) => r.roomNumber === residentToDelete.roomNumber
    );

    if (!roomie) {
        throw new Error('room not found')
    }else{
        roomie.isOccupied = false;  // Free the room

    }

    // Remove resident from array
    this.resident.splice(residentIndex, 1);

    // Save updated data
    this.saveData();

    console.log("After delete:", this.resident);
}
       


// update resident info and update resident room
       updateResident(
            updatedresidentid: string,
            updatedname: string,
            updatedAge: number,
            updatedPhone: string,
            updatedRoomNumber: number,
            updatedCheckInDate: string
       ):void{

        // finding resident
        const resident = this.resident.find((r)=>r.id===updatedresidentid);

        // if resident not found
        if(!resident){
            throw new Error("resident not found");
        }


        //1. if room is changing

     if (resident.roomNumber !== updatedRoomNumber) {

        // Find new room
        const newRoom = this.rooms.find(r => r.roomNumber === updatedRoomNumber);
       


       // if room not available 
       if (!newRoom){
            throw new Error("New room does not exist");
        }
       // if room is filled
        if(newRoom.isOccupied){
            throw new Error("new room is already occupied");
        }

        // if room is avaialbe
        const oldroom = this.rooms.find((r)=>r.roomNumber==resident.roomNumber);


        //free the room
        if(oldroom){
            oldroom.isOccupied=false;
        }
        newRoom.isOccupied=true;
        resident.roomNumber = updatedRoomNumber;

    }

        // Updating other details
       resident.name = updatedname;
       resident.age = updatedAge;
       resident.phone = updatedPhone;
       resident.checkIndate = updatedCheckInDate;

       this.saveData();

       console.log("room updated successfully");

}


//getting vaccant rooms'
getvaccantroom(){
    return this.rooms.filter((r)=>!r.isOccupied);
}

getoccupiedroom(){
    return this.rooms.filter((r)=>r.isOccupied);
}

}

