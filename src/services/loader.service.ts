import { Injectable } from '@angular/core';
import axios from 'axios';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  constructor() {

  }

  public numberOfLicenses: any = sessionStorage.getItem('numberOfLicenses') || "0";

  public numberOfStaff: any = sessionStorage.getItem('numberOfStaff') || "0";

  public showAdd: any = sessionStorage.getItem('showAdd') || "yes";

  public isLogin: any = sessionStorage.getItem('isLogin') || "no";

  public userID: any = sessionStorage.getItem('userID') || "";

  public userName: any = sessionStorage.getItem('userName') || "";

  public roleID: any = sessionStorage.getItem('roleID') || "";

  public showSpinner: boolean = false;

  public menuID: any = sessionStorage.getItem('menuID') || "";

  public sidebar: any = sessionStorage.getItem('sidebar') || "yes";

  clinicID: any = sessionStorage.getItem('clinicID') || "1";

  doctorID: any = sessionStorage.getItem('doctorID') || "";

  doctorType: any = sessionStorage.getItem('doctorType') || "";

  slotType: any = sessionStorage.getItem('slotType') || "";

  patientID: any = sessionStorage.getItem('patientID') || "";

  appointmentID: any = sessionStorage.getItem('appointmentID') || "";

  appointmentDetails: any = sessionStorage.getItem('appointmentDetails') ? JSON.parse(sessionStorage.getItem('appointmentDetails') || "") : "";

  doctorName: any = sessionStorage.getItem('doctorName') || "";

  receptionistID: any = sessionStorage.getItem('receptionistID') || "";

  receptionistName: any = sessionStorage.getItem('receptionistName') || "";

  isPrimaryDoctor: any = sessionStorage.getItem('isPrimaryDoctor') || "";

  doctorSignature: any = sessionStorage.getItem('doctorSignature') || "";

  appointmentType: any = sessionStorage.getItem('appointmentType') || "";

  appointmentTypeID: any = sessionStorage.getItem('appointmentTypeID') || "";

  patientName: any = sessionStorage.getItem('patientName') || "";

  appointmentDate: any = sessionStorage.getItem('appointmentDate') || "";

  appointmentSlotID: any = sessionStorage.getItem('appointmentSlotID') || "";

  appointmentSlot: any = sessionStorage.getItem('appointmentSlot') || "";

  logo: any = "https://103.12.1.103/digiClinicYseraAPI/assets/logo/logo.png";

  rx: any = "https://103.12.1.103/digiClinicYseraAPI/assets/rx/rx.png";

  website: any = "https://103.12.1.103/digiClinicYseraAPI/assets/rx/website.png";

  fb: any = "https://103.12.1.103/digiClinicYseraAPI/assets/rx/facebook.png";

  location: any = "https://103.12.1.103/digiClinicYseraAPI/assets/rx/pin.png";

  phone: any = "https://103.12.1.103/digiClinicYseraAPI/assets/rx/phone.png";

  itemsPerPage: any = 100;


  async formateDate(datetoformat: any) {
    let date = new Date(datetoformat);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear().toString();
    return `${day}-${month}-${year}`;
  }

  async formatTime(timeToFormat: any) {
    const [hoursString, minutesString] = timeToFormat.split(':');
    let hours = parseInt(hoursString, 10);
    const minutes = parseInt(minutesString, 10);
    const period = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours === 0 ? 12 : hours; // Handle 12 AM/PM

    const formattedHours = hours < 10 ? `0${hours}` : `${hours}`;
    const formattedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
    return `${formattedHours}:${formattedMinutes}${period}`;
  }

}
