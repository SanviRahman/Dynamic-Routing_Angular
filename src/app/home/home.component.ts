import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  users=[
    {
      name:"Shanto",
      age:28,
      id:1
    },
    {
      name:"Sanvi",
      age:26,
      id:2
    },
    {
      name:"Shanta",
      age:22,
      id:3
    },
    {
      name:"Oboni",
      age:22,
      id:4
    }
  ];
}
