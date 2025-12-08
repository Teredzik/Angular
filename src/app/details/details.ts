
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PersonService } from '../person.service';
import { Person } from '../person';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  personId: number | null = null;
  person: Person | undefined;

  constructor(
    private route: ActivatedRoute,
    private personService: PersonService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const idParam = params.get('id'); // "id" z /details/:id

      if (idParam !== null) {
        const index = Number(idParam);

        if (!Number.isNaN(index)) {
          this.personId = index;
          this.person = this.personService.getPersonByIndex(index);
          console.log('Załadowano osobę o indeksie', index, this.person);
        }
      }
    });
  }
}
