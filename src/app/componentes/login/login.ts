import { Component } from '@angular/core';

import { FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import { faBookOpen, faUser, faUserGraduate} from '@fortawesome/free-solid-svg-icons';
import {faMapLocation} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-login',
  imports: [FontAwesomeModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
faBookOpen = faBookOpen;
  faUserGraduate = faUserGraduate;
  faUser = faUser;
  faMapLocation= faMapLocation;
}
