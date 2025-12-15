import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Person } from './person';

@Injectable({
  providedIn: 'root',
})
export class PersonService {
  private readonly apiUrl = 'http://localhost:53746/api/persons';

  constructor(private http: HttpClient) {}

  // GET: wszystkie osoby
  getAllPersons(): Observable<Person[]> {
    return this.http.get<Person[]>(this.apiUrl);
  }

  // GET: jedna osoba po id
  getPersonById(id: number): Observable<Person> {
    return this.http.get<Person>(`${this.apiUrl}/${id}`);
  }

  // POST: dodanie osoby
  addPerson(person: Person): Observable<Person> {
    // mapujemy address z Angulara na płaską strukturę z backendu
    const body = {
      id: person.id,
      firstName: person.firstName,
      familyName: person.familyName,
      age: person.age,
      city: person.address?.city,
      street: person.address?.street,
      postCode: person.address?.postCode,
    };
    return this.http.post<Person>(this.apiUrl, body);
  }

  // DELETE: usunięcie po id
  deletePerson(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  updatePerson(id: number, person: Person) {
    const body = {
      firstName: person.firstName,
      familyName: person.familyName,
      age: person.age,
      city: person.address?.city,
      street: person.address?.street,
      postCode: person.address?.postCode,
    };

    return this.http.put<Person>(`${this.apiUrl}/${id}`, body);
  }


}
