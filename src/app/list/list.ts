import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';

import { PersonService } from '../person.service';
import { Person } from '../person';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [RouterLink, AsyncPipe],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  private refresh$ = new BehaviorSubject<void>(undefined);

  persons$: Observable<Person[]> = this.refresh$.pipe(
    switchMap(() => this.personService.getAllPersons()),
    map((data: any[]) =>
      data.map((p) => ({
        id: p.id,
        firstName: p.firstName,
        familyName: p.familyName,
        age: p.age,
        address: {
          city: p.city,
          street: p.street,
          postCode: p.postCode,
        },
      }))
    )
  );

  constructor(
    private router: Router,
    private personService: PersonService
  ) {}

  goToAdd(): void {
    this.router.navigate(['/add']);
  }

  delete(id?: number): void {
    if (!id) return;

    this.personService.deletePerson(id).subscribe({
      next: () => this.refresh$.next(), // po usunięciu przeładuj listę
      error: (err) => console.error('Błąd przy usuwaniu osoby', err),
    });
  }
}
