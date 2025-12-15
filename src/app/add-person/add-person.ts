import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PersonService } from '../person.service';
import { Person } from '../person';

@Component({
  selector: 'app-add-person',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css',
})
export class AddPerson {
  person: Person = {
    address: {},
  };

  saving = false;

  constructor(
    private personService: PersonService,
    private router: Router
  ) {}

  save(): void {
    this.saving = true;
    this.personService.addPerson(this.person).subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Błąd przy zapisywaniu osoby', err);
        this.saving = false;
      },
    });
  }
}
