import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import { map, switchMap, tap, startWith } from 'rxjs/operators';

import { PersonService } from '../person.service';
import { Person } from '../person';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink, AsyncPipe, FormsModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  private refresh$ = new Subject<void>();

  id$!: Observable<number>;
  person$!: Observable<Person>;

  editPerson: Person = { address: {} };

  saving = false;
  savedMsg = '';

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService
  ) {
    this.id$ = this.route.paramMap.pipe(
      map((params) => Number(params.get('id')))
    );

    this.person$ = this.id$.pipe(
      switchMap((id) =>
        this.refresh$.pipe(
          startWith(undefined),
          switchMap(() => this.personService.getPersonById(id))
        )
      ),
      map((p: any) => ({
        id: p.id,
        firstName: p.firstName,
        familyName: p.familyName,
        age: p.age,
        address: {
          city: p.city,
          street: p.street,
          postCode: p.postCode,
        },
      })),
      tap((person) => {
        this.editPerson = {
          id: person.id,
          firstName: person.firstName,
          familyName: person.familyName,
          age: person.age,
          address: {
            city: person.address.city,
            street: person.address.street,
            postCode: person.address.postCode,
          },
        };
      })
    );
  }

  save(id: number): void {
    this.saving = true;
    this.savedMsg = '';

    this.personService.updatePerson(id, this.editPerson).subscribe({
      next: () => {
        this.saving = false;
        this.savedMsg = 'Zapisano ✅';
        this.refresh$.next();
      },
      error: () => {
        this.saving = false;
        this.savedMsg = 'Błąd zapisu ❌';
      },
    });
  }
}
