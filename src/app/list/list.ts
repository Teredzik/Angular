
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PersonService } from '../person.service';
import { Person } from '../person';

@Component({
  selector: 'app-list',
  standalone: true,
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  persons: Person[] = [];

  constructor(
    private router: Router,
    private personService: PersonService
  ) {}

  ngOnInit(): void {
    this.persons = this.personService.getAllPersons();
  }

  goToAdd(): void {
    this.router.navigate(['/add']);
  }

  delete(index: number): void {
    this.personService.removePersonByIndex(index);

    this.persons = this.personService.getAllPersons();
  }
}
